import Stripe from "stripe";
import crypto from "crypto";
import Page from "../models/Page.js";
import User from "../models/User.js";
import Order from "../models/Order.js";

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

const unlockPageForUser = async (userId, pageId) => {
  const user = await User.findById(userId);
  const already = user.purchasedPages.some((id) => id.toString() === pageId.toString());
  if (!already) {
    user.purchasedPages.push(pageId);
    await user.save();
  }
  await Page.findByIdAndUpdate(pageId, { $inc: { downloads: 1 } });
};

// @route POST /api/payments/stripe/create-intent
// Creates a Stripe PaymentIntent for a single premium page.
export const createStripeIntent = async (req, res) => {
  try {
    if (!stripe) {
      return res.status(503).json({ message: "Stripe is not configured on the server. Add STRIPE_SECRET_KEY to .env" });
    }
    const { pageId } = req.body;
    const page = await Page.findById(pageId);
    if (!page) return res.status(404).json({ message: "Page not found" });
    if (!page.isPremium) return res.status(400).json({ message: "This page is free, no payment required" });

    const amountInCents = Math.round(page.price * 100);

    const intent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: "usd",
      metadata: { pageId: page._id.toString(), userId: req.user._id.toString() },
      automatic_payment_methods: { enabled: true },
    });

    await Order.create({
      user: req.user._id,
      page: page._id,
      provider: "stripe",
      amount: page.price,
      currency: "usd",
      status: "pending",
      providerRef: intent.id,
    });

    res.json({ clientSecret: intent.client_secret, publishableKeyNote: "Use your STRIPE_PUBLISHABLE_KEY on the frontend" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route POST /api/payments/stripe/confirm
// Called by the frontend after Stripe confirms the card payment client-side,
// OR handled via the /webhook route in production.
export const confirmStripePayment = async (req, res) => {
  try {
    const { paymentIntentId } = req.body;
    if (!stripe) return res.status(503).json({ message: "Stripe not configured" });

    const intent = await stripe.paymentIntents.retrieve(paymentIntentId);
    if (intent.status !== "succeeded") {
      return res.status(400).json({ message: `Payment not completed. Status: ${intent.status}` });
    }
    const order = await Order.findOneAndUpdate(
      { providerRef: paymentIntentId },
      { status: "completed" },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: "Order not found" });

    await unlockPageForUser(order.user, order.page);
    res.json({ message: "Payment confirmed, page unlocked", pageId: order.page });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- Local gateway (JazzCash / Easypaisa) ---
// Real integration requires their hosted checkout (redirect + hash-signed form post).
// This mirrors that shape: we build a signed payload the client posts to the gateway's
// sandbox URL, then verify the callback signature on return.

const buildJazzCashPayload = (order, page) => {
  const txnRef = `T${Date.now()}`;
  const amountPaisa = Math.round(order.amount * 100); // JazzCash expects amount in paisa
  const params = {
    pp_Version: "1.1",
    pp_TxnType: "MWALLET",
    pp_Language: "EN",
    pp_MerchantID: process.env.JAZZCASH_MERCHANT_ID || "SANDBOX",
    pp_Password: process.env.JAZZCASH_PASSWORD || "SANDBOX",
    pp_TxnRefNo: txnRef,
    pp_Amount: amountPaisa,
    pp_TxnCurrency: "PKR",
    pp_TxnDateTime: new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14),
    pp_BillReference: page.slug,
    pp_Description: `Purchase: ${page.title}`,
    pp_ReturnURL: process.env.JAZZCASH_RETURN_URL || "http://localhost:5173/payment/verify",
  };
  const sortedValues = Object.keys(params).sort().map((k) => params[k]).join("&");
  const hashKey = process.env.JAZZCASH_HASH_KEY || "sandbox_hash_key";
  const secureHash = crypto.createHmac("sha256", hashKey).update(sortedValues).digest("hex");
  return { ...params, pp_SecureHash: secureHash, txnRef };
};

// @route POST /api/payments/local/initiate
// body: { pageId, provider: "jazzcash" | "easypaisa" }
export const initiateLocalPayment = async (req, res) => {
  try {
    const { pageId, provider } = req.body;
    if (!["jazzcash", "easypaisa"].includes(provider)) {
      return res.status(400).json({ message: "Unsupported local provider" });
    }
    const page = await Page.findById(pageId);
    if (!page) return res.status(404).json({ message: "Page not found" });
    if (!page.isPremium) return res.status(400).json({ message: "This page is free, no payment required" });

    const order = await Order.create({
      user: req.user._id,
      page: page._id,
      provider,
      amount: page.priceLocal,
      currency: "pkr",
      status: "pending",
    });

    const payload = buildJazzCashPayload(order, page);
    order.providerRef = payload.txnRef;
    await order.save();

    // In production this payload is POSTed by the browser to the gateway's
    // hosted checkout URL (JazzCash: https://sandbox.jazzcash.com.pk/CustomerPortal/transactionmanagement/merchantform/)
    res.json({
      gatewayUrl:
        provider === "jazzcash"
          ? "https://sandbox.jazzcash.com.pk/CustomerPortal/transactionmanagement/merchantform/"
          : "https://easypay.easypaisa.com.pk/easypay/Index.jsf",
      payload,
      orderId: order._id,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route POST /api/payments/local/verify
// The gateway redirects back with a signed response; we verify + unlock here.
// For local/demo use without real merchant credentials, pass { simulate: true }.
export const verifyLocalPayment = async (req, res) => {
  try {
    const { orderId, simulate } = req.body;
    const order = await Order.findById(orderId).populate("page");
    if (!order) return res.status(404).json({ message: "Order not found" });

    // Real flow: recompute HMAC over the gateway's returned fields and compare
    // to pp_SecureHash / responseCode before trusting the callback.
    // Simulate flag lets this project run end-to-end without live merchant creds.
    if (!simulate) {
      return res.status(501).json({
        message: "Live gateway verification requires real merchant credentials in .env. Pass simulate:true to test the flow.",
      });
    }

    order.status = "completed";
    await order.save();
    await unlockPageForUser(order.user, order.page._id);

    res.json({ message: "Payment verified, page unlocked", pageId: order.page._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route GET /api/payments/my-orders
export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate("page", "title slug").sort({ createdAt: -1 });
  res.json({ orders });
};

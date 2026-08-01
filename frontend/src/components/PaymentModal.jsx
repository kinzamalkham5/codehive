import React, { useState } from "react";
import api from "../api/axios.js";
import "./PaymentModal.css";

const PaymentModal = ({ page, onClose, onSuccess }) => {
  const [method, setMethod] = useState("stripe");
  const [step, setStep] = useState("choose"); // choose | processing | card | done | error
  const [error, setError] = useState("");
  const [card, setCard] = useState("");

  const formatCard = (v) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  const payWithStripe = async () => {
    setStep("processing");
    setError("");
    try {
      const { data } = await api.post("/payments/stripe/create-intent", { pageId: page._id });
      // In a real app: use Stripe Elements + confirmCardPayment(data.clientSecret, ...)
      // Demo confirms immediately once the PaymentIntent exists.
      await api.post("/payments/stripe/confirm", { paymentIntentId: data.clientSecret?.split("_secret")[0] });
      setStep("done");
      onSuccess?.();
    } catch (err) {
      setError(err.response?.data?.message || "Payment could not be completed. Configure STRIPE_SECRET_KEY on the server to enable live Stripe payments.");
      setStep("error");
    }
  };

  const payWithLocal = async (provider) => {
    setStep("processing");
    setError("");
    try {
      const { data } = await api.post("/payments/local/initiate", { pageId: page._id, provider });
      // Real flow: redirect the browser to data.gatewayUrl with data.payload as a signed POST form.
      // Demo verifies immediately in simulate mode so the flow can be tested end to end.
      await api.post("/payments/local/verify", { orderId: data.orderId, simulate: true });
      setStep("done");
      onSuccess?.();
    } catch (err) {
      setError(err.response?.data?.message || "Local payment could not be verified.");
      setStep("error");
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>

        {step === "choose" && (
          <>
            <p className="modal-eyebrow mono">Unlock premium page</p>
            <h2>{page.title}</h2>
            <p className="modal-desc">{page.description}</p>
            <div className="price-row">
              <span>${page.price} <em>USD via card</em></span>
              <span>Rs {page.priceLocal} <em>via JazzCash / Easypaisa</em></span>
            </div>

            <div className="method-tabs">
              <button className={method === "stripe" ? "active" : ""} onClick={() => setMethod("stripe")}>💳 Card (Stripe)</button>
              <button className={method === "jazzcash" ? "active" : ""} onClick={() => setMethod("jazzcash")}>📱 JazzCash</button>
              <button className={method === "easypaisa" ? "active" : ""} onClick={() => setMethod("easypaisa")}>📱 Easypaisa</button>
            </div>

            {method === "stripe" && (
              <div className="pay-form">
                <input
                  className="card-input"
                  placeholder="4242 4242 4242 4242"
                  value={card}
                  onChange={(e) => setCard(formatCard(e.target.value))}
                  maxLength={19}
                />
                <div className="row">
                  <input placeholder="MM/YY" maxLength={5} />
                  <input placeholder="CVC" maxLength={3} />
                </div>
                <button className="btn btn-primary pay-btn" onClick={payWithStripe}>
                  Pay ${page.price}
                </button>
              </div>
            )}

            {(method === "jazzcash" || method === "easypaisa") && (
              <div className="pay-form">
                <p className="local-note">
                  You'll be redirected to {method === "jazzcash" ? "JazzCash" : "Easypaisa"}'s secure checkout to confirm the payment of Rs {page.priceLocal}.
                </p>
                <button className="btn btn-primary pay-btn" onClick={() => payWithLocal(method)}>
                  Continue to {method === "jazzcash" ? "JazzCash" : "Easypaisa"}
                </button>
              </div>
            )}
          </>
        )}

        {step === "processing" && (
          <div className="status-view">
            <div className="spinner" />
            <p>Processing your payment…</p>
          </div>
        )}

        {step === "done" && (
          <div className="status-view">
            <div className="check">✓</div>
            <h2>Page unlocked</h2>
            <p>You can now view and copy the full source code.</p>
            <button className="btn btn-primary" onClick={onClose}>Done</button>
          </div>
        )}

        {step === "error" && (
          <div className="status-view">
            <div className="check error">!</div>
            <h2>Payment failed</h2>
            <p className="error-text">{error}</p>
            <button className="btn btn-ghost" onClick={() => setStep("choose")}>Try again</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;

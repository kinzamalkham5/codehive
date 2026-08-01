import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    page: { type: mongoose.Schema.Types.ObjectId, ref: "Page", required: true },
    provider: { type: String, enum: ["stripe", "jazzcash", "easypaisa"], required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: "usd" },
    status: { type: String, enum: ["pending", "completed", "failed"], default: "pending" },
    providerRef: { type: String }, // Stripe payment intent id / JazzCash txn ref
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);

import mongoose from "mongoose";

const pageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    category: { type: String, required: true, trim: true },
    tags: [{ type: String }],
    description: { type: String, required: true },
    thumbnailGradient: { type: String, default: "linear-gradient(135deg,#F5A623,#F76B1C)" },
    isPremium: { type: Boolean, default: false },
    price: { type: Number, default: 0 }, // in USD, used for Stripe (cents computed on the fly)
    priceLocal: { type: Number, default: 0 }, // in PKR, used for JazzCash/Easypaisa
    html: { type: String, required: true },
    css: { type: String, required: true },
    js: { type: String, default: "" },
    downloads: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

pageSchema.index({ title: "text", description: "text", tags: "text" });

export default mongoose.model("Page", pageSchema);

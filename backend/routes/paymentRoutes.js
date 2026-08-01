import express from "express";
import {
  createStripeIntent,
  confirmStripePayment,
  initiateLocalPayment,
  verifyLocalPayment,
  getMyOrders,
} from "../controllers/paymentController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/stripe/create-intent", protect, createStripeIntent);
router.post("/stripe/confirm", protect, confirmStripePayment);
router.post("/local/initiate", protect, initiateLocalPayment);
router.post("/local/verify", protect, verifyLocalPayment);
router.get("/my-orders", protect, getMyOrders);

export default router;

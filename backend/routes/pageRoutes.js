import express from "express";
import { getPages, getCategories, getPageBySlug } from "../controllers/pageController.js";
import { optionalAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/categories", getCategories);
router.get("/", optionalAuth, getPages);
router.get("/:slug", optionalAuth, getPageBySlug);

export default router;

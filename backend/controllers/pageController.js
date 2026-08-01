import Page from "../models/Page.js";

const isUnlocked = (page, user) => {
  if (!page.isPremium) return true;
  if (!user) return false;
  if (user.role === "admin") return true;
  return user.purchasedPages.some((id) => id.toString() === page._id.toString());
};

const publicShape = (page, unlocked) => {
  const base = {
    _id: page._id,
    title: page.title,
    slug: page.slug,
    category: page.category,
    tags: page.tags,
    description: page.description,
    thumbnailGradient: page.thumbnailGradient,
    isPremium: page.isPremium,
    price: page.price,
    priceLocal: page.priceLocal,
    downloads: page.downloads,
    featured: page.featured,
    createdAt: page.createdAt,
  };
  // Always send HTML/CSS for live preview iframe rendering (visual only),
  // but strip JS + hide "download/copy" eligibility unless unlocked.
  base.html = page.html;
  base.css = page.css;
  base.unlocked = unlocked;
  base.js = unlocked ? page.js : "";
  return base;
};

// @route GET /api/pages
export const getPages = async (req, res) => {
  try {
    const { category, search, premium } = req.query;
    const filter = {};
    if (category && category !== "all") filter.category = category;
    if (premium === "true") filter.isPremium = true;
    if (premium === "false") filter.isPremium = false;
    if (search) filter.$text = { $search: search };

    const pages = await Page.find(filter).sort({ featured: -1, createdAt: -1 });
    const shaped = pages.map((p) => publicShape(p, isUnlocked(p, req.user)));
    res.json({ count: shaped.length, pages: shaped });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route GET /api/pages/categories
export const getCategories = async (req, res) => {
  try {
    const categories = await Page.distinct("category");
    res.json({ categories });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route GET /api/pages/:slug
export const getPageBySlug = async (req, res) => {
  try {
    const page = await Page.findOne({ slug: req.params.slug });
    if (!page) return res.status(404).json({ message: "Page not found" });
    res.json({ page: publicShape(page, isUnlocked(page, req.user)) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Page from "../models/Page.js";
import pagesData from "./pagesData.js";

dotenv.config();

const run = async () => {
  await connectDB();
  try {
    await Page.deleteMany({});
    const inserted = await Page.insertMany(pagesData);
    console.log(`✅ Seeded ${inserted.length} pages (` +
      `${inserted.filter(p => !p.isPremium).length} free, ` +
      `${inserted.filter(p => p.isPremium).length} premium)`);
  } catch (err) {
    console.error("❌ Seed failed:", err.message);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
};

run();

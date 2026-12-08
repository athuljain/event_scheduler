
import express from "express";

import {
  getCategories,
  createCategory,
} from "../controllers/categoryController";

import { protect } from "../middleware/authMiddleware";

const router = express.Router();

// Anyone can view all categories
router.get("/", getCategories);

// Only logged-in admins can create categories
router.post("/", protect, createCategory);

export default router;

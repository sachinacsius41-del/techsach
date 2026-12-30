
import express from "express";

import {
  listCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public active categories
router.get("/", listCategories);

// Admin: all categories including inactive
router.get("/admin", protectAdmin, listCategories);

// Admin category management
router.post("/", protectAdmin, createCategory);
router.patch("/:id", protectAdmin, updateCategory);
router.delete("/:id", protectAdmin, deleteCategory);

export default router;


import express from "express";

import {
  getPublicBlogs,
  getPublicBlogBySlug,
  getAdminBlogs,
  getAdminBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin routes
router.get("/admin", protectAdmin, getAdminBlogs);
router.get("/admin/:id", protectAdmin, getAdminBlogById);

// Public routes
router.get("/", getPublicBlogs);
router.get("/:slug", getPublicBlogBySlug);

// Protected write operations
router.post("/", protectAdmin, createBlog);
router.patch("/:id", protectAdmin, updateBlog);
router.delete("/:id", protectAdmin, deleteBlog);

export default router;

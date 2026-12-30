import express from "express";

import {
  listProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
  getProjectStats,
} from "../controllers/projectController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", listProjects);

// Protected admin routes
// Keep these BEFORE the dynamic /:id route.
router.get("/admin/stats", protectAdmin, getProjectStats);
router.get("/admin", protectAdmin, listProjects);

router.post("/", protectAdmin, createProject);
router.patch("/:id", protectAdmin, updateProject);
router.delete("/:id", protectAdmin, deleteProject);

// Public single-project route (keep last)
router.get("/:id", getProject);

export default router;
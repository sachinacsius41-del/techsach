import { Router } from "express";

import {
  createContact,
  listContacts,
  getContact,
  updateContact,
  deleteContact,
  getStats,
} from "../controllers/contactController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

import {
  contactLimiter,
  adminWriteLimiter,
} from "../middleware/rateLimitMiddleware.js";

import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

// Public contact form.
router.post(
  "/",
  contactLimiter,
  asyncHandler(createContact)
);

// Protected admin routes.
router.get(
  "/admin/stats",
  protectAdmin,
  asyncHandler(getStats)
);

router.get(
  "/admin",
  protectAdmin,
  asyncHandler(listContacts)
);

router.get(
  "/admin/:id",
  protectAdmin,
  asyncHandler(getContact)
);

router.patch(
  "/admin/:id",
  protectAdmin,
  adminWriteLimiter,
  asyncHandler(updateContact)
);

router.delete(
  "/admin/:id",
  protectAdmin,
  adminWriteLimiter,
  asyncHandler(deleteContact)
);

export default router;

import { Router } from "express";

import {
  login,
  me,
  logout,
  changePassword,
} from "../controllers/authController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";
import { authLimiter } from "../middleware/rateLimitMiddleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.post(
  "/login",
  authLimiter,
  asyncHandler(login)
);

router.get(
  "/me",
  protectAdmin,
  me
);

router.post(
  "/logout",
  protectAdmin,
  asyncHandler(logout)
);

router.patch(
  "/change-password",
  protectAdmin,
  authLimiter,
  asyncHandler(changePassword)
);

export default router;

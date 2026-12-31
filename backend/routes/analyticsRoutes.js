import express from "express";

import {
  trackPageView,
  trackHeartbeat,
  getAnalyticsOverview,
  getAnalyticsLive,
  getAnalyticsPages,
  getAnalyticsSources,
  getAnalyticsDevices,
  getAnalyticsLocations,
  getAnalyticsHistory,
  exportAnalytics,
} from "../controllers/analyticsController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

import {
  analyticsTrackLimiter,
  analyticsAdminLimiter,
} from "../middleware/rateLimitMiddleware.js";

const router = express.Router();

// Public tracking routes
router.post("/track", analyticsTrackLimiter, trackPageView);
router.post("/heartbeat", analyticsTrackLimiter, trackHeartbeat);

// Protected admin analytics routes
router.use("/admin", protectAdmin, analyticsAdminLimiter);

router.get("/admin/overview", getAnalyticsOverview);
router.get("/admin/live", getAnalyticsLive);
router.get("/admin/pages", getAnalyticsPages);
router.get("/admin/sources", getAnalyticsSources);
router.get("/admin/devices", getAnalyticsDevices);
router.get("/admin/locations", getAnalyticsLocations);
router.get("/admin/history", getAnalyticsHistory);
router.get("/admin/export", exportAnalytics);

export default router;
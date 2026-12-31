
import mongoose from "mongoose";

const analyticsEventSchema = new mongoose.Schema(
  {
    visitorId: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    sessionId: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    eventType: {
      type: String,
      enum: ["page_view"],
      default: "page_view",
      required: true,
    },

    path: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },

    pageTitle: {
      type: String,
      default: "",
      trim: true,
      maxlength: 200,
    },

    referrerHost: {
      type: String,
      default: "",
      trim: true,
      maxlength: 255,
    },

    source: {
      type: String,
      default: "direct",
      trim: true,
      maxlength: 100,
    },

    deviceType: {
      type: String,
      enum: ["desktop", "mobile", "tablet", "unknown"],
      default: "unknown",
    },

    browser: {
      type: String,
      default: "unknown",
      trim: true,
      maxlength: 100,
    },

    os: {
      type: String,
      default: "unknown",
      trim: true,
      maxlength: 100,
    },

    // Approximate visitor location
    country: {
      type: String,
      default: "Unknown",
      trim: true,
      maxlength: 100,
    },

    countryCode: {
      type: String,
      default: "",
      uppercase: true,
      trim: true,
      maxlength: 5,
    },

    region: {
      type: String,
      default: "Unknown",
      trim: true,
      maxlength: 100,
    },

    city: {
      type: String,
      default: "Unknown",
      trim: true,
      maxlength: 100,
    },

    timestamp: {
      type: Date,
      default: Date.now,
      required: true,
    },
  },
  {
    versionKey: false,
  }
);

// Analytics indexes
analyticsEventSchema.index({ timestamp: -1 });
analyticsEventSchema.index({ path: 1, timestamp: -1 });
analyticsEventSchema.index({ source: 1, timestamp: -1 });
analyticsEventSchema.index({ sessionId: 1, timestamp: 1 });
analyticsEventSchema.index({ country: 1, timestamp: -1 });
analyticsEventSchema.index({ countryCode: 1, timestamp: -1 });
analyticsEventSchema.index({ city: 1, timestamp: -1 });

export default mongoose.model("AnalyticsEvent", analyticsEventSchema);


import mongoose from "mongoose";

const analyticsSessionSchema = new mongoose.Schema(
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
      unique: true,
      trim: true,
      maxlength: 100,
    },

    entryPage: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },

    currentPage: {
      type: String,
      default: "",
      trim: true,
      maxlength: 500,
    },

    exitPage: {
      type: String,
      default: "",
      trim: true,
      maxlength: 500,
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

    pageViews: {
      type: Number,
      default: 1,
      min: 0,
    },

    startedAt: {
      type: Date,
      default: Date.now,
      required: true,
    },

    lastSeenAt: {
      type: Date,
      default: Date.now,
      required: true,
    },

    endedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Analytics indexes
analyticsSessionSchema.index({ lastSeenAt: -1 });
analyticsSessionSchema.index({ startedAt: -1 });
analyticsSessionSchema.index({ visitorId: 1, startedAt: -1 });
analyticsSessionSchema.index({ country: 1, startedAt: -1 });
analyticsSessionSchema.index({ countryCode: 1, startedAt: -1 });
analyticsSessionSchema.index({ city: 1, startedAt: -1 });
analyticsSessionSchema.index({ source: 1, startedAt: -1 });

export default mongoose.model("AnalyticsSession", analyticsSessionSchema);

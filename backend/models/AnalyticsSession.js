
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
analyticsSessionSchema.index({ source: 1, startedAt: -1 });

export default mongoose.model(
  "AnalyticsSession",
  analyticsSessionSchema
);

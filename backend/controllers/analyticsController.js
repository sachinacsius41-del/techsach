
import jwt from "jsonwebtoken";

import AnalyticsEvent from "../models/AnalyticsEvent.js";
import AnalyticsSession from "../models/AnalyticsSession.js";

const SESSION_ACTIVE_WINDOW = 5 * 60 * 1000;

function clean(value, max = 200) {
  return String(value ?? "").trim().slice(0, max);
}

function validId(value) {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    value.length <= 100
  );
}

function cleanPath(value) {
  const path = clean(value, 500);

  if (!path || !path.startsWith("/")) {
    return "/";
  }

  return path.split("?")[0].split("#")[0] || "/";
}

function isAdminRequest(req) {
  try {
    const token = req.cookies?.adminToken;

    if (!token) return false;

    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    return decoded.role === "admin";
  } catch {
    return false;
  }
}

// DEVICE DETECTION
function getDevice(userAgent) {
  const ua = userAgent.toLowerCase();

  if (/ipad|tablet|kindle|playbook/.test(ua)) {
    return "tablet";
  }

  if (/mobile|iphone|ipod|android/.test(ua)) {
    return "mobile";
  }

  if (ua) return "desktop";

  return "unknown";
}

// BROWSER DETECTION
function getBrowser(userAgent) {
  const ua = userAgent.toLowerCase();

  if (ua.includes("edg/")) return "Edge";

  if (ua.includes("opr/") || ua.includes("opera")) {
    return "Opera";
  }

  if (ua.includes("firefox/")) return "Firefox";

  if (ua.includes("chrome/") && !ua.includes("chromium")) {
    return "Chrome";
  }

  if (ua.includes("safari/") && !ua.includes("chrome")) {
    return "Safari";
  }

  return "unknown";
}

// OPERATING SYSTEM DETECTION
function getOS(userAgent) {
  const ua = userAgent.toLowerCase();

  if (ua.includes("windows")) return "Windows";

  if (ua.includes("iphone") || ua.includes("ipad")) {
    return "iOS";
  }

  if (ua.includes("mac os")) return "macOS";

  if (ua.includes("android")) return "Android";

  if (ua.includes("linux")) return "Linux";

  return "unknown";
}

// REFERRER DETECTION
function getReferrerHost(referrer) {
  try {
    if (!referrer) return "";

    const url = new URL(referrer);

    return clean(
      url.hostname.replace(/^www\./, ""),
      255
    );
  } catch {
    return "";
  }
}

function getSource(referrerHost) {
  if (!referrerHost) return "direct";

  const host = referrerHost.toLowerCase();

  if (
    host.includes("google.") ||
    host.includes("bing.") ||
    host.includes("yahoo.") ||
    host.includes("duckduckgo.")
  ) {
    return "search";
  }

  if (
    host.includes("facebook.") ||
    host.includes("instagram.") ||
    host.includes("linkedin.") ||
    host.includes("twitter.") ||
    host.includes("t.co") ||
    host.includes("youtube.")
  ) {
    return "social";
  }

  return "referral";
}

// TRACKING REQUEST DATA
function getTrackingData(req) {
  const body = req.body || {};

  const userAgent = clean(
    req.headers["user-agent"],
    500
  );

  const referrerHost = getReferrerHost(body.referrer);

  return {
    visitorId: clean(body.visitorId, 100),
    sessionId: clean(body.sessionId, 100),
    path: cleanPath(body.path),
    pageTitle: clean(body.pageTitle, 200),
    referrerHost,
    source: getSource(referrerHost),
    deviceType: getDevice(userAgent),
    browser: getBrowser(userAgent),
    os: getOS(userAgent),
  };
}

// DATE PARSING
function parseDate(value, endOfDay = false) {
  if (!value) return null;

  const raw = clean(value, 50);

  const date = /^\d{4}-\d{2}-\d{2}$/.test(raw)
    ? new Date(
        `${raw}T${
          endOfDay
            ? "23:59:59.999"
            : "00:00:00.000"
        }Z`
      )
    : new Date(raw);

  return Number.isNaN(date.getTime()) ? null : date;
}

// DATE RANGE
function getDateRange(req) {
  const now = new Date();

  const from = parseDate(req.query.from);
  const to = parseDate(req.query.to, true);

  if (from || to) {
    return {
      from: from || new Date(0),
      to: to || now,
    };
  }

  const period = clean(req.query.period || "30d", 20);
  const start = new Date(now);

  switch (period) {
    case "today":
      start.setUTCHours(0, 0, 0, 0);
      break;

    case "7d":
      start.setUTCDate(start.getUTCDate() - 7);
      break;

    case "30d":
      start.setUTCDate(start.getUTCDate() - 30);
      break;

    case "90d":
      start.setUTCDate(start.getUTCDate() - 90);
      break;

    case "year":
      start.setUTCFullYear(
        start.getUTCFullYear() - 1
      );
      break;

    case "all":
      start.setTime(0);
      break;

    default:
      start.setUTCDate(start.getUTCDate() - 30);
  }

  return {
    from: start,
    to: now,
  };
}

function getRangeMatch(range, field = "timestamp") {
  return {
    [field]: {
      $gte: range.from,
      $lte: range.to,
    },
  };
}

// ASYNC ERROR HANDLER
function asyncHandler(handler) {
  return (req, res, next) => {
    Promise.resolve(
      handler(req, res, next)
    ).catch(next);
  };
}

// ============================================
// PUBLIC: TRACK PAGE VIEW
// ============================================

export const trackPageView = asyncHandler(
  async (req, res) => {
    if (isAdminRequest(req)) {
      return res.status(204).end();
    }

    const tracking = getTrackingData(req);

    if (
      !validId(tracking.visitorId) ||
      !validId(tracking.sessionId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid analytics identifiers.",
      });
    }

    let session;

    try {
      session = await AnalyticsSession.findOneAndUpdate(
        {
          sessionId: tracking.sessionId,
          visitorId: tracking.visitorId,
        },
        {
          $set: {
            currentPage: tracking.path,
            lastSeenAt: new Date(),
          },

          $setOnInsert: {
            visitorId: tracking.visitorId,
            sessionId: tracking.sessionId,
            entryPage: tracking.path,
            exitPage: tracking.path,
            referrerHost: tracking.referrerHost,
            source: tracking.source,
            deviceType: tracking.deviceType,
            browser: tracking.browser,
            os: tracking.os,
            startedAt: new Date(),
            endedAt: null,
          },

          $inc: {
            pageViews: 1,
          },
        },
        {
          returnDocument: "after",
          upsert: true,
          runValidators: true,
          setDefaultsOnInsert: false,
        }
      );
    } catch (error) {
      if (error.code === 11000) {
        return res.status(409).json({
          success: false,
          message: "Analytics session conflict. Please retry.",
        });
      }

      throw error;
    }

    await AnalyticsEvent.create({
      visitorId: tracking.visitorId,
      sessionId: tracking.sessionId,
      eventType: "page_view",
      path: tracking.path,
      pageTitle: tracking.pageTitle,
      referrerHost: session.referrerHost,
      source: session.source,
      deviceType: session.deviceType,
      browser: session.browser,
      os: session.os,
      timestamp: new Date(),
    });

    return res.status(202).json({
      success: true,
    });
  }
);

// ============================================
// PUBLIC: SESSION HEARTBEAT
// ============================================

export const trackHeartbeat = asyncHandler(
  async (req, res) => {
    if (isAdminRequest(req)) {
      return res.status(204).end();
    }

    const visitorId = clean(
      req.body?.visitorId,
      100
    );

    const sessionId = clean(
      req.body?.sessionId,
      100
    );

    const path = cleanPath(req.body?.path);

    if (
      !validId(visitorId) ||
      !validId(sessionId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid analytics identifiers.",
      });
    }

    await AnalyticsSession.findOneAndUpdate(
      {
        visitorId,
        sessionId,
      },
      {
        $set: {
          currentPage: path,
          exitPage: path,
          lastSeenAt: new Date(),
          endedAt: null,
        },
      }
    );

    return res.status(204).end();
  }
);

// ============================================
// ADMIN: WEBSITE OVERVIEW
// ============================================

export const getAnalyticsOverview = asyncHandler(
  async (req, res) => {
    const range = getDateRange(req);
    const match = getRangeMatch(range);

    const [
      pageViews,
      visitors,
      sessions,
      activeVisitors,
      durationData,
    ] = await Promise.all([
      AnalyticsEvent.countDocuments(match),

      AnalyticsEvent.distinct(
        "visitorId",
        match
      ),

      AnalyticsSession.countDocuments(
        getRangeMatch(range, "startedAt")
      ),

      AnalyticsSession.distinct("visitorId", {
        lastSeenAt: {
          $gte: new Date(
            Date.now() - SESSION_ACTIVE_WINDOW
          ),
        },
      }),

      AnalyticsSession.aggregate([
        {
          $match: getRangeMatch(range, "startedAt"),
        },
        {
          $project: {
            duration: {
              $max: [
                0,
                {
                  $subtract: [
                    "$lastSeenAt",
                    "$startedAt",
                  ],
                },
              ],
            },
          },
        },
        {
          $group: {
            _id: null,
            average: {
              $avg: "$duration",
            },
          },
        },
      ]),
    ]);

    return res.json({
      success: true,
      stats: {
        pageViews,
        visitors: visitors.length,
        sessions,
        activeVisitors: activeVisitors.length,
        averageSessionDuration: Math.round(
          (durationData[0]?.average || 0) / 1000
        ),
      },
      range: {
        from: range.from,
        to: range.to,
      },
    });
  }
);

// ============================================
// ADMIN: LIVE VISITORS
// ============================================

export const getAnalyticsLive = asyncHandler(
  async (req, res) => {
    const cutoff = new Date(
      Date.now() - SESSION_ACTIVE_WINDOW
    );

    const sessions = await AnalyticsSession.find({
      lastSeenAt: {
        $gte: cutoff,
      },
    })
      .select(
        "visitorId sessionId entryPage currentPage source deviceType browser os pageViews startedAt lastSeenAt"
      )
      .sort({
        lastSeenAt: -1,
      })
      .limit(100)
      .lean();

    const activeVisitors = new Set(
      sessions.map((session) => session.visitorId)
    ).size;

    return res.json({
      success: true,
      activeVisitors,
      activeSessions: sessions.length,
      sessions,
    });
  }
);

// ============================================
// ADMIN: POPULAR PAGES
// ============================================

export const getAnalyticsPages = asyncHandler(
  async (req, res) => {
    const range = getDateRange(req);

    const pages = await AnalyticsEvent.aggregate([
      {
        $match: getRangeMatch(range),
      },
      {
        $group: {
          _id: "$path",
          pageViews: {
            $sum: 1,
          },
          visitors: {
            $addToSet: "$visitorId",
          },
        },
      },
      {
        $project: {
          _id: 0,
          path: "$_id",
          pageViews: 1,
          visitors: {
            $size: "$visitors",
          },
        },
      },
      {
        $sort: {
          pageViews: -1,
        },
      },
      {
        $limit: 20,
      },
    ]);

    return res.json({
      success: true,
      pages,
    });
  }
);

// ============================================
// ADMIN: TRAFFIC SOURCES
// ============================================

export const getAnalyticsSources = asyncHandler(
  async (req, res) => {
    const range = getDateRange(req);

    const sources = await AnalyticsEvent.aggregate([
      {
        $match: getRangeMatch(range),
      },
      {
        $group: {
          _id: "$source",
          pageViews: {
            $sum: 1,
          },
          visitors: {
            $addToSet: "$visitorId",
          },
        },
      },
      {
        $project: {
          _id: 0,
          source: "$_id",
          pageViews: 1,
          visitors: {
            $size: "$visitors",
          },
        },
      },
      {
        $sort: {
          visitors: -1,
        },
      },
    ]);

    return res.json({
      success: true,
      sources,
    });
  }
);

// ============================================
// ADMIN: DEVICES AND BROWSERS
// ============================================

export const getAnalyticsDevices = asyncHandler(
  async (req, res) => {
    const range = getDateRange(req);

    const [
      devices,
      browsers,
      operatingSystems,
    ] = await Promise.all([
      AnalyticsEvent.aggregate([
        {
          $match: getRangeMatch(range),
        },
        {
          $group: {
            _id: "$deviceType",
            count: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            count: -1,
          },
        },
      ]),

      AnalyticsEvent.aggregate([
        {
          $match: getRangeMatch(range),
        },
        {
          $group: {
            _id: "$browser",
            count: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            count: -1,
          },
        },
      ]),

      AnalyticsEvent.aggregate([
        {
          $match: getRangeMatch(range),
        },
        {
          $group: {
            _id: "$os",
            count: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            count: -1,
          },
        },
      ]),
    ]);

    return res.json({
      success: true,
      devices,
      browsers,
      operatingSystems,
    });
  }
);

// ============================================
// ADMIN: HISTORICAL ANALYTICS
// ============================================

export const getAnalyticsHistory = asyncHandler(
  async (req, res) => {
    const range = getDateRange(req);

    const history = await AnalyticsEvent.aggregate([
      {
        $match: getRangeMatch(range),
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$timestamp",
            },
          },
          pageViews: {
            $sum: 1,
          },
          visitors: {
            $addToSet: "$visitorId",
          },
        },
      },
      {
        $project: {
          _id: 0,
          date: "$_id",
          pageViews: 1,
          visitors: {
            $size: "$visitors",
          },
        },
      },
      {
        $sort: {
          date: 1,
        },
      },
    ]);

    return res.json({
      success: true,
      history,
    });
  }
);

// ============================================
// ADMIN: CSV EXPORT
// ============================================

export const exportAnalytics = asyncHandler(
  async (req, res) => {
    const range = getDateRange(req);

    const events = await AnalyticsEvent.find(
      getRangeMatch(range)
    )
      .select(
        "visitorId sessionId path pageTitle source referrerHost deviceType browser os timestamp"
      )
      .sort({
        timestamp: -1,
      })
      .limit(10000)
      .lean();

    const headers = [
      "Visitor ID",
      "Session ID",
      "Page",
      "Page Title",
      "Source",
      "Referrer",
      "Device",
      "Browser",
      "OS",
      "Timestamp",
    ];

    function csvValue(value) {
      let text = String(value ?? "");

      // Prevent spreadsheet formula injection.
      if (/^[=+\-@\t\r]/.test(text)) {
        text = `'${text}`;
      }

      return `"${text.replace(/"/g, '""')}"`;
    }

    const rows = events.map((event) =>
      [
        event.visitorId,
        event.sessionId,
        event.path,
        event.pageTitle,
        event.source,
        event.referrerHost,
        event.deviceType,
        event.browser,
        event.os,
        event.timestamp?.toISOString(),
      ]
        .map(csvValue)
        .join(",")
    );

    const csv = [
      headers.map(csvValue).join(","),
      ...rows,
    ].join("\n");

    res.setHeader(
      "Content-Type",
      "text/csv; charset=utf-8"
    );

    res.setHeader(
      "Content-Disposition",
      'attachment; filename="techsach-analytics.csv"'
    );

    return res.status(200).send(`\uFEFF${csv}`);
  }
);

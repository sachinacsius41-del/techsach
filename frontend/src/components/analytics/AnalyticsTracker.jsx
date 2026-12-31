
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import api from "../../services/api";

const VISITOR_KEY = "techsach_analytics_visitor";
const SESSION_KEY = "techsach_analytics_session";
const SESSION_ACTIVITY_KEY = "techsach_analytics_last_activity";

const HEARTBEAT_INTERVAL = 60 * 1000;
const SESSION_TIMEOUT = 30 * 60 * 1000;

function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return (
    Date.now().toString(36) +
    Math.random().toString(36).slice(2) +
    Math.random().toString(36).slice(2)
  );
}

function getOrCreateVisitorId(fallbackRef) {
  try {
    let id = localStorage.getItem(VISITOR_KEY);

    if (!id) {
      id = fallbackRef.current || createId();
      localStorage.setItem(VISITOR_KEY, id);
    }

    fallbackRef.current = id;
    return id;
  } catch {
    if (!fallbackRef.current) {
      fallbackRef.current = createId();
    }

    return fallbackRef.current;
  }
}

function getOrCreateSessionId(fallbackRef) {
  const now = Date.now();

  try {
    let sessionId = sessionStorage.getItem(SESSION_KEY);
    const lastActivity = Number(
      sessionStorage.getItem(SESSION_ACTIVITY_KEY) || 0
    );

    if (
      !sessionId ||
      !lastActivity ||
      now - lastActivity > SESSION_TIMEOUT
    ) {
      sessionId = createId();
      sessionStorage.setItem(SESSION_KEY, sessionId);
    }

    sessionStorage.setItem(SESSION_ACTIVITY_KEY, String(now));

    fallbackRef.current = sessionId;
    return sessionId;
  } catch {
    if (!fallbackRef.current) {
      fallbackRef.current = createId();
    }

    return fallbackRef.current;
  }
}

function updateSessionActivity() {
  try {
    sessionStorage.setItem(
      SESSION_ACTIVITY_KEY,
      String(Date.now())
    );
  } catch {
    // Storage may be unavailable.
  }
}

function getPageData(pathname) {
  return {
    path: pathname || "/",
    pageTitle: document.title || "",
    referrer: document.referrer || "",
  };
}

export default function AnalyticsTracker() {
  const location = useLocation();

  const heartbeatRef = useRef(null);
  const trackedLocationRef = useRef(null);

  const visitorFallbackRef = useRef(null);
  const sessionFallbackRef = useRef(null);

  const pathname = location.pathname;
  const locationKey = location.key;

  const isAdminPage = pathname.startsWith("/admin");

  useEffect(() => {
    if (isAdminPage) return;

    // Prevent duplicate tracking during React StrictMode effect replay.
    const trackingKey = `${locationKey}:${pathname}`;

    if (trackedLocationRef.current === trackingKey) {
      return;
    }

    trackedLocationRef.current = trackingKey;

    const visitorId = getOrCreateVisitorId(visitorFallbackRef);
    const sessionId = getOrCreateSessionId(sessionFallbackRef);

    const payload = {
      visitorId,
      sessionId,
      ...getPageData(pathname),
    };

    // Record one page view for this navigation.
    api.post("/analytics/track", payload).catch(() => {
      // Analytics failures must never interrupt the website.
    });

    const sendHeartbeat = () => {
      updateSessionActivity();

      api.post("/analytics/heartbeat", payload).catch(() => {
        // Ignore analytics network failures.
      });
    };

    heartbeatRef.current = window.setInterval(
      sendHeartbeat,
      HEARTBEAT_INTERVAL
    );

    return () => {
      if (heartbeatRef.current) {
        window.clearInterval(heartbeatRef.current);
        heartbeatRef.current = null;
      }
    };
  }, [pathname, locationKey, isAdminPage]);

  return null;
}

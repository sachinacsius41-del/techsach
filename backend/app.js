
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/authRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";

import { verifyOrigin } from "./middleware/originMiddleware.js";
import { adminWriteLimiter } from "./middleware/rateLimitMiddleware.js";

import {
  notFound,
  errorHandler,
} from "./middleware/errorMiddleware.js";

const app = express();

// Render reverse proxy configuration.
// Express uses the forwarded client IP supplied by the trusted proxy.
if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

const allowedOrigins = (
  process.env.CLIENT_URL || "http://localhost:5173"
)
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.disable("x-powered-by");

app.use(helmet());

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) {
        return callback(null, false);
      }

      const normalizedOrigin = origin.replace(/\/$/, "");

      if (allowedOrigins.includes(normalizedOrigin)) {
        return callback(null, true);
      }

      return callback(new Error("Origin not allowed by CORS."));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "20kb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "20kb",
  })
);

app.use(cookieParser());

// Verify origin for unsafe requests.
app.use((req, res, next) => {
  const unsafeMethods = ["POST", "PUT", "PATCH", "DELETE"];

  if (!unsafeMethods.includes(req.method)) {
    return next();
  }

  return verifyOrigin(req, res, next);
});

// API health check.
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "ok",
    service: "TECHSACH API",
  });
});

// Admin write rate limiter.
const limitAdminWrites = (req, res, next) => {
  const writeMethods = ["POST", "PUT", "PATCH", "DELETE"];

  if (!writeMethods.includes(req.method)) {
    return next();
  }

  return adminWriteLimiter(req, res, next);
};

// API ROUTES
app.use("/api/auth", authRoutes);

app.use("/api/contact", contactRoutes);

app.use("/api/projects", limitAdminWrites, projectRoutes);

app.use("/api/categories", limitAdminWrites, categoryRoutes);

app.use("/api/blogs", limitAdminWrites, blogRoutes);

app.use("/api/uploads", uploadRoutes);

// WEBSITE ANALYTICS
app.use("/api/analytics", analyticsRoutes);

// ERROR HANDLING
app.use(notFound);

app.use(errorHandler);

export default app;

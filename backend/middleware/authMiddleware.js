
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

export async function protectAdmin(req, res, next) {
  try {
    const token = req.cookies?.adminToken;

    if (!token) {
      return res.status(401).json({
        message: "Authentication required.",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    if (!decoded.id || decoded.role !== "admin") {
      return res.status(403).json({
        message: "Admin access denied.",
      });
    }

    const admin = await Admin.findById(decoded.id).select(
      "_id name email role tokenVersion"
    );

    if (!admin || admin.role !== "admin") {
      return res.status(403).json({
        message: "Admin access denied.",
      });
    }

    if (
      Number(decoded.tokenVersion ?? 0) !==
      Number(admin.tokenVersion ?? 0)
    ) {
      return res.status(401).json({
        message: "Your session has expired. Please sign in again.",
      });
    }

    req.admin = admin;
    next();
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError" ||
      error.name === "NotBeforeError"
    ) {
      return res.status(401).json({
        message: "Invalid or expired session. Please sign in again.",
      });
    }

    next(error);
  }
}

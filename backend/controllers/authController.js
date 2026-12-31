import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

const COOKIE_NAME = "adminToken";
const SESSION_DURATION = 24 * 60 * 60 * 1000;

const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
  maxAge: SESSION_DURATION,
};

const clearCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
};

export async function login(req, res) {
  const email = String(req.body?.email || "")
    .trim()
    .toLowerCase();

  const password = String(req.body?.password || "");

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required.",
    });
  }

  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    return res.status(500).json({
      message: "Authentication is not configured.",
    });
  }

  const admin = await Admin.findOne({ email }).select("+password");

  if (!admin || !(await bcrypt.compare(password, admin.password))) {
    return res.status(401).json({
      message: "Invalid email or password.",
    });
  }

  if (admin.role !== "admin") {
    return res.status(403).json({
      message: "Admin access denied.",
    });
  }

  const token = jwt.sign(
    {
      id: admin._id.toString(),
      role: "admin",
      tokenVersion: Number(admin.tokenVersion || 0),
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
      algorithm: "HS256",
    }
  );

  res.cookie(COOKIE_NAME, token, cookieOptions);

  return res.json({
    success: true,
    message: "Login successful.",
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  });
}

export function me(req, res) {
  return res.json({
    success: true,
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
    },
  });
}

export async function logout(req, res) {
  await Admin.updateOne(
    { _id: req.admin._id },
    { $inc: { tokenVersion: 1 } }
  );

  res.clearCookie(COOKIE_NAME, clearCookieOptions);

  return res.json({
    success: true,
    message: "Logged out successfully.",
  });
}

export async function changePassword(req, res) {
  const currentPassword = String(
    req.body?.currentPassword || ""
  );

  const newPassword = String(req.body?.newPassword || "");

  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      message: "Current and new passwords are required.",
    });
  }

  if (newPassword.length < 12 || newPassword.length > 128) {
    return res.status(400).json({
      message: "New password must contain 12 to 128 characters.",
    });
  }

  if (
    !/[A-Z]/.test(newPassword) ||
    !/[a-z]/.test(newPassword) ||
    !/[0-9]/.test(newPassword)
  ) {
    return res.status(400).json({
      message: "Use uppercase, lowercase and numeric characters.",
    });
  }

  const admin = await Admin.findById(req.admin._id).select(
    "+password tokenVersion"
  );

  if (!admin) {
    return res.status(404).json({
      message: "Admin account not found.",
    });
  }

  const matches = await bcrypt.compare(
    currentPassword,
    admin.password
  );

  if (!matches) {
    return res.status(401).json({
      message: "Your current password is incorrect.",
    });
  }

  const samePassword = await bcrypt.compare(
    newPassword,
    admin.password
  );

  if (samePassword) {
    return res.status(400).json({
      message:
        "Choose a password different from your current password.",
    });
  }

  admin.password = await bcrypt.hash(newPassword, 12);
  admin.tokenVersion = Number(admin.tokenVersion || 0) + 1;

  await admin.save();

  res.clearCookie(COOKIE_NAME, clearCookieOptions);

  return res.json({
    success: true,
    message:
      "Password changed successfully. Please sign in again.",
  });
}
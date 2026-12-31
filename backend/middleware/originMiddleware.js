
const allowedOrigins = (
  process.env.CLIENT_URL || "http://localhost:5173"
)
  .split(",")
 .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

export function verifyOrigin(req, res, next) {
  const origin = req.get("Origin");

  if (!origin || !allowedOrigins.includes(origin)) {
    return res.status(403).json({
      message: "Request origin not allowed.",
    });
  }

  next();
}

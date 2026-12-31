import "dotenv/config";
import bcrypt from "bcryptjs";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import Admin from "./models/Admin.js";

/**
 * Creates the configured admin on first startup and repairs the role of an
 * existing configured admin without changing its password.
 */
async function bootstrapAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.warn(
      "ADMIN_EMAIL / ADMIN_PASSWORD not configured; admin bootstrap skipped."
    );
    return;
  }

  let admin = await Admin.findOne({ email });

  if (!admin) {
    await Admin.create({
      name: process.env.ADMIN_NAME?.trim() || "Site Admin",
      email,
      password: await bcrypt.hash(password, 12),
      role: "admin",
      tokenVersion: 0,
    });

    console.log("Configured admin account created successfully.");
    return;
  }

  if (admin.role !== "admin") {
    admin.role = "admin";
    admin.tokenVersion = (Number(admin.tokenVersion) || 0) + 1;
    await admin.save();
    console.log(
      "Configured admin role repaired; previous admin sessions revoked."
    );
    return;
  }

  console.log("Configured admin account verified.");
}

const port = Number(process.env.PORT) || 5000;

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must contain at least 32 characters.");
}

await connectDB();
await bootstrapAdmin();

app.listen(port, () => {
  console.log(`TECHSACH API running on port ${port}`);
});

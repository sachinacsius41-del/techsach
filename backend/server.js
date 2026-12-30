import 'dotenv/config';
import bcrypt from 'bcryptjs';
import app from './app.js';
import { connectDB } from './config/db.js';
import Admin from './models/Admin.js';
async function bootstrapAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) { console.warn('ADMIN_EMAIL / ADMIN_PASSWORD not set; admin account was not seeded.'); return; }
  const existing = await Admin.findOne({ email });
  if (!existing) await Admin.create({ name: process.env.ADMIN_NAME || 'Site Admin', email, password: await bcrypt.hash(password, 12) });
}
const port = process.env.PORT || 5000;
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new Error('JWT_SECRET must contain at least 32 characters.');
await connectDB();
await bootstrapAdmin();
app.listen(port, () => console.log(`TECHSACH API running on port ${port}`));

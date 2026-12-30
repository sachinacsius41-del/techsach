import Contact from '../models/Contact.js';
import { sendEnquiryNotification } from '../utils/sendEmail.js';
const clean = (v, max) => String(v ?? '').trim().slice(0, max);
export async function createContact(req, res) {
  const name = clean(req.body.name, 100), email = clean(req.body.email, 160).toLowerCase(), message = clean(req.body.message, 5000);
  if (!name || !email || !message) return res.status(400).json({ message: 'Name, email and message are required.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Please enter a valid email address.' });
  const enquiry = await Contact.create({ name, email, phone: clean(req.body.phone, 30), service: clean(req.body.service, 120), message });
  try { await sendEnquiryNotification(enquiry); } catch (error) { console.error('Email notification failed:', error.message); }
  res.status(201).json({ message: 'Thank you. Your enquiry has been submitted successfully.', enquiryId: enquiry._id });
}
export async function listContacts(req, res) {
  const page = Math.max(1, Number(req.query.page) || 1), limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
  const filter = {};
  if (['new', 'pending', 'replied', 'resolved'].includes(req.query.status)) filter.status = req.query.status;
  if (req.query.search) { const s = String(req.query.search).trim().slice(0, 100); filter.$or = ['name', 'email', 'phone', 'service', 'message'].map(k => ({ [k]: { $regex: s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' } })); }
  const [items, total] = await Promise.all([Contact.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit), Contact.countDocuments(filter)]);
  res.json({ items, total, page, pages: Math.ceil(total / limit) });
}
export async function getContact(req, res) { const item = await Contact.findById(req.params.id); if (!item) return res.status(404).json({ message: 'Enquiry not found.' }); res.json({ item }); }
export async function updateContact(req, res) {
  const updates = {};
  if (req.body.status !== undefined) { if (!['new', 'pending', 'replied', 'resolved'].includes(req.body.status)) return res.status(400).json({ message: 'Invalid status.' }); updates.status = req.body.status; }
  if (req.body.adminNote !== undefined) updates.adminNote = clean(req.body.adminNote, 3000);
  const item = await Contact.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'Enquiry not found.' }); res.json({ message: 'Enquiry updated.', item });
}
export async function deleteContact(req, res) { const item = await Contact.findByIdAndDelete(req.params.id); if (!item) return res.status(404).json({ message: 'Enquiry not found.' }); res.json({ message: 'Enquiry deleted.' }); }
export async function getStats(req, res) {
  const [total, fresh, pending, replied, resolved, recent] = await Promise.all([
    Contact.countDocuments(), Contact.countDocuments({ status: 'new' }), Contact.countDocuments({ status: 'pending' }), Contact.countDocuments({ status: 'replied' }), Contact.countDocuments({ status: 'resolved' }), Contact.find().sort({ createdAt: -1 }).limit(5).select('name email service status createdAt')
  ]);
  res.json({ stats: { total, new: fresh, pending, replied, resolved }, recent });
}


import mongoose from "mongoose";
import Contact from "../models/Contact.js";
import { sendEnquiryNotification } from "../utils/sendEmail.js";

const clean = (value, max) =>
  String(value ?? "").trim().slice(0, max);

const VALID_STATUSES = ["new", "pending", "replied", "resolved"];

// Create public contact enquiry.
export async function createContact(req, res) {
  const body = req.body || {};

  const name = clean(body.name, 100);
  const email = clean(body.email, 160).toLowerCase();
  const message = clean(body.message, 5000);

  if (!name || !email || !message) {
    return res.status(400).json({
      message: "Name, email and message are required.",
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      message: "Please enter a valid email address.",
    });
  }

  const enquiry = await Contact.create({
    name,
    email,
    phone: clean(body.phone, 30),
    service: clean(body.service, 120),
    message,
  });

  try {
    await sendEnquiryNotification(enquiry);
  } catch (error) {
    console.error("Email notification failed:", error.message);
  }

  return res.status(201).json({
    message: "Thank you. Your enquiry has been submitted successfully.",
    enquiryId: enquiry._id,
  });
}

// List enquiries with pagination, status filtering and search.
export async function listContacts(req, res) {
  const page = Math.max(
    1,
    Math.floor(Number(req.query.page) || 1)
  );

  const limit = Math.min(
    100,
    Math.max(1, Math.floor(Number(req.query.limit) || 20))
  );

  const filter = {};

  if (VALID_STATUSES.includes(req.query.status)) {
    filter.status = req.query.status;
  }

  const search = clean(req.query.search, 100);

  if (search) {
    const escapedSearch = search.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    filter.$or = [
      "name",
      "email",
      "phone",
      "service",
      "message",
    ].map((field) => ({
      [field]: {
        $regex: escapedSearch,
        $options: "i",
      },
    }));
  }

  const [items, total] = await Promise.all([
    Contact.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),

    Contact.countDocuments(filter),
  ]);

  return res.json({
    items,
    total,
    page,
    pages: Math.ceil(total / limit),
  });
}

// Get one enquiry.
export async function getContact(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      message: "Invalid enquiry ID.",
    });
  }

  const item = await Contact.findById(req.params.id);

  if (!item) {
    return res.status(404).json({
      message: "Enquiry not found.",
    });
  }

  return res.json({ item });
}

// Update enquiry status or admin note.
export async function updateContact(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      message: "Invalid enquiry ID.",
    });
  }

  const body = req.body || {};
  const updates = {};

  if (body.status !== undefined) {
    if (!VALID_STATUSES.includes(body.status)) {
      return res.status(400).json({
        message: "Invalid status.",
      });
    }

    updates.status = body.status;
  }

  if (body.adminNote !== undefined) {
    if (typeof body.adminNote !== "string") {
      return res.status(400).json({
        message: "Admin note must be text.",
      });
    }

    updates.adminNote = clean(body.adminNote, 3000);
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      message: "No valid update information provided.",
    });
  }

  const item = await Contact.findByIdAndUpdate(
    req.params.id,
    updates,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!item) {
    return res.status(404).json({
      message: "Enquiry not found.",
    });
  }

  return res.json({
    message: "Enquiry updated.",
    item,
  });
}

// Delete enquiry.
export async function deleteContact(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      message: "Invalid enquiry ID.",
    });
  }

  const item = await Contact.findByIdAndDelete(req.params.id);

  if (!item) {
    return res.status(404).json({
      message: "Enquiry not found.",
    });
  }

  return res.json({
    message: "Enquiry deleted.",
  });
}

// Admin enquiry dashboard statistics.
export async function getStats(req, res) {
  const [
    total,
    fresh,
    pending,
    replied,
    resolved,
    recent,
  ] = await Promise.all([
    Contact.countDocuments(),
    Contact.countDocuments({ status: "new" }),
    Contact.countDocuments({ status: "pending" }),
    Contact.countDocuments({ status: "replied" }),
    Contact.countDocuments({ status: "resolved" }),

    Contact.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name email service status createdAt"),
  ]);

  return res.json({
    stats: {
      total,
      new: fresh,
      pending,
      replied,
      resolved,
    },
    recent,
  });
}


import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

export async function login(req, res) {
  const email = String(req.body.email || '')
    .trim()
    .toLowerCase();

  const password = String(req.body.password || '');

  if (!email || !password) {
    return res.status(400).json({
      message: 'Email and password are required.',
    });
  }

  const admin = await Admin.findOne({ email }).select(
    '+password tokenVersion'
  );

  if (
    !admin ||
    !(await bcrypt.compare(password, admin.password))
  ) {
    return res.status(401).json({
      message: 'Invalid email or password.',
    });
  }

  const token = jwt.sign(
    {
      id: admin._id,
      role: 'admin',
      tokenVersion: admin.tokenVersion || 0,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d',
    }
  );

  res.json({
    token,
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
    },
  });
}

export function me(req, res) {
  res.json({
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
    },
  });
}

export async function changePassword(req, res) {
  const currentPassword = String(
    req.body.currentPassword || ''
  );

  const newPassword = String(req.body.newPassword || '');

  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      message: 'Current and new passwords are required.',
    });
  }

  if (newPassword.length < 10 || newPassword.length > 128) {
    return res.status(400).json({
      message: 'New password must contain 10 to 128 characters.',
    });
  }

  if (
    !/[A-Z]/.test(newPassword) ||
    !/[a-z]/.test(newPassword) ||
    !/[0-9]/.test(newPassword)
  ) {
    return res.status(400).json({
      message:
        'Use uppercase, lowercase and numeric characters in your new password.',
    });
  }

  const admin = await Admin.findById(req.admin._id).select(
    '+password tokenVersion'
  );

  if (!admin) {
    return res.status(404).json({
      message: 'Admin account not found.',
    });
  }

  const matches = await bcrypt.compare(
    currentPassword,
    admin.password
  );

  if (!matches) {
    return res.status(401).json({
      message: 'Your current password is incorrect.',
    });
  }

  const samePassword = await bcrypt.compare(
    newPassword,
    admin.password
  );

  if (samePassword) {
    return res.status(400).json({
      message: 'Choose a password different from your current password.',
    });
  }

  admin.password = await bcrypt.hash(newPassword, 12);
  admin.tokenVersion = (admin.tokenVersion || 0) + 1;

  await admin.save();

  res.json({
    message:
      'Password changed successfully. Please sign in again.',
  });
}

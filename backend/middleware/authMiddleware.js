
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

export async function protectAdmin(req, res, next) {
  try {
    const header = req.headers.authorization || '';

    const token = header.startsWith('Bearer ')
      ? header.slice(7)
      : req.cookies?.adminToken;

    if (!token) {
      return res.status(401).json({
        message: 'Authentication required.',
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const admin = await Admin.findById(decoded.id).select(
      '_id name email role tokenVersion'
    );

    if (!admin) {
      return res.status(401).json({
        message: 'Admin account not found.',
      });
    }

    if (
      Number(decoded.tokenVersion || 0) !==
      Number(admin.tokenVersion || 0)
    ) {
      return res.status(401).json({
        message: 'Your session has expired. Please sign in again.',
      });
    }

    req.admin = admin;
    next();
  } catch {
    return res.status(401).json({
      message: 'Session expired. Please sign in again.',
    });
  }
}

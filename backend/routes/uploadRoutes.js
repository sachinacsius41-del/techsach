
import express from "express";
import multer from "multer";

import { protectAdmin } from "../middleware/authMiddleware.js";
import { uploadLimiter } from "../middleware/rateLimitMiddleware.js";

import {
  uploadProjectImage,
  uploadProjectImageFromUrl,
} from "../controllers/uploadController.js";

const router = express.Router();

const allowedMimeTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 1,
    fields: 5,
    parts: 6,
  },


fileFilter: (req, file, callback) => {
  if (!allowedMimeTypes.includes(file.mimetype)) {
    const error = new Error(
      "Only JPG, PNG, WEBP and GIF images are allowed."
    );

    error.statusCode = 400;

    return callback(error);
  }

  callback(null, true);
},

});

// Admin image upload.
router.post(
  "/project-image",
  protectAdmin,
  uploadLimiter,
  upload.single("image"),
  uploadProjectImage
);

// Admin image import from URL.
router.post(
  "/project-image/url",
  protectAdmin,
  uploadLimiter,
  express.json({ limit: "10kb" }),
  uploadProjectImageFromUrl
);

export default router;

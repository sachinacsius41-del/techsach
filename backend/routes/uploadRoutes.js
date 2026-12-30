import express from "express";
import multer from "multer";

import { protectAdmin } from "../middleware/authMiddleware.js";

import {
  uploadProjectImage,
  uploadProjectImageFromUrl,
} from "../controllers/uploadController.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 1,
  },
  fileFilter: (req, file, callback) => {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.mimetype)) {
      return callback(
        new Error("Only JPG, PNG, WEBP and GIF images are allowed.")
      );
    }

    callback(null, true);
  },
});

router.post(
  "/project-image",
  protectAdmin,
  upload.single("image"),
  uploadProjectImage
);

router.post(
  "/project-image/url",
  protectAdmin,
  uploadProjectImageFromUrl
);

export default router;
import cloudinary from "../config/cloudinary.js";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const allowedTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

function validateImageUrl(value) {
  let url;

  try {
    url = new URL(value);
  } catch {
    throw new Error("Please provide a valid image URL.");
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("Only HTTP and HTTPS image URLs are supported.");
  }

  const hostname = url.hostname.toLowerCase();

  if (
    url.username ||
    url.password ||
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname === "127.0.0.1" ||
    hostname === "::1" ||
    hostname === "0.0.0.0" ||
    hostname.endsWith(".local")
  ) {
    throw new Error("This image URL is not allowed.");
  }

  return url.toString();
}

function uploadBuffer(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "techsach/projects",
        resource_type: "image",
        allowed_formats: ["jpg", "jpeg", "png", "webp", "gif"],
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    stream.end(buffer);
  });
}

export async function uploadProjectImage(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image to upload.",
      });
    }

    if (!allowedTypes.includes(req.file.mimetype)) {
      return res.status(400).json({
        success: false,
        message: "Only JPG, PNG, WEBP and GIF images are allowed.",
      });
    }

    if (req.file.size > MAX_FILE_SIZE) {
      return res.status(400).json({
        success: false,
        message: "Image size must be less than 10 MB.",
      });
    }

    const result = await uploadBuffer(req.file.buffer);

    return res.status(201).json({
      success: true,
      message: "Image uploaded successfully.",
      image: {
        url: result.secure_url,
        publicId: result.public_id,
      },
    });
  } catch (error) {
    console.error("Cloudinary gallery upload error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to upload image.",
    });
  }
}

export async function uploadProjectImageFromUrl(req, res) {
  try {
    const { imageUrl } = req.body;

    if (!imageUrl || typeof imageUrl !== "string") {
      return res.status(400).json({
        success: false,
        message: "Image URL is required.",
      });
    }

    const validUrl = validateImageUrl(imageUrl.trim());

    const result = await cloudinary.uploader.upload(validUrl, {
      folder: "techsach/projects",
      resource_type: "image",
      allowed_formats: ["jpg", "jpeg", "png", "webp", "gif"],
    });

    return res.status(201).json({
      success: true,
      message: "Image imported successfully.",
      image: {
        url: result.secure_url,
        publicId: result.public_id,
      },
    });
  } catch (error) {
    console.error("Cloudinary URL upload error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to import image URL.",
    });
  }
}
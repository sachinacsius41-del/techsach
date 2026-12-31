import cloudinary from "../config/cloudinary.js";
import { fileTypeFromBuffer } from "file-type";
import { lookup } from "node:dns/promises";
import https from "node:https";
import net from "node:net";
import ipaddr from "ipaddr.js";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_REDIRECTS = 3;
const REQUEST_TIMEOUT = 15000;

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const EXTENSIONS = ["jpg", "jpeg", "png", "webp", "gif"];

function isPublicIp(address) {
  try {
    if (!ipaddr.isValid(address)) return false;

    const parsed = ipaddr.parse(address);

    if (parsed.kind() === "ipv6" && parsed.isIPv4MappedAddress()) {
      return parsed.toIPv4Address().range() === "unicast";
    }

    return parsed.range() === "unicast";
  } catch {
    return false;
  }
}

async function resolvePublicAddress(hostname) {
  const normalized = hostname.toLowerCase().replace(/\.$/, "");

  if (
    normalized === "localhost" ||
    normalized.endsWith(".localhost") ||
    normalized.endsWith(".local") ||
    normalized.endsWith(".internal")
  ) {
    throw new Error("This image host is not allowed.");
  }

  if (net.isIP(normalized)) {
    if (!isPublicIp(normalized)) {
      throw new Error("Private or reserved IP addresses are not allowed.");
    }

    return normalized;
  }

  const addresses = await lookup(normalized, { all: true });

  if (!addresses.length) {
    throw new Error("Unable to resolve image host.");
  }

  // Reject the hostname if any returned address is private/reserved.
  if (addresses.some((item) => !isPublicIp(item.address))) {
    throw new Error("Image host resolves to a private or reserved address.");
  }

  return addresses[0].address;
}

function validateRemoteUrl(value) {
  let url;

  try {
    url = new URL(value);
  } catch {
    throw new Error("Please provide a valid image URL.");
  }

  if (url.protocol !== "https:") {
    throw new Error("Only HTTPS image URLs are supported.");
  }

  if (
    url.username ||
    url.password ||
    url.port && url.port !== "443"
  ) {
    throw new Error("This image URL is not allowed.");
  }

  if (!url.hostname) {
    throw new Error("Image hostname is required.");
  }

  url.hash = "";

  return url;
}

function fetchRemoteImage(url, pinnedAddress, redirects = 0) {
  return new Promise((resolve, reject) => {
    const request = https.request(
      url,
      {
        method: "GET",
        servername: url.hostname,
        lookup: (_hostname, _options, callback) => {
          callback(null, pinnedAddress, net.isIP(pinnedAddress));
        },
        headers: {
          Accept: "image/jpeg,image/png,image/webp,image/gif",
          "User-Agent": "TECHSACH-Image-Importer/1.0",
        },
        timeout: REQUEST_TIMEOUT,
      },
      (response) => {
        const status = response.statusCode || 0;

        if ([301, 302, 303, 307, 308].includes(status)) {
          const location = response.headers.location;
          response.resume();

          if (!location || redirects >= MAX_REDIRECTS) {
            return reject(new Error("Too many or invalid image redirects."));
          }

          const nextUrl = validateRemoteUrl(
            new URL(location, url).toString()
          );

          return resolve(
            (async () => {
              const address = await resolvePublicAddress(nextUrl.hostname);
              return fetchRemoteImage(
                nextUrl,
                address,
                redirects + 1
              );
            })().then(resolve, reject)
          );
        }

        if (status !== 200) {
          response.resume();
          return reject(new Error("Remote image could not be downloaded."));
        }

        const declaredLength = Number(response.headers["content-length"]);

        if (
          Number.isFinite(declaredLength) &&
          declaredLength > MAX_FILE_SIZE
        ) {
          response.destroy();
          return reject(new Error("Image size must be less than 10 MB."));
        }

        const chunks = [];
        let totalSize = 0;

        response.on("data", (chunk) => {
          totalSize += chunk.length;

          if (totalSize > MAX_FILE_SIZE) {
            response.destroy(
              new Error("Image size must be less than 10 MB.")
            );
            return;
          }

          chunks.push(chunk);
        });

        response.on("end", () => {
          resolve(Buffer.concat(chunks));
        });

        response.on("error", reject);
      }
    );

    request.on("timeout", () => {
      request.destroy(new Error("Image download timed out."));
    });

    request.on("error", reject);
    request.end();
  });
}

async function uploadBuffer(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "techsach/projects",
        resource_type: "image",
        allowed_formats: EXTENSIONS,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    stream.end(buffer);
  });
}

async function validateImageBuffer(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw new Error("Invalid image file.");
  }

  if (buffer.length > MAX_FILE_SIZE) {
    throw new Error("Image size must be less than 10 MB.");
  }

  const detected = await fileTypeFromBuffer(buffer);

  if (!detected || !ALLOWED_MIME_TYPES.has(detected.mime)) {
    throw new Error("Only valid JPG, PNG, WEBP and GIF images are allowed.");
  }

  return detected;
}

export async function uploadProjectImage(req, res) {
  try {
    if (!req.file?.buffer) {
      return res.status(400).json({
        success: false,
        message: "Please select an image to upload.",
      });
    }

    await validateImageBuffer(req.file.buffer);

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
    console.error("Cloudinary gallery upload error:", error.message);

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to upload image.",
    });
  }
}

export async function uploadProjectImageFromUrl(req, res) {
  try {
    const { imageUrl } = req.body || {};

    if (!imageUrl || typeof imageUrl !== "string") {
      return res.status(400).json({
        success: false,
        message: "Image URL is required.",
      });
    }

    const url = validateRemoteUrl(imageUrl.trim());
    const address = await resolvePublicAddress(url.hostname);

    const buffer = await fetchRemoteImage(url, address);

    await validateImageBuffer(buffer);

    const result = await uploadBuffer(buffer);

    return res.status(201).json({
      success: true,
      message: "Image imported successfully.",
      image: {
        url: result.secure_url,
        publicId: result.public_id,
      },
    });
  } catch (error) {
    console.error("Cloudinary URL upload error:", error.message);

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to import image URL.",
    });
  }
}
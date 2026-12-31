
export function notFound(req, res) {
  return res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  let status = Number(err.statusCode || err.status) || 500;
  let message = "Something went wrong. Please try again.";

  // Multer upload errors.
  if (err.name === "MulterError") {
    status = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;

    message =
      err.code === "LIMIT_FILE_SIZE"
        ? "Image size must be less than 10 MB."
        : "Invalid image upload request.";
  }

  // Invalid file type from the upload file filter.
  else if (err.statusCode === 400) {
    status = 400;
    message = err.message || "Invalid request.";
  }

  // Invalid MongoDB document ID.
  else if (err.name === "CastError") {
    status = 400;
    message = "Invalid resource ID.";
  }

  // Mongoose validation errors.
  else if (err.name === "ValidationError") {
    status = 400;
    message = "Please check the submitted information.";
  }

  // Duplicate MongoDB records.
  else if (err.code === 11000) {
    status = 409;
    message = "A record with this information already exists.";
  }

  // Invalid JSON request body.
  else if (err.type === "entity.parse.failed") {
    status = 400;
    message = "Invalid JSON request body.";
  }

  // Request body exceeds configured size.
  else if (err.type === "entity.too.large") {
    status = 413;
    message = "Request body is too large.";
  }

  // Prevent invalid status codes from being returned.
  if (!Number.isInteger(status) || status < 400 || status > 599) {
    status = 500;
  }

  if (status !== 500 && !message) {
    message = err.message || "Invalid request.";
  }

  if (status === 500) {
    console.error("Server error:", err);
  } else {
    console.warn(`Request error ${status}:`, err.message);
  }

  return res.status(status).json({
    success: false,
    message,
  });
}

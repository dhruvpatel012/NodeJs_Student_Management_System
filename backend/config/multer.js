const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    // unique name avoids overwriting existing files
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  // allow only common image MIME types
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    // mark error as 400 so error middleware returns Bad Request JSON
    const error = new Error("Only JPG, PNG and WEBP images are allowed");
    error.statusCode = 400;
    cb(error, false);
  }
};

const upload = multer({
  storage: storage,

  fileFilter: fileFilter,

  // cap uploads at 2 MB
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
});

module.exports = upload;

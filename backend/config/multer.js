
const multer = require("multer");
const path = require("path");

// Storage Configuration
const storage = multer.diskStorage({

    // Where to store uploaded files
    destination: (req, file, cb) => {

        cb(null, "uploads/");

    },

    // File name configuration
    filename: (req, file, cb) => {

        const uniqueName =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1E9) +
            path.extname(file.originalname);

        cb(null, uniqueName);

    }

});

// File Type Validation
const fileFilter = (req, file, cb) => {

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (allowedTypes.includes(file.mimetype)) {

        cb(null, true);

    } else {

        cb(new Error("Only JPG, PNG and WEBP images are allowed"), false);

    }

};

// Multer Configuration
const upload = multer({

    storage: storage,

    fileFilter: fileFilter,

    limits: {
        fileSize: 2 * 1024 * 1024
    }

});

// Export
module.exports = upload;

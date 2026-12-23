const fs = require("fs");
const express = require("express");
const dotenv = require("dotenv");
const multer = require("multer");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");
const adminRoutes = require("./routes/adminRoutes");

// load .env before reading config values
dotenv.config();

// fail fast if required config is missing
if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
  console.error("Missing required env vars: MONGO_URI and JWT_SECRET");
  process.exit(1);
}

// ensure uploads folder exists before Multer or static middleware run
fs.mkdirSync("uploads", { recursive: true });

const app = express();

// parse JSON request bodies before routes
app.use(express.json());

// serve saved student images publicly
app.use("/uploads", express.static("uploads"));

app.use("/api/students", studentRoutes);

app.use("/api/admin", adminRoutes);

// GET / (public)
app.get("/", (req, res) => {
  res.send("Student Management System API Running");
});

// return Multer and file filter errors as 400 JSON
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError || err.statusCode === 400) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

const startServer = async () => {
  try {
    // wait for MongoDB before accepting traffic
    await connectDB();

    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  } catch (error) {
    console.log("Server startup failed:", error.message);

    process.exit(1);
  }
};

startServer();

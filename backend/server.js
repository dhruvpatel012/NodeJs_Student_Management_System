const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// Import Student Routes
const studentRoutes = require("./routes/studentRoutes");
// Load Environment Variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Serve uploaded images
app.use("/uploads", express.static("uploads"));

// Student API Routes
app.use("/api/students", studentRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Student Management System API Running");
});

// Start Server
const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();

const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// Import Student Routes
const studentRoutes = require("./routes/studentRoutes");

//  Import Admin Routes
const adminRoutes = require("./routes/adminRoutes");
// Load Environment Variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Serve uploaded images
app.use("/uploads", express.static("uploads"));

// Student API Routes
app.use("/api/students", studentRoutes);

app.use("/api/admin", adminRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Student Management System API Running");
});

// Start Server
const startServer = async () => {
  try {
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

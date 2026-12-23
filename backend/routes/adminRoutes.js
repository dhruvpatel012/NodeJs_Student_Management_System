const express = require("express");

const router = express.Router();

const { registerAdmin, loginAdmin } = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");

// POST /api/admin/register (public)
router.post("/register", registerAdmin);

// POST /api/admin/login (public)
router.post("/login", loginAdmin);

// GET /api/admin/dashboard (protected)
router.get("/dashboard", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Admin Dashboard",

    admin: req.admin,
  });
});

module.exports = router;

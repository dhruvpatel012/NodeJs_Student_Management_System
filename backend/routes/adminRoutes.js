const express = require("express");

const router = express.Router();

const { registerAdmin, loginAdmin } = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");

// ADMIN REGISTRATION
router.post("/register", registerAdmin);

// ADMIN LOGIN
router.post("/login", loginAdmin);

router.get("/dashboard", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Admin Dashboard",

    admin: req.admin,
  });
});

module.exports = router;

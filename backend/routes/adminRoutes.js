const express = require("express");

const router = express.Router();

const { registerAdmin, loginAdmin } = require("../controllers/adminController");

// ADMIN REGISTRATION
router.post("/register", registerAdmin);

// ADMIN LOGIN
router.post("/login", loginAdmin);

module.exports = router;

const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../config/multer");

const {
  createStudent,
  getAllStudents,
  getSingleStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

// run auth before Multer so unauthenticated uploads never hit disk
router.use(protect);

// POST /api/students (protected)
// parse multipart form and "image" file first
router.post("/", upload.single("image"), createStudent);

// GET /api/students (protected)
router.get("/", getAllStudents);

// GET /api/students/:id (protected)
router.get("/:id", getSingleStudent);

// PUT /api/students/:id (protected)
router.put("/:id", updateStudent);

// DELETE /api/students/:id (protected)
router.delete("/:id", deleteStudent);

module.exports = router;

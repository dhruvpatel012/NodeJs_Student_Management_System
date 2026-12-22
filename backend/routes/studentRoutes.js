
const express = require("express");

const router = express.Router();

// Import Controller Functions
const {
    createStudent,
    getAllStudents,
    getSingleStudent,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");


// CREATE STUDENT
router.post("/", createStudent);

// GET ALL STUDENTS
router.get("/", getAllStudents);

// GET SINGLE STUDENT
router.get("/:id", getSingleStudent);

// UPDATE STUDENT
router.put("/:id", updateStudent);

// DELETE STUDENT
router.delete("/:id", deleteStudent);


// Export Router
module.exports = router;

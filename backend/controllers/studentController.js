const fs = require("fs");
const path = require("path");
const Student = require("../models/Student");
const mongoose = require("mongoose");

// fields allowed when updating a student
const ALLOWED_UPDATE_FIELDS = [
  "name",
  "email",
  "mobile",
  "course",
  "fees",
  "address",
  "status",
];

// POST /api/students (protected)
const createStudent = async (req, res) => {
  try {
    const { name, email, mobile, course, fees, address } = req.body;

    // forward slashes match /uploads static URL
    const imagePath = req.file ? `uploads/${req.file.filename}` : "";

    const student = await Student.create({
      name,
      email,
      mobile,
      course,
      fees,
      address,
      image: imagePath,
    });

    res.status(201).json({
      success: true,
      message: "Student added successfully",
      data: student,
    });
  } catch (error) {
    // DB insert failed, remove the uploaded image
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) {
          console.error("File cleanup failed:", err.message);
        }
      });
    }

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// GET /api/students (protected)
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      success: true,
      total: students.length,
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET /api/students/:id (protected)
const getSingleStudent = async (req, res) => {
  try {
    const id = req.params.id;

    // return 400 early instead of Mongoose CastError
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Student ID",
      });
    }

    const student = await Student.findById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// PUT /api/students/:id (protected)
const updateStudent = async (req, res) => {
  try {
    const id = req.params.id;

    // return 400 early instead of Mongoose CastError
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Student ID",
      });
    }

    // whitelist fields so clients cannot overwrite protected fields like image
    const updates = {};
    for (const field of ALLOWED_UPDATE_FIELDS) {
      if (req.body && req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    // return updated doc and run schema validators
    const updatedStudent = await Student.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: updatedStudent,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE /api/students/:id (protected)
const deleteStudent = async (req, res) => {
  try {
    const id = req.params.id;

    // return 400 early instead of Mongoose CastError
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Student ID",
      });
    }

    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    // remove stored student image from uploads/ if it exists
    if (deletedStudent.image) {
      const uploadsDir = path.resolve("uploads");
      const imagePath = path.resolve(deletedStudent.image);

      // stay inside uploads/ so crafted paths cannot unlink other files
      if (imagePath.startsWith(uploadsDir + path.sep)) {
        fs.unlink(imagePath, (err) => {
          if (err && err.code !== "ENOENT") {
            console.error("File cleanup failed:", err.message);
          }
        });
      }
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      data: deletedStudent,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getSingleStudent,
  updateStudent,
  deleteStudent,
};

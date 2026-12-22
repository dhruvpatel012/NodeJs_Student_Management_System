const express = require("express");

const router = express.Router();

const upload = require("../config/multer");

const {
  createStudent,
  getAllStudents,
  getSingleStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

// CREATE STUDENT WITH IMAGE
//upload.single("image") =>This means that the API will accept a single image file.Here, "image" is the name of the file field sent from Postman or React.If you use photo as the field name in Postman, you must also use upload.single("photo") here.
router.post("/", upload.single("image"), createStudent);

// GET ALL STUDENTS
router.get("/", getAllStudents);

// GET SINGLE STUDENT
router.get("/:id", getSingleStudent);

// UPDATE STUDENT
router.put("/:id", updateStudent);

// DELETE STUDENT
router.delete("/:id", deleteStudent);

module.exports = router;

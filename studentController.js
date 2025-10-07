const Student = require("../models/Student");

// ➕ Create a new student
exports.createStudent = async (req, res) => {
  try {
    const { name, age, course } = req.body;
    const student = await Student.create({ name, age, course });
    res.status(201).json({ success: true, student });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// 📋 Get all students
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json({ success: true, count: students.length, students });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// 🔍 Get a student by ID
exports.getStudentById = async (req, res) => {
  try {
    const id = req.params.id.trim();
    const student = await Student.findById(id);
    if (!student)
      return res.status(404).json({ success: false, message: "Student not found" });
    res.status(200).json({ success: true, student });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// ✏️ Update a student by ID
exports.updateStudent = async (req, res) => {
  try {
    const id = req.params.id.trim();
    const { name, age, course } = req.body;
    const student = await Student.findByIdAndUpdate(
      id,
      { name, age, course },
      { new: true, runValidators: true }
    );
    if (!student)
      return res.status(404).json({ success: false, message: "Student not found" });
    res.status(200).json({ success: true, student });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// ❌ Delete a student by ID
exports.deleteStudent = async (req, res) => {
  try {
    const id = req.params.id.trim();
    const student = await Student.findByIdAndDelete(id);
    if (!student)
      return res.status(404).json({ success: false, message: "Student not found" });
    res.status(200).json({ success: true, message: "Student deleted successfully" });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

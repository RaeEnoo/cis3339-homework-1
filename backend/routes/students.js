const express = require('express');
const Student = require('../models/Student');
const Enrollment = require('../models/Enrollment');
const sendError = require('./errors');

const router = express.Router();
const DUPLICATE = { studentId: 'A student with that student ID already exists.' };

// GET /api/students            -> all students
// GET /api/students?search=jo  -> name contains "jo" OR student ID is "jo"
router.get('/', async (req, res) => {
  try {
    const search = (req.query.search || '').trim();
    let filter = {};
    if (search) {
      const safe = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // treat input as plain text
      filter = { $or: [{ name: { $regex: safe, $options: 'i' } }, { studentId: search }] };
    }
    const students = await Student.find(filter).sort({ name: 1 });
    res.json(students);
  } catch (error) {
    sendError(res, error);
  }
});

// GET /api/students/:studentId -> one student + the courses they're enrolled in
router.get('/:studentId', async (req, res) => {
  try {
    const student = await Student.findOne({ studentId: req.params.studentId });
    if (!student) return res.status(404).json({ error: 'Student not found.' });

    const enrollments = await Enrollment.find({ student: student._id }).populate('course');
    const courses = enrollments.map((e) => e.course).filter(Boolean);
    res.json({ ...student.toObject(), courses });
  } catch (error) {
    sendError(res, error);
  }
});

// POST /api/students  { name, studentId, phone, zip }
router.post('/', async (req, res) => {
  try {
    const { name, studentId, phone, zip } = req.body;
    const student = await Student.create({ name, studentId, phone, zip });
    res.status(201).json(student);
  } catch (error) {
    sendError(res, error, DUPLICATE);
  }
});

// DELETE /api/students/:studentId -> deletes the student AND their enrollments (Req 6)
router.delete('/:studentId', async (req, res) => {
  try {
    const student = await Student.findOne({ studentId: req.params.studentId });
    if (!student) return res.status(404).json({ error: 'Student not found.' });

    const result = await Enrollment.deleteMany({ student: student._id });
    await student.deleteOne();
    res.json({
      message: `Deleted ${student.name} and ${result.deletedCount} enrollment(s).`,
      enrollmentsDeleted: result.deletedCount,
    });
  } catch (error) {
    sendError(res, error);
  }
});

module.exports = router;

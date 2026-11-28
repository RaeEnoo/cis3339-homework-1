const express = require('express');
const Student = require('../models/Student');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const sendError = require('./errors');

const router = express.Router();
const DUPLICATE = { student: 'That student is already enrolled in that course.' };

const cleanCourseId = (value) => String(value || '').trim().replace(/\s+/g, ' ').toUpperCase();

// GET /api/enrollments                     -> every enrollment
// GET /api/enrollments?courseId=CIS%203339 -> the roster for one course (Req 4)
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.courseId) {
      const course = await Course.findOne({ courseId: cleanCourseId(req.query.courseId) });
      if (!course) return res.status(404).json({ error: 'Course not found.' });
      filter.course = course._id;
    }

    const enrollments = await Enrollment.find(filter).populate('student').populate('course');
    const roster = enrollments
      .filter((e) => e.student && e.course)
      .sort((a, b) => a.student.name.localeCompare(b.student.name));
    res.json(roster);
  } catch (error) {
    sendError(res, error);
  }
});

// POST /api/enrollments  { studentId, courseId }
router.post('/', async (req, res) => {
  try {
    const studentId = String(req.body.studentId || '').trim();
    const courseId = cleanCourseId(req.body.courseId);
    if (!studentId || !courseId) {
      return res.status(400).json({ error: 'Please select a student and a course.' });
    }

    // Req 6: an enrollment may reference only an existing student and an existing course
    const student = await Student.findOne({ studentId });
    if (!student) return res.status(404).json({ error: 'Student not found.' });
    const course = await Course.findOne({ courseId });
    if (!course) return res.status(404).json({ error: 'Course not found.' });

    const exists = await Enrollment.findOne({ student: student._id, course: course._id });
    if (exists) {
      return res.status(409).json({ error: `${student.name} is already enrolled in ${course.courseId}.` });
    }

    const enrollment = await Enrollment.create({ student: student._id, course: course._id });
    res.status(201).json({
      message: `Enrolled ${student.name} in ${course.courseId}.`,
      enrollment: { _id: enrollment._id, student, course },
    });
  } catch (error) {
    sendError(res, error, DUPLICATE);
  }
});

// DELETE /api/enrollments/:id -> remove one student from one course
router.delete('/:id', async (req, res) => {
  try {
    const enrollment = await Enrollment.findByIdAndDelete(req.params.id);
    if (!enrollment) return res.status(404).json({ error: 'Enrollment not found.' });
    res.json({ message: 'Enrollment removed.' });
  } catch (error) {
    sendError(res, error);
  }
});

module.exports = router;

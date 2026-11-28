const express = require('express');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const sendError = require('./errors');

const router = express.Router();
const DUPLICATE = { courseId: 'A course with that course ID already exists.' };

// "cis  3339" -> "CIS 3339" so lookups match how courses are saved
const cleanCourseId = (value) => String(value || '').trim().replace(/\s+/g, ' ').toUpperCase();

// GET /api/courses -> all courses, each with how many students are enrolled
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find().sort({ courseId: 1 }).lean();
    for (const course of courses) {
      course.enrollmentCount = await Enrollment.countDocuments({ course: course._id });
    }
    res.json(courses);
  } catch (error) {
    sendError(res, error);
  }
});

// POST /api/courses  { courseId, courseName }
router.post('/', async (req, res) => {
  try {
    const course = await Course.create({
      courseId: cleanCourseId(req.body.courseId) || undefined,
      courseName: req.body.courseName,
    });
    res.status(201).json({ ...course.toObject(), enrollmentCount: 0 });
  } catch (error) {
    sendError(res, error, DUPLICATE);
  }
});

// DELETE /api/courses/:courseId -> deletes the course AND its enrollments (Req 6)
router.delete('/:courseId', async (req, res) => {
  try {
    const course = await Course.findOne({ courseId: cleanCourseId(req.params.courseId) });
    if (!course) return res.status(404).json({ error: 'Course not found.' });

    const result = await Enrollment.deleteMany({ course: course._id });
    await course.deleteOne();
    res.json({
      message: `Deleted ${course.courseId} and ${result.deletedCount} enrollment(s).`,
      enrollmentsDeleted: result.deletedCount,
    });
  } catch (error) {
    sendError(res, error);
  }
});

module.exports = router;

const mongoose = require('mongoose');

// One enrollment = one student in one course (Req 4 + Req 6)
const enrollmentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId, // points to a Student's _id
      ref: 'Student',
      required: true,
    },
    course: {
      type: mongoose.Schema.Types.ObjectId, // points to a Course's _id
      ref: 'Course',
      required: true,
    },
  },
  { timestamps: true }
);

// The PAIR must be unique: the same student can't join the same course twice
enrollmentSchema.index({ student: 1, course: 1 }, { unique: true });

module.exports = mongoose.model('Enrollment', enrollmentSchema);

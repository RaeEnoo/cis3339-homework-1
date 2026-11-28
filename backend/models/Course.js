const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    courseId: {
      type: String,
      required: [true, 'Course ID is required.'],
      trim: true,
      uppercase: true, // "cis 3339" is saved as "CIS 3339"
      unique: true,    // blocks duplicate course IDs (Req 3)
    },
    courseName: {
      type: String,
      required: [true, 'Course name is required.'],
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Course', courseSchema);

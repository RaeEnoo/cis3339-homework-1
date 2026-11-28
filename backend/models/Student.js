const mongoose = require('mongoose');

// Rules every student record must follow (Req 2 + Req 5)
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required.'],
      trim: true,
    },
    studentId: {
      type: String,
      required: [true, 'Student ID is required.'],
      trim: true,
      unique: true, // MongoDB builds an index that blocks duplicate IDs
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required.'],
      trim: true,
    },
    zip: {
      type: String,
      required: [true, 'ZIP code is required.'],
      trim: true,
      match: [/^\d{5}$/, 'ZIP code must be 5 digits.'],
    },
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

module.exports = mongoose.model('Student', studentSchema);

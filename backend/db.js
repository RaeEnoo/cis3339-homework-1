const mongoose = require('mongoose');
const Student = require('./models/Student');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    // Creates the 3 collections and their unique indexes if they don't exist yet
    await Promise.all([Student.init(), Course.init(), Enrollment.init()]);

    console.log('Connected to MongoDB database:', mongoose.connection.name);
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    console.error('Is MongoDB running? Retrying in 5 seconds...');
    setTimeout(connectDB, 5000);
  }
}

module.exports = connectDB;

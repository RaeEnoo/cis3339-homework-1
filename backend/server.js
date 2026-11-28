const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');
const connectDB = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// If MongoDB is not connected, return a 503 error instead of waiting forever
app.use('/api', (req, res, next) => {
  if (mongoose.connection.readyState === 1) return next();
  res.status(503).json({ error: 'The database is unavailable. Make sure MongoDB is running, then try again.' });
});

app.use('/api/students', require('./routes/students'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/enrollments', require('./routes/enrollments'));

// Any other /api URL
app.use('/api', (req, res) => {
  res.status(404).json({ error: `No API route for ${req.method} ${req.originalUrl}` });
});

// Serve the Vue app that `npm run build` creates in frontend/dist
const DIST_DIR = path.join(__dirname, '..', 'frontend', 'dist');
const INDEX_HTML = path.join(DIST_DIR, 'index.html');
app.use(express.static(DIST_DIR));

// For any other page (like /courses) send index.html and let Vue Router show the right page.
// This is what makes refreshing a page work instead of giving a 404.
app.use((req, res) => {
  if (!fs.existsSync(INDEX_HTML)) {
    return res.status(503).send('The frontend has not been built yet. Run "npm run build", then restart.');
  }
  res.sendFile(INDEX_HTML);
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

connectDB();

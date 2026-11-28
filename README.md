# CIS 3339 Homework 1 - Student Management System

A full-stack app for managing **students**, **courses**, and **enrollments**.

- **Frontend:** Vue 3 (Composition API with `<script setup>`), Vue Router, Pinia, Vite
- **Backend:** Node.js + Express REST API
- **Database:** MongoDB Community Edition (local) through Mongoose

---

## 1. Required software

| Software | Version |
| --- | --- |
| Node.js (includes npm) | 20.19 or newer |
| MongoDB Community Edition | Running locally on port 27017 |
| A modern browser | Chrome, Edge, Firefox, or Safari |

## 2. Environment variables

The real `backend/.env` file is committed and ready to use:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/cis3339_homework1
PORT=3000
```

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | Local MongoDB connection string (no username, password, or cloud service) |
| `PORT` | Port for the Express server (API + built Vue app). Default `3000` |

## 3. Start MongoDB Community Edition

MongoDB must be running before starting the app. **You do not need to create the database.** On startup the
app automatically creates the `cis3339_homework1` database, its `students`, `courses`, and `enrollments`
collections, and all unique indexes.

- **Windows:** MongoDB installs as a service that starts automatically. To start it manually, open
  **Services → MongoDB Server → Start**, or in an Administrator terminal run `net start MongoDB`.
- **macOS (Homebrew):** `brew services start mongodb-community`
- **Linux:** `sudo systemctl start mongod`

## 4. Install, build, and start

Run from the **project root** (the folder containing this README):

```bash
npm install      # installs root, backend/, and frontend/ dependencies
npm run build    # compiles the Vue app into frontend/dist
npm start        # starts Express (API + built Vue app)
```

Open the application at: **http://localhost:3000**

No database setup, seed, migration, or import step is needed. Data persists across server restarts.

---

## Project structure

```
cis3339-homework1/
├── package.json            # root scripts: install / build / start
├── backend/
│   ├── .env                # committed local MongoDB config (no secrets)
│   ├── server.js           # Express: API routes + serves frontend/dist + history fallback
│   ├── db.js               # connects to MongoDB, auto-creates collections/indexes, retries if down
│   ├── models/             # Student, Course, Enrollment (Mongoose schemas)
│   └── routes/             # students.js, courses.js, enrollments.js, errors.js
└── frontend/
    ├── vite.config.js
    └── src/
        ├── main.js / App.vue
        ├── api.js          # fetch helper for calling the Express API
        ├── router/         # Vue Router (HTML5 history)
        ├── stores/         # Pinia: students, courses, enrollments, notifications
        ├── utils/          # form validation
        ├── views/          # Dashboard, Students, Courses, Enrollments, Not Found pages
        └── components/     # forms, lists, roster, header, messages
```

## REST API

| Method | Endpoint | Description | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | `/api/students?search=jo` | All students, or search by name / student ID | 200 | 503 |
| GET | `/api/students/:studentId` | One student + enrolled courses | 200 | 404 |
| POST | `/api/students` | Add `{ name, studentId, phone, zip }` | 201 | 400, 409 |
| DELETE | `/api/students/:studentId` | Delete student **and their enrollments** | 200 | 404 |
| GET | `/api/courses` | All courses with enrollment counts | 200 | 503 |
| POST | `/api/courses` | Add `{ courseId, courseName }` | 201 | 400, 409 |
| DELETE | `/api/courses/:courseId` | Delete course **and its enrollments** | 200 | 404 |
| GET | `/api/enrollments?courseId=CIS%203339` | Roster for a course | 200 | 404 |
| POST | `/api/enrollments` | Enroll `{ studentId, courseId }` | 201 | 400, 404, 409 |
| DELETE | `/api/enrollments/:id` | Remove one enrollment | 200 | 400, 404 |

## Data integrity

- `studentId` and `courseId` have **unique indexes**; duplicates return **409 Conflict**.
- Enrollments store references to a Student and a Course with a **unique (student, course) index**, so
  duplicate enrollments are rejected.
- Enrollments can only be created for an existing student and course (404 otherwise).
- Deleting a student or course also deletes its enrollments.

## Notes

- If MongoDB is not running, the server still starts, logs a clear message, retries every 5 seconds, and API
  calls return **503** until the database is reachable.
- Refreshing any page (e.g. `/courses`) works because Express returns `index.html` for non-API routes.
- When testing duplicates, the browser console shows a `409 (Conflict)` line. That is the API correctly
  rejecting the duplicate, not a bug.
- The original JSON-file storage (`students.json`) and the legacy HTML/JS pages were removed.

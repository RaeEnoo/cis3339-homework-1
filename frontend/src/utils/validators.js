// Form checks that run in the browser before anything is sent to the server.
// The server validates again with the Mongoose schemas.

export function validateStudent(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Name is required.';
  if (!form.studentId.trim()) errors.studentId = 'Student ID is required.';
  if (!form.phone.trim()) errors.phone = 'Phone number is required.';
  else if (!/^[0-9()\-.\s]{7,20}$/.test(form.phone.trim())) errors.phone = 'Enter a valid phone number, e.g. 555-1234.';
  if (!form.zip.trim()) errors.zip = 'ZIP code is required.';
  else if (!/^\d{5}$/.test(form.zip.trim())) errors.zip = 'ZIP code must be 5 digits.';
  return errors;
}

export function validateCourse(form) {
  const errors = {};
  if (!form.courseId.trim()) errors.courseId = 'Course ID is required.';
  if (!form.courseName.trim()) errors.courseName = 'Course name is required.';
  return errors;
}

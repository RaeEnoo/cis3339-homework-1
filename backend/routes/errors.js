// Used by all the route files to send back a clear error message.
// duplicateMessages = the message to show when a unique index blocks a duplicate
function sendError(res, error, duplicateMessages = {}) {
  // Missing or invalid fields -> 400 with one message per field
  if (error.name === 'ValidationError') {
    const details = {};
    for (const field in error.errors) details[field] = error.errors[field].message;
    return res.status(400).json({ error: 'Please fix the highlighted fields.', details });
  }

  // Bad id in the URL -> 400
  if (error.name === 'CastError') {
    return res.status(400).json({ error: `Invalid value for ${error.path}.` });
  }

  // Unique index blocked a duplicate -> 409 Conflict
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern || {})[0];
    const message = duplicateMessages[field] || 'That record already exists.';
    return res.status(409).json({ error: message, details: { [field]: message } });
  }

  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
}

module.exports = sendError;

// Helper for calling the Express API.
// If the request fails, it throws an error with the message from the server.
async function request(url, options = {}) {
  let response;
  try {
    response = await fetch('/api' + url, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('Cannot reach the server. Make sure it is running.');
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.error || 'Something went wrong.');
    error.details = data?.details || {}; // field errors, e.g. { studentId: 'already in use' }
    throw error;
  }
  return data;
}

export const api = {
  get: (url) => request(url),
  post: (url, body) => request(url, { method: 'POST', body: JSON.stringify(body) }),
  delete: (url) => request(url, { method: 'DELETE' }),
};

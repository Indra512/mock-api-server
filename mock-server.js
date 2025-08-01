const express = require('express');
const app = express();
const port = 8080;

// Track retry count for each unique request
const callCounts = {};

// Helper: generate a unique key for each request
function getKey(req) {
  const url = req.originalUrl;
  return url;
}

// Helper: log the request
function logRequest(req, key) {
  callCounts[key] = (callCounts[key] || 0) + 1;
  console.log(`🔁 [${callCounts[key]}] ${req.method} ${key}`);
}

// Helper: determine if we should simulate an error
function simulateError(key) {
  return callCounts[key] < 3; // first 2 calls = error, 3rd = success
}

// Helper: alternate between 500 and 429
function getErrorType(key) {
  const count = callCounts[key];
  return count % 2 === 0 ? 429 : 500; // even = 429, odd = 500
}

// ----------------------
// Mocked Endpoints
// ----------------------

// 1. Projects
app.get('/calm-projects/v1/projects', (req, res) => {
  const key = getKey(req);
  logRequest(req, key);

  if (simulateError(key)) {
    const err = getErrorType(key);
    return res.status(err).send(`Simulated error: ${err}`);
  }

  res.status(200).json({ status: 'ok', endpoint: 'projects' });
});

// 2. Requirements
app.get('/calm-tasks/v1/tasks', (req, res) => {
  const key = getKey(req);
  logRequest(req, key);

  // ✅ Return success on 2nd attempt
  if (callCounts[key] < 2) {
    const err = getErrorType(key); // 500 or 429
    return res.status(err).send(`Simulated error: ${err}`);
  }

  res.status(200).json({ status: 'ok', endpoint: 'requirements', query: req.query });
});

// 3. Features
app.get('/calm-features/v1/Features/:featureUuid', (req, res) => {
  const key = getKey(req);
  logRequest(req, key);

  if (simulateError(key)) {
    const err = getErrorType(key);
    return res.status(err).send(`Simulated error: ${err}`);
  }

  res.status(200).json({ status: 'ok', endpoint: 'features', uuid: req.params.featureUuid });
});

// 4. Solution Process Assignments (Always 200)
app.get('/calm-tasks/v1/tasks/solutionProcessAssignments', (req, res) => {
  const key = getKey(req);
  logRequest(req, key);

  res.status(200).json({ status: 'ok', endpoint: 'solutionProcessAssignments' });
});

// ----------------------
// Start Server
// ----------------------
app.listen(port, () => {
  console.log(`🚀 Mock server running on http://localhost:${port}`);
});

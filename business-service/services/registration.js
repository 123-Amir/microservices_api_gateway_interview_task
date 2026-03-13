const axios = require('axios');

const GATEWAY_URL = process.env.GATEWAY_URL || 'http://localhost:3000';
const SELF_URL = process.env.SELF_URL || 'http://localhost:3001';

const routeManifest = [
  { method: 'POST', path: '/login', isPublic: true },
  { method: 'POST', path: '/tasks', isPublic: false },
  { method: 'GET', path: '/tasks', isPublic: false },
  { method: 'GET', path: '/tasks/:id', isPublic: false },
  { method: 'PUT', path: '/tasks/:id', isPublic: false },
  { method: 'DELETE', path: '/tasks/:id', isPublic: false },
];

async function registerWithGateway(retries = 5, delay = 2000) {
  const payload = routeManifest.map((r) => ({ ...r, targetUrl: SELF_URL }));

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const { data } = await axios.post(`${GATEWAY_URL}/register`, payload);
      console.log(`Route registration successful: ${data.message}`);
      return;
    } catch (err) {
      console.warn(`Registration attempt ${attempt} failed. Retrying in ${delay}ms...`);
      if (attempt < retries) await new Promise((r) => setTimeout(r, delay));
    }
  }

  console.error('Failed to register routes with gateway after all retries.');
  process.exit(1);
}

module.exports = { registerWithGateway };

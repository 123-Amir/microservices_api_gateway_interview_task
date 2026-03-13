const express = require('express');
const registerRoutes = require('./routes/register');
const { authMiddleware } = require('./middleware/auth');
const { proxyMiddleware } = require('./middleware/proxy');
const { findRoute } = require('./state/registry');

const app = express();

app.use('/register', express.json(), registerRoutes);

app.use((req, res, next) => {
  const route = findRoute(req.method, req.path);
  if (!route) return res.status(404).json({ error: 'Route not registered' });
  req.registeredRoute = route;
  next();
});

app.use(authMiddleware);
app.use(proxyMiddleware);

app.listen(3000, () => console.log('Gateway running on :3000'));

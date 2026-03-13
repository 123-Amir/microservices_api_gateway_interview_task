const express = require('express');
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const { registerWithGateway } = require('./services/registration');

const app = express();
app.use(express.json());

app.use(authRoutes);
app.use('/tasks', taskRoutes);

app.listen(3001, async () => {
  console.log('Business service running on :3001');
  await registerWithGateway();
});

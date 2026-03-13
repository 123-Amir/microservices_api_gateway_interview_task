const { Router } = require('express');
const { register } = require('../state/registry');

const router = Router();

router.post('/', (req, res) => {
  const configs = req.body;
  if (!Array.isArray(configs)) {
    return res.status(400).json({ error: 'Expected an array of route configs' });
  }
  register(configs);
  res.json({ message: `Registered ${configs.length} routes` });
});

module.exports = router;

const db = require('../db');

function createTask(req, res) {
  const { title, description = '' } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });

  db.run(
    'INSERT INTO tasks (title, description) VALUES (?, ?)',
    [title, description],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID, title, description, completed: false });
    }
  );
}

function getAllTasks(_req, res) {
  db.all('SELECT * FROM tasks', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
}

function getTask(req, res) {
  db.get('SELECT * FROM tasks WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Task not found' });
    res.json(row);
  });
}

function updateTask(req, res) {
  const { title, description, completed } = req.body;
  const completedVal = completed !== undefined ? (completed ? 1 : 0) : null;

  db.run(
    `UPDATE tasks SET
      title = COALESCE(?, title),
      description = COALESCE(?, description),
      completed = COALESCE(?, completed)
    WHERE id = ?`,
    [title ?? null, description ?? null, completedVal, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0) return res.status(404).json({ error: 'Task not found' });
      res.json({ message: 'Task updated' });
    }
  );
}

function deleteTask(req, res) {
  db.run('DELETE FROM tasks WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted' });
  });
}

module.exports = { createTask, getAllTasks, getTask, updateTask, deleteTask };

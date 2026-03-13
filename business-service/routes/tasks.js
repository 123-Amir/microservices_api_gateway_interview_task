const { Router } = require('express');
const { createTask, getAllTasks, getTask, updateTask, deleteTask } = require('../controllers/tasks');

const router = Router();

router.post('/', createTask);
router.get('/', getAllTasks);
router.get('/:id', getTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

module.exports = router;

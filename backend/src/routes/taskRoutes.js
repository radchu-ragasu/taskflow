const express = require('express');
const router = express.Router();
const { getTasks } = require('../controllers/taskController');
const { createTask } = require('../controllers/taskController');

router.get('/', getTasks);
router.post('/', createTask);

module.exports = router;
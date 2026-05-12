const express = require('express');
const router = express.Router();
const controller = require('../controllers/taskController.js');
const { authorize, canDelete } = require('../middleware/auth.js');

router.get('/tasks', authorize, (req, res) => {
    controller.getAllTasks(req, res);
});

router.get('/tasks/:id', authorize, (req, res) => {
    controller.getTask(req, res);
});

router.post('/tasks/', authorize, (req, res) => {
    controller.createTask(req, res);
});

router.put('/tasks/:id', authorize, (req, res) => {
    controller.updateTask(req, res);
});

router.delete('/tasks/:id', authorize, canDelete, (req, res) => {
    controller.deleteTask(req, res);
});

module.exports = router;

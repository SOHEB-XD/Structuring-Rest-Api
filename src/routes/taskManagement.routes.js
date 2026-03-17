const express = require('express');

const router = express.Router();

let tasks = [];
let taskId = 1;

router.get('/tasks', (req, res) => {
    res.json(tasks);
});

router.get('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
});

router.post('/tasks', (req, res) => {
    const { title, description, status } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });
    
    const newTask = {
        id: taskId++,
        title,
        description,
        status: status || 'pending',
        createdAt: new Date()
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

router.put('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).json({ error: 'Task not found' });
    
    const { title, description, status } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });
    
    task.title = title;
    task.description = description;
    task.status = status;
    task.updatedAt = new Date();
    
    res.json(task);
});

router.patch('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).json({ error: 'Task not found' });
    
    const { title, description, status } = req.body;
    if (title) task.title = title;
    if (description) task.description = description;
    if (status) task.status = status;
    task.updatedAt = new Date();
    
    res.json(task);
});

router.delete('/tasks/:id', (req, res) => {
    const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Task not found' });
    
    const deletedTask = tasks.splice(index, 1);
    res.json(deletedTask[0]);
});

module.exports = router;
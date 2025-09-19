// index.js
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json()); // parse JSON bodies

// Simple in-memory "data file" replacement
let tasks = [
  { id: 1, title: 'Sample task', completed: false }
];

// Root health route
app.get('/', (req, res) => {
  res.send('Hello from Kalvium API!');
});

// Get all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// Get single task
app.get('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

// Create a task
app.post('/api/tasks', (req, res) => {
  const { title, completed = false } = req.body;
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'title (string) is required' });
  }
  const id = tasks.length ? tasks[tasks.length - 1].id + 1 : 1;
  const newTask = { id, title, completed: Boolean(completed) };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Update a task
app.put('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found' });
  const { title, completed } = req.body;
  if (title !== undefined) tasks[idx].title = title;
  if (completed !== undefined) tasks[idx].completed = Boolean(completed);
  res.json(tasks[idx]);
});

// Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found' });
  const removed = tasks.splice(idx, 1)[0];
  res.json(removed);
});

// IMPORTANT: use process.env.PORT (uppercase) provided by host, fallback to 3000 for local
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

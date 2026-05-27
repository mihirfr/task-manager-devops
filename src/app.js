const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());

let tasks = [
  {
    id: 1,
    title: 'Create Jenkins pipeline',
    completed: false
  },
  {
    id: 2,
    title: 'Run automated tests',
    completed: false
  }
];

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Task Manager API is running'
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'UP',
    service: 'Task Manager API',
    timestamp: new Date().toISOString()
  });
});

app.get('/tasks', (req, res) => {
  res.status(200).json(tasks);
});

app.get('/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id);
  const task = tasks.find(item => item.id === taskId);

  if (!task) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  return res.status(200).json(task);
});

app.post('/tasks', (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({
      message: 'Task title is required'
    });
  }

  const newTask = {
    id: tasks.length + 1,
    title: title.trim(),
    completed: false
  };

  tasks.push(newTask);

  return res.status(201).json(newTask);
});

app.put('/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id);
  const task = tasks.find(item => item.id === taskId);

  if (!task) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  const { title, completed } = req.body;

  if (title !== undefined) {
    task.title = title.trim();
  }

  if (completed !== undefined) {
    task.completed = completed;
  }

  return res.status(200).json(task);
});

app.delete('/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id);
  const taskExists = tasks.some(item => item.id === taskId);

  if (!taskExists) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  tasks = tasks.filter(item => item.id !== taskId);

  return res.status(200).json({
    message: 'Task deleted successfully'
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Task Manager API running on port ${PORT}`);
  });
}

module.exports = app;
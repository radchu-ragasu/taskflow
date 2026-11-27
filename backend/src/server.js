const express = require('express');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is working!' });
});

app.use('/api/tasks', taskRoutes);

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
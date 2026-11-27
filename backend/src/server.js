require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is working!' });
});

app.use('/api/tasks', taskRoutes);

// MongoDB கனெக்ட் பண்ணிட்டு, அப்புறம் சர்வரை ஸ்டார்ட் பண்றோம்
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully!');
    app.listen(5000, () => {
      console.log('Server running on port 5000');
    });
  })
  .catch((err) => {
    console.error('MongoDB Connection Failed:', err.message);
  });
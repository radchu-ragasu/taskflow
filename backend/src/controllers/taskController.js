const tasks = [
  { id: 1, title: 'Setup Express Server', status: 'Completed' },
  { id: 2, title: 'Build Task Routes & Controllers', status: 'In Progress' }
];

const getTasks = (req, res) => {
  res.json(tasks);
};

const createTask = (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    status: 'Pending'
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
};

module.exports = { getTasks, createTask };
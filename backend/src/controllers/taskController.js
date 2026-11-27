const tasks = [
  { id: 1, title: 'Setup Express Server', status: 'Completed' },
  { id: 2, title: 'Build Task Routes & Controllers', status: 'In Progress' }
];

const getTasks = (req, res) => {
  res.json(tasks);
};

module.exports = { getTasks };
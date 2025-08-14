const Task = require('../models/Task');
const Agent = require('../models/Agent');
const XLSX = require('xlsx');
const fs = require('fs');

exports.uploadCSV = async (req, res) => {
  const workbook = XLSX.readFile(req.file.path);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const data = XLSX.utils.sheet_to_json(sheet);

  fs.unlinkSync(req.file.path);

  const agents = await Agent.find();
  if (agents.length === 0) return res.status(400).json({ message: 'No agents available' });

  const tasks = data.map((entry, index) => ({
    firstName: entry.FirstName,
    phone: entry.Phone,
    notes: entry.Notes,
    assignedTo: agents[index % agents.length]._id
  }));

  await Task.insertMany(tasks);
  res.json({ message: 'Tasks uploaded and distributed' });
};

exports.getAgentTasks = async (req, res) => {
  const tasks = await Task.find().populate('assignedTo', 'name email');
  res.json(tasks);
};

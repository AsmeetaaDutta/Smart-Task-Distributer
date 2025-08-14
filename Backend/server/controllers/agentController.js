const Agent = require('../models/Agent');

// ✅ POST /add
const addAgent = async (req, res) => {
  const { name, email, mobile, password } = req.body;

  try {
    const existing = await Agent.findOne({ email });
    if (existing) return res.status(409).json({ message: 'Agent already exists' });

    const agent = new Agent({ name, email, mobile, password });
    await agent.save();
    res.status(201).json({ message: 'Agent created', agent });
  } catch (err) {
    res.status(400).json({ error: 'Failed to add agent' });
  }
};

// ✅ GET /agents
const getAgents = async (req, res) => {
  try {
    const agents = await Agent.find();
    res.json(agents);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch agents' });
  }
};

module.exports = { addAgent, getAgents };

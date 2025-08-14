/*const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { addAgent, getAgents } = require('../controllers/agentController'); // ✅ Import both controllers

// 🔒 Protected routes
router.post('/add', auth, addAgent);      // POST /api/agents/add
router.get('/agents', auth, getAgents);   // GET  /api/agents/agents

module.exports = router;*/



// routes/agentRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { addAgent, getAgents } = require('../controllers/agentController');

// POST /api/agents
router.post('/', auth, addAgent);

// GET /api/agents
router.get('/', auth, getAgents);

module.exports = router;






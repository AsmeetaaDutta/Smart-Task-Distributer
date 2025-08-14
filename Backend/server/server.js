/*
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// MongoDB connection + optional admin creation 
const User = require('./models/User');

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log(" MongoDB connected");

  // Insert admin if not exists in the database 
  const existingAdmin = await User.findOne({ email: "admin@admin.com" });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash("admin", 10);
    await User.create({
      email: "admin@admin.com",
      password: hashedPassword,
    });
    console.log("Default admin user created");
  } else {
    console.log("Admin user already exists");
  }

  app.listen(process.env.PORT, () => {
    console.log(`🚀 Server running on port ${process.env.PORT}`);
  });
})
.catch(err => console.error("MongoDB Error:", err));
*/


// server.js
require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./index'); // ⬅️ Import the Express app
const bcrypt = require('bcryptjs');
const User = require('./models/User');

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(async () => {
  console.log(" MongoDB connected");

  // Create default admin user if not exists
  const existingAdmin = await User.findOne({ email: "admin@admin.com" });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash("admin", 10);
    await User.create({ email: "admin@admin.com", password: hashedPassword });
    console.log(" Default admin created");
  } else {
    console.log(" Admin user already exists");
  }

  // Start the server
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(` Server running on port ${PORT}`);
  });
})
.catch(err => {
  console.error(" MongoDB connection error:", err);
});

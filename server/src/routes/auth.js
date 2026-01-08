const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');

const signToken = (user) => {
  const secret = process.env.JWT_SECRET || 'changeme';
  return jwt.sign({ id: user._id, email: user.email, role: user.role }, secret, { expiresIn: '7d' });
};

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const hashed = password ? await bcrypt.hash(password, 10) : undefined;
    const user = new User({ name, email, password: hashed, role });
    await user.save();
    const token = signToken(user);
    res.json({ success: true, user, token });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    // If stored password exists, compare; otherwise allow 'password' for demo accounts
    if (user.password) {
      const ok = await bcrypt.compare(password, user.password);
      if (!ok) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    } else if (password !== 'password') {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const token = signToken(user);
    res.json({ success: true, user, token });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get current user
router.get('/me', auth, async (req, res) => {
  try {
    const u = req.user;
    if (!u) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, user: u });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

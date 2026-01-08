const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');
const auth = require('../middleware/auth');

// Get all tickets
router.get('/', async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, tickets });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Create ticket (authenticated)
router.post('/', auth, async (req, res) => {
  try {
    const data = req.body;
    if (!data.id) data.id = `TKT-${Date.now()}`;
    // attach client info when missing
    if (!data.clientId && req.user) {
      data.clientId = String(req.user._id);
      data.clientName = req.user.name;
    }
    const ticket = new Ticket(data);
    await ticket.save();
    res.json({ success: true, ticket });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Update ticket (authenticated)
router.put('/:id', auth, async (req, res) => {
  try {
    const id = req.params.id;
    const updates = req.body;
    updates.updatedAt = new Date();
    const ticket = await Ticket.findOneAndUpdate({ id }, updates, { new: true, upsert: false }).lean();
    if (!ticket) return res.status(404).json({ success: false, message: 'Ticket not found' });
    res.json({ success: true, ticket });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Add thread (authenticated)
router.post('/:id/threads', auth, async (req, res) => {
  try {
    const id = req.params.id;
    const thread = req.body;
    thread.createdAt = new Date();
    const ticket = await Ticket.findOne({ id });
    if (!ticket) return res.status(404).json({ success: false, message: 'Ticket not found' });
    ticket.threads.push(thread);
    ticket.updatedAt = new Date();
    await ticket.save();
    res.json({ success: true, ticket });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;

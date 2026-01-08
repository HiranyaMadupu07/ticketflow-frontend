const mongoose = require('mongoose');

const ThreadSchema = new mongoose.Schema({
  ticketId: String,
  userId: String,
  userName: String,
  userRole: String,
  message: String,
  createdAt: { type: Date, default: Date.now }
});

const TicketSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: String,
  description: String,
  category: String,
  priority: String,
  status: String,
  clientId: String,
  clientName: String,
  assignedTo: String,
  assignedToName: String,
  eta: Date,
  attachments: [String],
  threads: [ThreadSchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  resolvedAt: Date
});

module.exports = mongoose.model('Ticket', TicketSchema);

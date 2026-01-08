require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const ticketsRouter = require('./routes/tickets');
const authRouter = require('./routes/auth');

const app = express();
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
app.use(cors({ origin: FRONTEND_URL, credentials: true }));
app.use(express.json());

app.use('/api/tickets', ticketsRouter);
app.use('/api/auth', authRouter);

const PORT = process.env.PORT || 4000;

mongoose.connect(process.env.MONGO_URI || '', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    console.log('Starting server without DB (endpoints will fail)');
    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  });

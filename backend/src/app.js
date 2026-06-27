const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json({ limit: '50mb' }));

// Routes
app.use('/api/meetings', require('./routes/meetings.routes'));
app.use('/api/transcription', require('./routes/transcription.routes'));
app.use('/api/query', require('./routes/query.routes'));

// Connect to MongoDB
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB error:', err));
} else {
  console.log('MONGODB_URI not set, skipping MongoDB connection');
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

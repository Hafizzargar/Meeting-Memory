const mongoose = require('mongoose');

const MeetingSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  title: { type: String, default: 'Untitled Meeting' },
  platform: { type: String, enum: ['google_meet', 'zoom', 'teams', 'other'] },
  startedAt: { type: Date, default: Date.now },
  endedAt: Date,
  duration: Number,           // seconds
  participants: [String],
  audioFileUrl: String,       // Supabase storage URL
  rawTranscript: String,      // full raw text
  summary: String,            // AI-generated 3-line summary
  decisions: [String],        // extracted decisions
  actionItems: [{
    text: String,
    assignee: String,
    dueDate: Date,
    completed: { type: Boolean, default: false }
  }],
  topics: [String],
  status: {
    type: String,
    enum: ['recording', 'processing', 'ready', 'error'],
    default: 'recording'
  }
}, { timestamps: true });

module.exports = mongoose.model('Meeting', MeetingSchema);

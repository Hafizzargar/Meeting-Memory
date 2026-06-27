const Meeting = require('../models/Meeting');

async function createMeeting(req, res) {
  try {
    const meeting = new Meeting({
      userId: req.user ? req.user.id : 'unknown',
      title: req.body.title,
      platform: req.body.platform
    });
    await meeting.save();
    res.status(201).json({ meeting });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function getMeetings(req, res) {
  try {
    const meetings = await Meeting.find({ userId: req.user ? req.user.id : 'unknown' }).sort({ startedAt: -1 });
    res.json(meetings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function getMeeting(req, res) {
  try {
    const meeting = await Meeting.findOne({ _id: req.params.id, userId: req.user ? req.user.id : 'unknown' });
    if (!meeting) return res.status(404).json({ error: 'Not found' });
    res.json(meeting);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function updateActionItem(req, res) {
  try {
    const { id, index } = req.params;
    const { completed } = req.body;
    
    const meeting = await Meeting.findOne({ _id: id, userId: req.user ? req.user.id : 'unknown' });
    if (!meeting || !meeting.actionItems[index]) return res.status(404).json({ error: 'Not found' });

    meeting.actionItems[index].completed = completed;
    await meeting.save();

    res.json(meeting.actionItems[index]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = { createMeeting, getMeetings, getMeeting, updateActionItem };

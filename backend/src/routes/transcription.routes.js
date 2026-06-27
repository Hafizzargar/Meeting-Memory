const express = require('express');
const router = express.Router();
const transcriptionController = require('../controllers/transcription.controller');
const authMiddleware = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');

router.use(authMiddleware);

router.post('/:meetingId/process', upload.single('audio'), transcriptionController.processAudio);

module.exports = router;

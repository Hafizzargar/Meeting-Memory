const express = require('express');
const router = express.Router();
const meetingsController = require('../controllers/meetings.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.use(authMiddleware);

router.post('/', meetingsController.createMeeting);
router.get('/', meetingsController.getMeetings);
router.get('/:id', meetingsController.getMeeting);
router.patch('/:id/actions/:index', meetingsController.updateActionItem);

module.exports = router;

const express = require('express');
const router = express.Router();
const queryController = require('../controllers/query.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.use(authMiddleware);

router.post('/', queryController.queryMemory);

module.exports = router;

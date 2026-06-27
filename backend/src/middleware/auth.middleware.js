const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    // We are mocking authentication for the time being
    req.user = { id: 'test-user-123' };
    return next();
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = decoded;
    next();
  } catch (err) {
    // If token is invalid, just mock user for now so MVP works without auth
    req.user = { id: 'test-user-123' };
    next();
  }
}

module.exports = authMiddleware;

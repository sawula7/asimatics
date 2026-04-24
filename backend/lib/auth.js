const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'changeme_secret_key';

function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

function requireAuth(handler) {
  return async (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    try {
      const token = authHeader.slice(7);
      req.user = verifyToken(token);
      return handler(req, res);
    } catch {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }
  };
}

function requireAdmin(handler) {
  return requireAuth(async (req, res) => {
    if (req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Forbidden' });
    }
    return handler(req, res);
  });
}

module.exports = { signToken, verifyToken, requireAuth, requireAdmin };

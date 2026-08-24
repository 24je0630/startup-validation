const jwt = require('jsonwebtoken');
const prisma = require('../utils/prisma');

const requireAuth = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;
    
    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        role: true,
        virtualCreditBalance: true,
      }
    });

    if (!user) {
      return res.status(401).json({ error: 'Invalid or expired authentication' });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Authentication expired' });
    }
    return res.status(401).json({ error: 'Invalid or expired authentication' });
  }
};

const requireRole = (role) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    if (req.user.role !== role && req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Unauthorized access' });
    }

    next();
  };
};

module.exports = {
  requireAuth,
  requireRole
};

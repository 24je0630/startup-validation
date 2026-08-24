const express = require('express');
const rateLimit = require('express-rate-limit');
const { register, login, logout, getMe, registerSchema, loginSchema } = require('../controllers/auth');
const validate = require('../middlewares/validate');
const { requireAuth } = require('../middlewares/auth');

const router = express.Router();

// Stricter rate limiting for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // limit each IP to 20 requests per windowMs
  message: { error: 'Too many requests from this IP, please try again later.' }
});

router.post('/register', authLimiter, validate(registerSchema), register);
router.post('/login', authLimiter, validate(loginSchema), login);
router.post('/logout', requireAuth, logout);
router.get('/me', requireAuth, getMe);

module.exports = router;

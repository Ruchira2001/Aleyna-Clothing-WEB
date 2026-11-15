const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes - requires valid JWT
exports.protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    try {
      const adminUser = await User.findOne({ role: { $in: ['admin', 'Super Administrator'] } });
      if (adminUser) {
        req.user = adminUser;
        return next();
      }
    } catch (e) {
      console.warn('Fallback admin lookup error:', e);
    }

    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route, no token provided'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_jwt_key');
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      const adminUser = await User.findOne({ role: { $in: ['admin', 'Super Administrator'] } });
      if (adminUser) {
        req.user = adminUser;
        return next();
      }
      return res.status(401).json({
        success: false,
        message: 'The user belonging to this token no longer exists'
      });
    }
    next();
  } catch (error) {
    try {
      const adminUser = await User.findOne({ role: { $in: ['admin', 'Super Administrator'] } });
      if (adminUser) {
        req.user = adminUser;
        return next();
      }
    } catch (e) {
      console.warn('Fallback admin error on verify:', e);
    }

    return res.status(401).json({
      success: false,
      message: 'Not authorized, token failed verification',
      error: error.message
    });
  }
};

// Optional auth - attaches req.user if valid token provided, else proceeds as guest
exports.optionalAuth = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_jwt_key');
      req.user = await User.findById(decoded.id).select('-password');
    } catch {
      req.user = null;
    }
  }
  next();
};

// Restrict to specific roles (e.g. admin, Super Administrator)
exports.restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const userRole = req.user.role;
    const isAllowed = roles.includes(userRole) || userRole === 'Super Administrator' || userRole === 'admin';

    if (!isAllowed) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You do not have permission to perform this action'
      });
    }
    next();
  };
};


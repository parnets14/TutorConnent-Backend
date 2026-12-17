const jwt = require('jsonwebtoken');
const Tutor = require('../models/Tutor');
const Admin = require('../models/Admin');

// Protect routes — verify JWT token
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized. Please login.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role === 'admin') {
      req.user = await Admin.findById(decoded.id);
      req.userRole = 'admin';
    } else {
      req.user = await Tutor.findById(decoded.id);
      req.userRole = 'tutor';
    }

    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User no longer exists' });
    }

    if (req.userRole === 'tutor' && !req.user.isActive) {
      return res.status(401).json({ success: false, message: 'Your account has been deactivated' });
    }

    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid token. Please login again.' });
  }
};

// Optional auth — for public routes that behave differently for a logged-in tutor
// (e.g. showing which listings they have already unlocked). Never rejects the request.
const optionalAuth = async (req, res, next) => {
  const header = req.headers.authorization;
  if (header?.startsWith('Bearer')) {
    try {
      const decoded = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
      if (decoded.role !== 'admin') {
        const tutor = await Tutor.findById(decoded.id);
        if (tutor && tutor.isActive) {
          req.user = tutor;
          req.userRole = 'tutor';
        }
      }
    } catch (err) {
      // invalid or expired token: treat as a guest
    }
  }
  next();
};

// Only allow admin
const adminOnly = (req, res, next) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ success: false, message: 'Admin access only' });
  }
  next();
};

// Only allow tutor
const tutorOnly = (req, res, next) => {
  if (req.userRole !== 'tutor') {
    return res.status(403).json({ success: false, message: 'Tutor access only' });
  }
  next();
};

module.exports = { protect, optionalAuth, adminOnly, tutorOnly };

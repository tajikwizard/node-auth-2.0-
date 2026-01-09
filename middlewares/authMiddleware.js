const jwt = require('jsonwebtoken');

const Authprotect = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      status: 'failed',
      message: 'Not authenticated',
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      status: 'failed',
      message: 'Invalid token',
    });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      status: 'failed',
      message: 'Admin access only',
    });
  }
  next();
};
module.exports = {
  Authprotect,
  adminOnly,
};

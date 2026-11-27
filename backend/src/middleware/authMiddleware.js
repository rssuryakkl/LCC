const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { hasPermission, normalizePermissions } = require('../utils/permissions');

const resolveAuthenticatedUser = async (req, includePassword = false) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!token) {
    return {
      ok: false,
      statusCode: 401,
      message: 'Session expired. Please log in again.'
    };
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
  } catch {
    return {
      ok: false,
      statusCode: 401,
      message: 'Invalid or expired session. Please log in again.'
    };
  }

  const query = User.findById(decoded.userId);
  if (includePassword) {
    query.select('+password');
  }
  const user = await query;

  if (!user) {
    return {
      ok: false,
      statusCode: 404,
      message: 'User account not found'
    };
  }

  if (user.isActive === false) {
    return {
      ok: false,
      statusCode: 403,
      message: 'Your account access has been disabled by an Administrator.'
    };
  }

  return { ok: true, user };
};

const requireAuth = async (req, res, next) => {
  try {
    const auth = await resolveAuthenticatedUser(req, false);
    if (!auth.ok) {
      return res.status(auth.statusCode).json({
        success: false,
        message: auth.message
      });
    }
    req.user = auth.user;
    req.effectivePermissions = normalizePermissions(auth.user.permissions, auth.user.role);
    return next();
  } catch (error) {
    console.error('Auth Middleware Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Authentication verification failed'
    });
  }
};

const requireAdmin = (req, res, next) => {
  if (!req.user || String(req.user.role || '').toLowerCase() !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied: Administrator permission required.'
    });
  }
  return next();
};

const requireManagerOrAdmin = (req, res, next) => {
  const role = String(req.user?.role || '').toLowerCase();
  if (!req.user || (role !== 'admin' && role !== 'manager')) {
    return res.status(403).json({
      success: false,
      message: 'Access denied: Users can only view distribution status and upload proof photos.'
    });
  }
  return next();
};

const requirePermission = (moduleKey, action = 'view') => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required'
    });
  }
  if (!hasPermission(req.user, moduleKey, action)) {
    return res.status(403).json({
      success: false,
      message: `Access denied: you do not have permission to ${action} ${moduleKey}.`
    });
  }
  return next();
};

const requireAnyPermission = (checks = []) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required'
    });
  }
  const allowed = checks.some(([mod, act = 'view']) => hasPermission(req.user, mod, act));
  if (!allowed) {
    return res.status(403).json({
      success: false,
      message: 'Access denied: insufficient permissions.'
    });
  }
  return next();
};

module.exports = {
  resolveAuthenticatedUser,
  requireAuth,
  requireAdmin,
  requireManagerOrAdmin,
  requirePermission,
  requireAnyPermission
};

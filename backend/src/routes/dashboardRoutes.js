const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/dashboardController');
const { requireAuth, requirePermission } = require('../middleware/authMiddleware');

// GET /api/dashboard/stats
router.get('/stats', requireAuth, requirePermission('dashboard', 'view'), getDashboardStats);
router.get('/', requireAuth, requirePermission('dashboard', 'view'), getDashboardStats);

module.exports = router;

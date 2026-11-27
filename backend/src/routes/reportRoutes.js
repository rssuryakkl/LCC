const express = require('express');
const router = express.Router();
const {
  getAllReports,
  createReport,
  deleteReport,
  clearAllReports
} = require('../controllers/reportController');
const { requireAuth, requirePermission } = require('../middleware/authMiddleware');

// Routes for Reports (Managers are restricted to View Only by permissions utility & middleware)
router.get('/', requireAuth, requirePermission('reports', 'view'), getAllReports);
router.post('/', requireAuth, requirePermission('reports', 'create'), createReport);
router.delete('/:id', requireAuth, requirePermission('reports', 'delete'), deleteReport);
router.delete('/', requireAuth, requirePermission('reports', 'delete'), clearAllReports);

module.exports = router;

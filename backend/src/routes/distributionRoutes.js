const express = require('express');
const router = express.Router();

const {
  getAllDistributions,
  createDistribution,
  updateDistributionStatus,
  deleteDistribution,
  uploadDistributionProof,
  removeDistributionProof,
  verifyDistributionProof
} = require('../controllers/distributionController');
const {
  requireAuth,
  requireAdmin,
  requirePermission,
  requireAnyPermission
} = require('../middleware/authMiddleware');

router.get('/', requireAuth, requirePermission('distribution', 'view'), getAllDistributions);
router.post('/', requireAuth, requirePermission('distribution', 'create'), createDistribution);
router.patch('/:id', requireAuth, requirePermission('distribution', 'edit'), updateDistributionStatus);
router.patch('/:id/verify-proof', requireAuth, requirePermission('distribution', 'edit'), verifyDistributionProof);
router.post('/:id/proof', requireAuth, requireAnyPermission([['distribution', 'view'], ['distribution', 'edit']]), uploadDistributionProof);
router.delete('/:id/proof/:proofId', requireAuth, requirePermission('distribution', 'edit'), removeDistributionProof);
router.delete('/:id', requireAuth, requireAdmin, requirePermission('distribution', 'delete'), deleteDistribution);

module.exports = router;

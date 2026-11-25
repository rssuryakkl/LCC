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

router.get('/', getAllDistributions);
router.post('/', createDistribution);
router.patch('/:id', updateDistributionStatus);
router.patch('/:id/verify-proof', verifyDistributionProof);
router.post('/:id/proof', uploadDistributionProof);
router.delete('/:id/proof/:proofId', removeDistributionProof);
router.delete('/:id', deleteDistribution);

module.exports = router;

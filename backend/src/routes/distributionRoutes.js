const express = require('express');
const router = express.Router();

const {
  getAllDistributions,
  createDistribution,
  updateDistributionStatus,
  deleteDistribution
} = require('../controllers/distributionController');

router.get('/', getAllDistributions);
router.post('/', createDistribution);
router.patch('/:id', updateDistributionStatus);
router.delete('/:id', deleteDistribution);

module.exports = router;

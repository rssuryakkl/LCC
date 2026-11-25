const Distribution = require('../models/Distribution');
const LccTransfer = require('../models/LccTransfer');
const { recordReportEntry } = require('./reportController');
const mongoose = require('mongoose');

const VALID_STATUSES = ['Assigned', 'In Transit', 'Delivered', 'Cancelled'];

const generateDistributionId = async () => {
  const latest = await Distribution.find({}, { distributionId: 1 }).lean();
  let maxNum = 0;
  for (const doc of latest) {
    const match = String(doc.distributionId || '').match(/(\d+)$/);
    if (match) {
      const n = parseInt(match[1], 10);
      if (!isNaN(n) && n > maxNum) maxNum = n;
    }
  }
  return `DIST-${String(maxNum + 1).padStart(4, '0')}`;
};

// 1. GET ALL DISTRIBUTIONS
const getAllDistributions = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query = {
        $or: [
          { distributionId: regex },
          { productId: regex },
          { productName: regex },
          { transferredBy: regex },
          { volunteerName: regex },
          { volunteerContact: regex },
          { receiver: regex },
          { location: regex },
          { status: regex },
          { date: regex }
        ]
      };
    }

    const distributions = await Distribution.find(query).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: distributions.length,
      distributions
    });
  } catch (error) {
    console.error('Error fetching distributions:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch distributions',
      error: error.message
    });
  }
};

// 2. CREATE DISTRIBUTION (DEDUCT FROM LCC STOCK + RECORD REPORT ON BACKEND)
const createDistribution = async (req, res) => {
  try {
    const body = req.body || {};
    const productId = String(body.productId || '').trim().toUpperCase();
    const transferredBy = String(body.transferredBy || '').trim();
    const volunteerName = String(body.volunteerName || body.volunteer || '').trim();
    const rawContact = String(body.volunteerContact || '').trim();
    const contactDigits = rawContact.replace(/[\s\-+()]/g, '');
    const receiver = String(body.receiver || '').trim();
    const location = String(body.location || '').trim();
    const remarks = String(body.remarks || '').trim();
    const todayDate = new Date().toISOString().split('T')[0];
    const date = String(body.date || todayDate).trim();
    const qty = Number(body.quantity);

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'Product is required from LCC inventory'
      });
    }

    if (!Number.isSafeInteger(qty) || qty <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Distribution quantity must be a positive whole number'
      });
    }

    if (!transferredBy) {
      return res.status(400).json({
        success: false,
        message: 'Transferred By (staff/incharge name) is required'
      });
    }

    if (!volunteerName) {
      return res.status(400).json({
        success: false,
        message: 'Volunteer name is required'
      });
    }

    if (!rawContact || !/^\d{10,15}$/.test(contactDigits)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid 10 to 15 digit volunteer contact number'
      });
    }

    // Find LCC transfer entries for this productId (FIFO)
    const lccTransfers = await LccTransfer.find({ productId }).sort({ createdAt: 1 });
    const totalLccAvailable = lccTransfers.reduce(
      (sum, t) => sum + (Number(t.quantity) || 0),
      0
    );

    if (totalLccAvailable <= 0) {
      return res.status(404).json({
        success: false,
        message: `Product "${productId}" is not available in LCC inventory`
      });
    }

    if (qty > totalLccAvailable) {
      return res.status(400).json({
        success: false,
        message: `Insufficient LCC stock. Requested: ${qty} PCS, Available: ${totalLccAvailable} PCS`
      });
    }

    const productName = String(body.productName || lccTransfers[0].name || productId).trim();
    const finalLocation = location || lccTransfers[0].location || 'LCC';

    // Deduct qty across LccTransfer documents
    let remainingToDeduct = qty;
    for (const transfer of lccTransfers) {
      if (remainingToDeduct <= 0) break;
      const available = Number(transfer.quantity) || 0;
      if (available <= remainingToDeduct) {
        remainingToDeduct -= available;
        await LccTransfer.findByIdAndDelete(transfer._id);
      } else {
        transfer.quantity = available - remainingToDeduct;
        remainingToDeduct = 0;
        await transfer.save();
      }
    }

    const initialStatus = VALID_STATUSES.includes(body.status) ? body.status : 'Assigned';
    const distributionId = await generateDistributionId();
    const newDistribution = new Distribution({
      distributionId,
      productId,
      productName,
      quantity: qty,
      transferredBy,
      volunteerName,
      volunteerContact: rawContact,
      receiver,
      location: finalLocation,
      date,
      status: initialStatus,
      deliveredAt: initialStatus === 'Delivered' ? new Date() : null,
      remarks
    });

    await newDistribution.save();

    const remainingLccStock = totalLccAvailable - qty;
    const reportRemarks = [
      `Transferred by ${transferredBy}`,
      `Volunteer: ${volunteerName} (${rawContact})`,
      receiver ? `Receiver: ${receiver}` : '',
      remarks
    ]
      .filter(Boolean)
      .join(' • ');

    // Automatically record in Reports on backend only
    await recordReportEntry({
      productId,
      productName,
      eventType: 'DISTRIBUTION',
      eventTitle: 'Transferred to Distribution',
      quantityChange: -qty,
      previousStock: totalLccAvailable,
      newStock: remainingLccStock,
      location: finalLocation,
      updatedBy: transferredBy,
      remarks: reportRemarks,
      date
    });

    return res.status(201).json({
      success: true,
      message: 'Distribution created successfully',
      distribution: newDistribution,
      remainingLccStock
    });
  } catch (error) {
    console.error('Error creating distribution:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create distribution',
      error: error.message
    });
  }
};

// 3. UPDATE DISTRIBUTION STATUS / DETAILS
const updateDistributionStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, remarks } = req.body || {};

    let dist = null;
    if (mongoose.Types.ObjectId.isValid(id)) {
      dist = await Distribution.findById(id);
    }
    if (!dist) {
      dist = await Distribution.findOne({ distributionId: String(id).trim().toUpperCase() });
    }

    if (!dist) {
      return res.status(404).json({
        success: false,
        message: 'Distribution record not found'
      });
    }

    if (status) {
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({
          success: false,
          message: `Invalid status. Allowed: ${VALID_STATUSES.join(', ')}`
        });
      }
      dist.status = status;
      if (status === 'Delivered') {
        if (!dist.deliveredAt) {
          dist.deliveredAt = new Date();
        }
      } else {
        dist.deliveredAt = null;
      }
    }

    if (remarks !== undefined) {
      dist.remarks = String(remarks).trim();
    }

    await dist.save();

    return res.status(200).json({
      success: true,
      message: 'Distribution updated successfully',
      distribution: dist
    });
  } catch (error) {
    console.error('Error updating distribution:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update distribution',
      error: error.message
    });
  }
};

// 4. DELETE DISTRIBUTION
const deleteDistribution = async (req, res) => {
  try {
    const { id } = req.params;
    let deleted = null;

    if (mongoose.Types.ObjectId.isValid(id)) {
      deleted = await Distribution.findByIdAndDelete(id);
    }
    if (!deleted) {
      deleted = await Distribution.findOneAndDelete({
        distributionId: String(id).trim().toUpperCase()
      });
    }

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Distribution record not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Distribution record deleted successfully',
      distribution: deleted
    });
  } catch (error) {
    console.error('Error deleting distribution:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete distribution',
      error: error.message
    });
  }
};

module.exports = {
  getAllDistributions,
  createDistribution,
  updateDistributionStatus,
  deleteDistribution
};

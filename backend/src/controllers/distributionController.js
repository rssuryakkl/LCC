const Distribution = require('../models/Distribution');
const LccTransfer = require('../models/LccTransfer');
const { recordReportEntry } = require('./reportController');
const mongoose = require('mongoose');

const VALID_STATUSES = ['Assigned', 'In Transit', 'Delivered', 'Cancelled'];

const deductLccStock = async (productId, qty) => {
  const lccTransfers = await LccTransfer.find({ productId }).sort({ createdAt: 1 });
  const totalLccAvailable = lccTransfers.reduce(
    (sum, t) => sum + (Number(t.quantity) || 0),
    0
  );

  if (totalLccAvailable <= 0) {
    return {
      ok: false,
      statusCode: 404,
      message: `Product "${productId}" is not available in LCC inventory`
    };
  }

  if (qty > totalLccAvailable) {
    return {
      ok: false,
      statusCode: 400,
      message: `Insufficient LCC stock. Requested: ${qty} PCS, Available: ${totalLccAvailable} PCS`
    };
  }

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

  return {
    ok: true,
    previousLccStock: totalLccAvailable,
    remainingLccStock: totalLccAvailable - qty,
    firstTransfer: lccTransfers[0]
  };
};

const restoreLccStock = async (dist, reasonLabel = 'Returned from cancelled distribution') => {
  const qty = Number(dist.quantity) || 0;
  if (qty <= 0) return null;

  const existingTransfers = await LccTransfer.find({ productId: dist.productId }).lean();
  const previousLccStock = existingTransfers.reduce(
    (sum, t) => sum + (Number(t.quantity) || 0),
    0
  );

  const todayDate = new Date().toISOString().split('T')[0];
  const remarks = `${reasonLabel} ${dist.distributionId} (Volunteer: ${dist.volunteerName})`;

  const restoredTransfer = new LccTransfer({
    productId: dist.productId,
    name: dist.productName || dist.productId,
    quantity: qty,
    date: todayDate,
    switchedBy: dist.transferredBy || 'System',
    location: dist.location || 'LCC',
    previousWarehouseStock: 0,
    remainingWarehouseStock: 0,
    remarks
  });

  await restoredTransfer.save();

  const newLccStock = previousLccStock + qty;
  await recordReportEntry({
    productId: dist.productId,
    productName: dist.productName || dist.productId,
    eventType: 'LCC_STOCK_UPDATED',
    eventTitle: 'Returned to LCC (Cancelled)',
    quantityChange: qty,
    previousStock: previousLccStock,
    newStock: newLccStock,
    location: dist.location || 'LCC',
    updatedBy: dist.transferredBy || 'System',
    remarks,
    date: todayDate
  });

  return {
    transfer: restoredTransfer,
    previousLccStock,
    newLccStock
  };
};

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

    // Find & deduct from LCC transfer entries for this productId (FIFO)
    const deduction = await deductLccStock(productId, qty);
    if (!deduction.ok) {
      return res.status(deduction.statusCode).json({
        success: false,
        message: deduction.message
      });
    }

    const totalLccAvailable = deduction.previousLccStock;
    const productName = String(body.productName || deduction.firstTransfer?.name || productId).trim();
    const finalLocation = location || deduction.firstTransfer?.location || 'LCC';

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

    const prevDistStatus = dist.status;
    let statusChanged = false;
    let stockRestored = null;
    if (status) {
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({
          success: false,
          message: `Invalid status. Allowed: ${VALID_STATUSES.join(', ')}`
        });
      }

      const prevStatus = dist.status;
      statusChanged = prevStatus !== status;

      // Return product stock to LCC when transitioning into Cancelled
      if (prevStatus !== 'Cancelled' && status === 'Cancelled') {
        if (!dist.stockReturnedToLcc) {
          stockRestored = await restoreLccStock(dist);
          dist.stockReturnedToLcc = true;
        }
        dist.deliveredAt = null;
      } else if (prevStatus === 'Cancelled' && status !== 'Cancelled') {
        // Re-deduct from LCC if reopening a cancelled distribution whose stock was returned
        if (dist.stockReturnedToLcc) {
          const deduction = await deductLccStock(dist.productId, Number(dist.quantity) || 0);
          if (!deduction.ok) {
            return res.status(deduction.statusCode).json({
              success: false,
              message: deduction.message
            });
          }
          dist.stockReturnedToLcc = false;
          const todayDate = new Date().toISOString().split('T')[0];
          await recordReportEntry({
            productId: dist.productId,
            productName: dist.productName || dist.productId,
            eventType: 'DISTRIBUTION',
            eventTitle: 'Distribution Reopened',
            quantityChange: -(Number(dist.quantity) || 0),
            previousStock: deduction.previousLccStock,
            newStock: deduction.remainingLccStock,
            location: dist.location || 'LCC',
            updatedBy: req.user?.fullName || req.user?.username || dist.transferredBy || 'System',
            remarks: `Reopened ${dist.distributionId} (${status}) for Volunteer: ${dist.volunteerName}`,
            date: todayDate
          });
        }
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

    const remarksChanged = remarks !== undefined && String(remarks).trim() !== String(dist.remarks || '').trim();
    if (remarks !== undefined) {
      dist.remarks = String(remarks).trim();
    }

    await dist.save();

    if ((statusChanged && status !== 'Cancelled' && prevDistStatus !== 'Cancelled') || remarksChanged) {
      const actor = req.user?.fullName || req.user?.username || dist.transferredBy || 'System';
      const todayDate = new Date().toISOString().split('T')[0];
      await recordReportEntry({
        productId: dist.productId,
        productName: dist.productName || dist.productId,
        eventType: 'DISTRIBUTION',
        eventTitle: 'Distribution Updated',
        quantityChange: 0,
        previousStock: Number(dist.quantity) || 0,
        newStock: Number(dist.quantity) || 0,
        location: dist.location || 'LCC',
        updatedBy: actor,
        remarks: statusChanged
          ? `${dist.distributionId}: Status changed (${prevDistStatus} -> ${dist.status}) for Volunteer ${dist.volunteerName}`
          : `${dist.distributionId}: Remarks updated (${dist.remarks || 'Cleared'})`,
        date: todayDate
      });
    }

    return res.status(200).json({
      success: true,
      message: stockRestored
        ? `Distribution cancelled and ${dist.quantity} PCS returned to LCC inventory`
        : 'Distribution updated successfully',
      distribution: dist,
      lccRestored: Boolean(stockRestored)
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

// 4. DELETE DISTRIBUTION (Requires reason and logs in Reports)
const deleteDistribution = async (req, res) => {
  try {
    const { id } = req.params;
    const reason = String(req.body?.reason || req.query?.reason || '').trim();
    if (!reason) {
      return res.status(400).json({
        success: false,
        message: 'Delete reason is required.'
      });
    }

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

    const actor = req.user?.fullName || req.user?.username || 'Admin';
    const qty = Number(deleted.quantity) || 0;
    const todayDate = new Date().toISOString().split('T')[0];

    await recordReportEntry({
      productId: deleted.productId,
      productName: deleted.productName || deleted.productId,
      eventType: 'DISTRIBUTION_DELETED',
      eventTitle: 'Distribution Deleted',
      quantityChange: -qty,
      previousStock: qty,
      newStock: 0,
      location: deleted.location || 'LCC',
      updatedBy: actor,
      remarks: `Deleted ${deleted.distributionId} (Volunteer: ${deleted.volunteerName}) by ${actor} • Reason: ${reason}`,
      date: todayDate
    });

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

// 5. UPLOAD PROOF IMAGES FOR A DISTRIBUTION
const uploadDistributionProof = async (req, res) => {
  try {
    const { id } = req.params;
    const { images, uploadedBy } = req.body || {};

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

    if (dist.status === 'Cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Cannot upload proof for a cancelled distribution'
      });
    }

    if (!Array.isArray(images) || images.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please select at least one proof image to upload'
      });
    }

    const maxAllowed = Math.max(1, Number(dist.quantity) || 1);
    const existingCount = Array.isArray(dist.proofImages) ? dist.proofImages.length : 0;
    const remainingSlots = maxAllowed - existingCount;

    if (remainingSlots <= 0) {
      return res.status(400).json({
        success: false,
        message: `Maximum ${maxAllowed} proof image(s) already uploaded for ${maxAllowed} PCS.`
      });
    }

    const validImages = [];
    for (const img of images) {
      const dataUrl = typeof img === 'string' ? img : img?.dataUrl;
      if (typeof dataUrl === 'string' && dataUrl.startsWith('data:image/')) {
        validImages.push({
          dataUrl,
          caption: typeof img === 'object' && img.caption ? String(img.caption).trim() : '',
          uploadedBy: String(uploadedBy || dist.volunteerName || 'Volunteer').trim(),
          uploadedAt: new Date()
        });
      }
    }

    if (validImages.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid image format. Only image files are allowed.'
      });
    }

    if (validImages.length > remainingSlots) {
      return res.status(400).json({
        success: false,
        message: `You can only upload ${remainingSlots} more proof image(s) (limit: ${maxAllowed} for ${maxAllowed} PCS).`
      });
    }

    dist.proofImages.push(...validImages);
    dist.status = 'In Transit';
    dist.deliveredAt = null;
    dist.proofVerification = {
      status: 'Pending',
      verifiedBy: '',
      remarks: '',
      verifiedAt: null
    };
    await dist.save();

    const actor = String(uploadedBy || req.user?.fullName || req.user?.username || dist.volunteerName || 'User').trim();
    const todayDate = new Date().toISOString().split('T')[0];
    await recordReportEntry({
      productId: dist.productId,
      productName: dist.productName || dist.productId,
      eventType: 'DISTRIBUTION',
      eventTitle: 'Proof Uploaded',
      quantityChange: 0,
      previousStock: Number(dist.quantity) || 0,
      newStock: Number(dist.quantity) || 0,
      location: dist.location || 'LCC',
      updatedBy: actor,
      remarks: `${dist.distributionId}: Uploaded ${validImages.length} proof image(s) (Status: ${dist.status})`,
      date: todayDate
    });

    return res.status(200).json({
      success: true,
      message: 'Proof image(s) uploaded successfully',
      distribution: dist
    });
  } catch (error) {
    console.error('Error uploading distribution proof:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to upload proof images',
      error: error.message
    });
  }
};

// 6. REMOVE A PROOF IMAGE FROM A DISTRIBUTION
const removeDistributionProof = async (req, res) => {
  try {
    const { id, proofId } = req.params;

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

    const beforeLen = dist.proofImages.length;
    dist.proofImages = dist.proofImages.filter(p => String(p._id) !== String(proofId));
    if (dist.proofImages.length === beforeLen) {
      return res.status(404).json({
        success: false,
        message: 'Proof image not found'
      });
    }

    // Reset verification if proof images change
    dist.proofVerification = {
      status: 'Pending',
      verifiedBy: '',
      remarks: '',
      verifiedAt: null
    };

    if (dist.status !== 'Cancelled') {
      dist.status = dist.proofImages.length > 0 ? 'In Transit' : 'Assigned';
      dist.deliveredAt = null;
    }

    await dist.save();

    const actor = req.user?.fullName || req.user?.username || dist.transferredBy || 'Admin';
    const todayDate = new Date().toISOString().split('T')[0];
    await recordReportEntry({
      productId: dist.productId,
      productName: dist.productName || dist.productId,
      eventType: 'DISTRIBUTION',
      eventTitle: 'Proof Removed',
      quantityChange: 0,
      previousStock: Number(dist.quantity) || 0,
      newStock: Number(dist.quantity) || 0,
      location: dist.location || 'LCC',
      updatedBy: actor,
      remarks: `${dist.distributionId}: Removed proof image (Status: ${dist.status})`,
      date: todayDate
    });

    return res.status(200).json({
      success: true,
      message: 'Proof image removed successfully',
      distribution: dist
    });
  } catch (error) {
    console.error('Error removing distribution proof:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to remove proof image',
      error: error.message
    });
  }
};

// 7. VERIFY OR REJECT PROOF IMAGES (BY TRANSFERRED BY CANDIDATE)
const verifyDistributionProof = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, verifiedBy, remarks } = req.body || {};
    const validVerification = ['Pending', 'Verified', 'Rejected'];

    if (!status || !validVerification.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid verification status. Allowed: ${validVerification.join(', ')}`
      });
    }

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

    if (dist.status === 'Cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Cannot verify proof for a cancelled distribution'
      });
    }

    if (status === 'Verified' && (!Array.isArray(dist.proofImages) || dist.proofImages.length === 0)) {
      return res.status(400).json({
        success: false,
        message: 'Please upload proof image(s) before verifying'
      });
    }

    const verifierName = String(verifiedBy || dist.transferredBy || '').trim();
    if ((status === 'Verified' || status === 'Rejected') && !verifierName) {
      return res.status(400).json({
        success: false,
        message: 'Verifier name (Transferred By) is required'
      });
    }

    dist.proofVerification = {
      status,
      verifiedBy: status === 'Pending' ? '' : verifierName,
      remarks: status === 'Pending' ? '' : String(remarks || '').trim(),
      verifiedAt: status === 'Pending' ? null : new Date()
    };

    if (status === 'Verified') {
      dist.status = 'Delivered';
      if (!dist.deliveredAt) {
        dist.deliveredAt = new Date();
      }
    } else if (dist.status !== 'Cancelled') {
      dist.status = dist.proofImages.length > 0 ? 'In Transit' : 'Assigned';
      dist.deliveredAt = null;
    }

    await dist.save();

    const todayDate = new Date().toISOString().split('T')[0];
    const actor = verifierName || req.user?.fullName || req.user?.username || 'Admin';
    const cleanNote = String(remarks || '').trim();
    await recordReportEntry({
      productId: dist.productId,
      productName: dist.productName || dist.productId,
      eventType: 'DISTRIBUTION',
      eventTitle: `Proof ${status}`,
      quantityChange: 0,
      previousStock: Number(dist.quantity) || 0,
      newStock: Number(dist.quantity) || 0,
      location: dist.location || 'LCC',
      updatedBy: actor,
      remarks: `${dist.distributionId}: Proof ${status.toLowerCase()} by ${actor}${cleanNote ? ' • Note: ' + cleanNote : ''}`,
      date: todayDate
    });

    return res.status(200).json({
      success: true,
      message:
        status === 'Verified'
          ? `Proof verified by ${verifierName}`
          : status === 'Rejected'
          ? `Proof rejected by ${verifierName}`
          : 'Proof verification reset to Pending',
      distribution: dist
    });
  } catch (error) {
    console.error('Error verifying distribution proof:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update proof verification',
      error: error.message
    });
  }
};

module.exports = {
  getAllDistributions,
  createDistribution,
  updateDistributionStatus,
  deleteDistribution,
  uploadDistributionProof,
  removeDistributionProof,
  verifyDistributionProof
};

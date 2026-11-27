const mongoose = require('mongoose');

const distributionSchema = new mongoose.Schema(
  {
    distributionId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true
    },
    productId: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      index: true
    },
    productName: {
      type: String,
      required: true,
      trim: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    transferredBy: {
      type: String,
      required: true,
      trim: true
    },
    volunteerName: {
      type: String,
      required: true,
      trim: true
    },
    volunteerContact: {
      type: String,
      required: true,
      trim: true
    },
    receiver: {
      type: String,
      default: '',
      trim: true
    },
    location: {
      type: String,
      default: 'LCC',
      trim: true
    },
    date: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: ['Assigned', 'In Transit', 'Delivered', 'Cancelled'],
      default: 'Assigned'
    },
    deliveredAt: {
      type: Date,
      default: null
    },
    remarks: {
      type: String,
      default: '',
      trim: true
    },
    stockReturnedToLcc: {
      type: Boolean,
      default: false
    },
    proofImages: [
      {
        dataUrl: {
          type: String,
          required: true
        },
        caption: {
          type: String,
          default: '',
          trim: true
        },
        uploadedBy: {
          type: String,
          default: '',
          trim: true
        },
        uploadedAt: {
          type: Date,
          default: Date.now
        }
      }
    ],
    proofVerification: {
      status: {
        type: String,
        enum: ['Pending', 'Verified', 'Rejected'],
        default: 'Pending'
      },
      verifiedBy: {
        type: String,
        default: '',
        trim: true
      },
      remarks: {
        type: String,
        default: '',
        trim: true
      },
      verifiedAt: {
        type: Date,
        default: null
      }
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Distribution', distributionSchema);

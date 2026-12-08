
const mongoose = require("mongoose");

const verificationAuditSchema = new mongoose.Schema(
  {
    opportunityId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FundingOpportunity",
      required: true,
      index: true
    },

    opportunityName: {
      type: String,
      required: true,
      trim: true
    },

    adminEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },

    previousVerificationStatus: {
      type: String,
      enum: ["Pending", "Verified", "Expired"],
      required: true
    },

    newVerificationStatus: {
      type: String,
      enum: ["Pending", "Verified", "Expired"],
      required: true
    },

    previousApplicationStatus: {
      type: String,
      enum: ["Open", "Upcoming", "Closed", "Unknown"],
      required: true
    },

    newApplicationStatus: {
      type: String,
      enum: ["Open", "Upcoming", "Closed", "Unknown"],
      required: true
    },

    verificationNotes: {
      type: String,
      required: true,
      trim: true
    },

    sourceUrl: {
      type: String,
      default: ""
    },

    reviewedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "VerificationAudit",
  verificationAuditSchema
);

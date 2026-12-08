
const mongoose = require("mongoose");

const fundingOpportunitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    type: {
      type: String,
      enum: ["Government", "Private"],
      required: true
    },

    provider: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    fundingMin: {
      type: Number,
      min: 0
    },

    fundingMax: {
      type: Number,
      min: 0
    },

    currency: {
      type: String,
      default: "INR"
    },

    eligibleStages: [{ type: String }],
    eligibleIndustries: [{ type: String }],
    eligibleLocations: [{ type: String }],
    eligibilityCriteria: [{ type: String }],
    requiredDocuments: [{ type: String }],

    deadline: {
      type: Date,
      default: null
    },

    applicationUrl: {
      type: String,
      trim: true
    },

    sourceUrl: {
      type: String,
      required: true,
      trim: true
    },

    verificationStatus: {
      type: String,
      enum: ["Pending", "Verified", "Expired"],
      default: "Pending"
    },

    applicationStatus: {
      type: String,
      enum: ["Open", "Upcoming", "Closed", "Unknown"],
      default: "Unknown"
    },

    sourceType: {
      type: String,
      enum: ["Official", "Secondary"],
      default: "Official"
    },

    verificationNotes: {
      type: String,
      default: ""
    },

    // Date when the opportunity was actually verified
    lastVerifiedAt: {
      type: Date,
      default: null
    },

    // Date when the administrator last reviewed the record
    lastReviewedAt: {
      type: Date,
      default: null
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "FundingOpportunity",
  fundingOpportunitySchema,
  "funding_opportunities"
);

const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },

    userName: {
      type: String,
      trim: true,
      default: "",
    },

    userEmail: {
      type: String,
      trim: true,
      default: "",
    },

    userProfileImage: {
      type: String,
      trim: true,
      default: "",
    },

    campaignName: {
      type: String,
      required: true,
      trim: true,
    },
    adType: {
      type: String,
      required: true,
      trim: true,
    },
    targetAudience: {
      type: String,
      required: true,
      trim: true,
    },
    ageGroup: {
      type: String,
      required: true,
      trim: true,
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "All"],
      default: "All",
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    interests: {
      type: String,
      required: true,
      trim: true,
    },

    budget: {
      type: Number,
      required: true,
      default: 0,
    },
    paidAmount: {
      type: Number,
      default: 0,
    },
    spentBudget: {
      type: Number,
      default: 0,
    },
    remainingBudget: {
      type: Number,
      default: 0,
    },
    budgetStatus: {
      type: String,
      enum: ["Safe", "Low", "Exceeded"],
      default: "Safe",
    },

    budgetType: {
      type: String,
      trim: true,
    },
    duration: {
      type: String,
      trim: true,
    },
    startDate: {
      type: Date,
    },
    endDate: {
      type: Date,
    },
    description: {
      type: String,
      trim: true,
    },
    distributionChannel: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Active", "Paused", "Completed", "Rejected"],
      default: "Pending",
    },

    objective: {
      type: String,
      trim: true,
    },
    deviceTarget: {
      type: String,
      trim: true,
    },
    keywords: {
      type: String,
      trim: true,
    },
    ctaText: {
      type: String,
      trim: true,
    },

    image: {
      type: String,
      default: "",
    },
    video: {
      type: String,
      default: "",
    },

    paymentMethod: {
      type: String,
      trim: true,
    },
    upiOrMobile: {
      type: String,
      trim: true,
    },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Partial", "Completed"],
      default: "Pending",
    },
    transactionId: {
      type: String,
      trim: true,
    },

    impressions: {
      type: Number,
      default: 0,
    },
    reach: {
      type: Number,
      default: 0,
    },
    clicks: {
      type: Number,
      default: 0,
    },

    imageViews: {
      type: Number,
      default: 0,
    },
    imageClicks: {
      type: Number,
      default: 0,
    },
    videoViews: {
      type: Number,
      default: 0,
    },
    videoClicks: {
      type: Number,
      default: 0,
    },
    conversions: {
      type: Number,
      default: 0,
    },

    budgetUsed: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Campaign", campaignSchema);
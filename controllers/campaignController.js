const Campaign = require("../models/Campaign");

const normalizeStatus = (value) => {
  const v = String(value || "").trim().toLowerCase();

  if (v === "pending") return "Pending";
  if (v === "active") return "Active";
  if (v === "paused" || v === "pause") return "Paused";
  if (v === "complete" || v === "completed") return "Completed";
  if (v === "rejected" || v === "reject") return "Rejected";

  return "Pending";
};

const normalizePaymentStatus = (value) => {
  const v = String(value || "").trim().toLowerCase();

  if (v === "pending") return "Pending";
  if (v === "partial") return "Partial";
  if (v === "complete" || v === "completed") return "Completed";
  if (v === "failed") return "Failed";

  return "Pending";
};

const calculateBudgetFields = (budgetValue, paidAmountValue) => {
  const budget = Number(budgetValue || 0);
  const paidAmount = Number(paidAmountValue || 0);
  const spentBudget = paidAmount;
  const remainingBudget = Math.max(budget - spentBudget, 0);

  let budgetStatus = "Safe";

  if (spentBudget >= budget && budget > 0) {
    budgetStatus = "Exceeded";
  } else if (spentBudget >= budget * 0.8 && budget > 0) {
    budgetStatus = "Low";
  }

  return {
    budget,
    paidAmount,
    spentBudget,
    remainingBudget,
    budgetStatus,
  };
};

const getAutoPaymentStatus = (budget, paidAmount, remainingBudget) => {
  if (remainingBudget === 0 && budget > 0) {
    return "Completed";
  }
  if (paidAmount > 0 && remainingBudget > 0) {
    return "Partial";
  }
  return "Pending";
};

// CREATE CAMPAIGN
const createCampaign = async (req, res) => {
  try {
    let {
      userId,
      userName,
      campaignName,
      adType,
      targetAudience,
      ageGroup,
      gender,
      location,
      interests,
      budget,
      budgetType,
      duration,
      startDate,
      endDate,
      description,
      distributionChannel,
      status,
      objective,
      deviceTarget,
      keywords,
      ctaText,
      paymentMethod,
      paidAmount,
      upiOrMobile,
      paymentStatus,
      transactionId,
      impressions,
      reach,
      clicks,
      conversions,
      budgetUsed,
    } = req.body;

    const image = req.files?.image ? req.files.image[0].filename : "";
    const video = req.files?.video ? req.files.video[0].filename : "";

    const budgetData = calculateBudgetFields(budget, paidAmount);

    const normalizedPaymentStatus = normalizePaymentStatus(paymentStatus);
    const finalPaymentStatus =
      normalizedPaymentStatus ||
      getAutoPaymentStatus(
        budgetData.budget,
        budgetData.paidAmount,
        budgetData.remainingBudget
      );

    const campaign = await Campaign.create({
     userId: userId || null,
     userName: userName || "",
      campaignName,
      adType,
      targetAudience,
      ageGroup,
      gender,
      location,
      interests,

      budget: budgetData.budget,
      paidAmount: budgetData.paidAmount,
      spentBudget: budgetData.spentBudget,
      remainingBudget: budgetData.remainingBudget,
      budgetStatus: budgetData.budgetStatus,

      budgetType,
      duration,
      startDate,
      endDate,
      description,
      distributionChannel,
      status: normalizeStatus(status),
      objective,
      deviceTarget,
      keywords,
      ctaText,
      image,
      video,
      paymentMethod,
      upiOrMobile,
      paymentStatus: finalPaymentStatus,
      transactionId,
      impressions: Number(impressions || 0),
      reach: Number(reach || 0),
      clicks: Number(clicks || 0),
      conversions: Number(conversions || 0),
      budgetUsed: Number(budgetUsed || 0),
    });

    res.status(201).json({
      success: true,
      message: "Campaign created successfully",
      campaign,
    });
  } catch (error) {
    console.log("Create campaign error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while creating campaign",
      error: error.message,
    });
  }
};

// GET ALL CAMPAIGNS
const getAllCampaigns = async (req, res) => {
  try {
    const campaigns = await Campaign.find().sort({ createdAt: -1 });

    res.status(200).json(campaigns);
  } catch (error) {
    console.log("Get all campaigns error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching campaigns",
      error: error.message,
    });
  }
};

// GET SINGLE CAMPAIGN
const getCampaignById = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found",
      });
    }

    res.status(200).json(campaign);
  } catch (error) {
    console.log("Get single campaign error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching campaign",
      error: error.message,
    });
  }
};

// UPDATE CAMPAIGN
const updateCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found",
      });
    }

    let {
      campaignName,
      adType,
      targetAudience,
      ageGroup,
      gender,
      location,
      interests,
      budget,
      budgetType,
      duration,
      startDate,
      endDate,
      description,
      distributionChannel,
      status,
      objective,
      deviceTarget,
      keywords,
      ctaText,
      paymentMethod,
      paidAmount,
      upiOrMobile,
      paymentStatus,
      transactionId,
      impressions,
      reach,
      clicks,
      conversions,
      budgetUsed,
    } = req.body;

    const finalBudget =
      budget !== undefined && budget !== ""
        ? Number(budget)
        : Number(campaign.budget || 0);

    const finalPaidAmount =
      paidAmount !== undefined && paidAmount !== ""
        ? Number(paidAmount)
        : Number(campaign.paidAmount || 0);

    const budgetData = calculateBudgetFields(finalBudget, finalPaidAmount);

    campaign.campaignName = campaignName ?? campaign.campaignName;
    campaign.adType = adType ?? campaign.adType;
    campaign.targetAudience = targetAudience ?? campaign.targetAudience;
    campaign.ageGroup = ageGroup ?? campaign.ageGroup;
    campaign.gender = gender ?? campaign.gender;
    campaign.location = location ?? campaign.location;
    campaign.interests = interests ?? campaign.interests;

    campaign.budget = budgetData.budget;
    campaign.paidAmount = budgetData.paidAmount;
    campaign.spentBudget = budgetData.spentBudget;
    campaign.remainingBudget = budgetData.remainingBudget;
    campaign.budgetStatus = budgetData.budgetStatus;

    campaign.budgetType = budgetType ?? campaign.budgetType;
    campaign.duration = duration ?? campaign.duration;
    campaign.startDate = startDate ?? campaign.startDate;
    campaign.endDate = endDate ?? campaign.endDate;
    campaign.description = description ?? campaign.description;
    campaign.distributionChannel =
      distributionChannel ?? campaign.distributionChannel;
    campaign.status =
      status !== undefined ? normalizeStatus(status) : campaign.status;
    campaign.objective = objective ?? campaign.objective;
    campaign.deviceTarget = deviceTarget ?? campaign.deviceTarget;
    campaign.keywords = keywords ?? campaign.keywords;
    campaign.ctaText = ctaText ?? campaign.ctaText;

    campaign.paymentMethod = paymentMethod ?? campaign.paymentMethod;
    campaign.upiOrMobile = upiOrMobile ?? campaign.upiOrMobile;

    const normalizedPaymentStatus = normalizePaymentStatus(paymentStatus);

    if (normalizedPaymentStatus) {
      campaign.paymentStatus = normalizedPaymentStatus;
    } else {
      campaign.paymentStatus = getAutoPaymentStatus(
        campaign.budget,
        campaign.paidAmount,
        campaign.remainingBudget
      );
    }

    campaign.transactionId = transactionId ?? campaign.transactionId;

    campaign.impressions =
      impressions !== undefined && impressions !== ""
        ? Number(impressions)
        : Number(campaign.impressions || 0);

    campaign.reach =
      reach !== undefined && reach !== ""
        ? Number(reach)
        : Number(campaign.reach || 0);

    campaign.clicks =
      clicks !== undefined && clicks !== ""
        ? Number(clicks)
        : Number(campaign.clicks || 0);

    campaign.conversions =
      conversions !== undefined && conversions !== ""
        ? Number(conversions)
        : Number(campaign.conversions || 0);

    campaign.budgetUsed =
      budgetUsed !== undefined && budgetUsed !== ""
        ? Number(budgetUsed)
        : Number(campaign.budgetUsed || 0);

    if (req.files?.image && req.files.image[0]) {
      campaign.image = req.files.image[0].filename;
    }

    if (req.files?.video && req.files.video[0]) {
      campaign.video = req.files.video[0].filename;
    }

    const updatedCampaign = await campaign.save();

    res.status(200).json({
      success: true,
      message: "Campaign updated successfully",
      campaign: updatedCampaign,
    });
  } catch (error) {
    console.log("Update campaign error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while updating campaign",
      error: error.message,
    });
  }
};

// PAY REMAINING BUDGET

const payRemainingBudget = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found",
      });
    }

    const { paymentMethod, amount, upiOrMobile } = req.body;

    const oldPaidAmount = Number(campaign.paidAmount || 0);
    const budget = Number(campaign.budget || 0);
    const addAmount = Number(amount || 0);

    if (addAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Enter valid amount",
      });
    }

    const newPaidAmount = oldPaidAmount + addAmount;

    if (newPaidAmount > budget) {
      return res.status(400).json({
        success: false,
        message: "Payment exceeds budget",
      });
    }

    const remainingBudget = Math.max(budget - newPaidAmount, 0);

    let budgetStatus = "Safe";
    if (newPaidAmount >= budget && budget > 0) {
      budgetStatus = "Exceeded";
    } else if (newPaidAmount >= budget * 0.8 && budget > 0) {
      budgetStatus = "Low";
    }

    campaign.paymentMethod = paymentMethod || campaign.paymentMethod;
    campaign.upiOrMobile = upiOrMobile || campaign.upiOrMobile;
    campaign.paidAmount = newPaidAmount;
    campaign.spentBudget = newPaidAmount;
    campaign.remainingBudget = remainingBudget;
    campaign.budgetStatus = budgetStatus;
    campaign.paymentStatus = getAutoPaymentStatus(
      campaign.budget,
      campaign.paidAmount,
      campaign.remainingBudget
    );
    campaign.transactionId = `TXN${Date.now()}`;

    const updatedCampaign = await campaign.save();

    res.status(200).json({
      success: true,
      message:
        remainingBudget === 0
          ? "Full payment completed"
          : "Remaining payment updated",
      campaign: updatedCampaign,
    });
  } catch (error) {
    console.log("Payment error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};  
// DELETE CAMPAIGN
const deleteCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found",
      });
    }

    await Campaign.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Campaign deleted successfully",
    });
  } catch (error) {
    console.log("Delete campaign error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while deleting campaign",
      error: error.message,
    });
  }
};

module.exports = {
  createCampaign,
  getAllCampaigns,
  getCampaignById,
  updateCampaign,
  deleteCampaign,
  payRemainingBudget,
};
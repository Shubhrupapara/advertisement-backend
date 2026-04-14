const Campaign = require("../models/Campaign");

const normalizeStatus = (status) => {
  const value = String(status || "").trim().toLowerCase();

  if (value === "active") return "Active";
  if (value === "pause" || value === "paused") return "Paused";
  if (value === "complete" || value === "completed") return "Completed";
  return "Pending";
};

const calculateCampaignMetrics = (item) => {
  const imageViews = Number(item.imageViews || 0);
  const imageClicks = Number(item.imageClicks || 0);
  const videoViews = Number(item.videoViews || 0);
  const videoClicks = Number(item.videoClicks || 0);
  const conversions = Number(item.conversions || 0);

  const totalViews = imageViews + videoViews;
  const totalClicks = imageClicks + videoClicks;

  const ctr =
    totalViews > 0 ? Number(((totalClicks / totalViews) * 100).toFixed(2)) : 0;

  const conversionRate =
    totalClicks > 0
      ? Number(((conversions / totalClicks) * 100).toFixed(2))
      : 0;

  return {
    imageViews,
    imageClicks,
    videoViews,
    videoClicks,
    totalViews,
    totalClicks,
    conversions,
    ctr,
    conversionRate,
  };
};

// GET ALL TRACKING
const getCampaignTracking = async (req, res) => {
  try {
    const campaigns = await Campaign.find().sort({ createdAt: -1 });

    const trackingData = campaigns.map((item) => {
      const metrics = calculateCampaignMetrics(item);
      const normalizedStatus = normalizeStatus(item.status);

      return {
        _id: item._id,
        campaignName: item.campaignName || "",
        adType: item.adType || "",
        targetAudience: item.targetAudience || "",
        status: normalizedStatus,
        budget: Number(item.budget || 0),

        imageViews: metrics.imageViews,
        imageClicks: metrics.imageClicks,
        videoViews: metrics.videoViews,
        videoClicks: metrics.videoClicks,

        totalViews: metrics.totalViews,
        totalClicks: metrics.totalClicks,
        conversions: metrics.conversions,
        ctr: metrics.ctr,
        conversionRate: metrics.conversionRate,

        startDate: item.startDate || "",
        endDate: item.endDate || "",
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
      };
    });

    const totalCampaigns = trackingData.length;
    const active = trackingData.filter((item) => item.status === "Active").length;
    const paused = trackingData.filter((item) => item.status === "Paused").length;
    const completed = trackingData.filter((item) => item.status === "Completed").length;

    const totalBudget = trackingData.reduce(
      (sum, item) => sum + Number(item.budget || 0),
      0
    );

    res.status(200).json({
      success: true,
      totalCampaigns,
      active,
      paused,
      completed,
      totalBudget,
      trackingData,
      lastUpdated: new Date(),
    });
  } catch (error) {
    console.error("getCampaignTracking error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch tracking data",
      error: error.message,
    });
  }
};

// GET SINGLE TRACKING
const getSingleCampaignTracking = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found",
      });
    }

    const tracking = calculateCampaignMetrics(campaign);

    res.status(200).json({
      success: true,
      tracking: {
        ...tracking,
        status: normalizeStatus(campaign.status),
        campaignName: campaign.campaignName || "",
        budget: Number(campaign.budget || 0),
      },
      lastUpdated: new Date(),
    });
  } catch (error) {
    console.error("getSingleCampaignTracking error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch campaign tracking",
      error: error.message,
    });
  }
};

// IMAGE VIEW
const incrementImageView = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found",
      });
    }

    campaign.imageViews = Number(campaign.imageViews || 0) + 1;
    await campaign.save();

    res.status(200).json({
      success: true,
      message: "Image view incremented successfully",
      tracking: {
        imageViews: campaign.imageViews,
      },
    });
  } catch (error) {
    console.error("incrementImageView error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to increment image view",
      error: error.message,
    });
  }
};

// IMAGE CLICK
const incrementImageClick = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found",
      });
    }

    campaign.imageClicks = Number(campaign.imageClicks || 0) + 1;
    await campaign.save();

    res.status(200).json({
      success: true,
      message: "Image click incremented successfully",
      tracking: {
        imageClicks: campaign.imageClicks,
      },
    });
  } catch (error) {
    console.error("incrementImageClick error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to increment image click",
      error: error.message,
    });
  }
};

// VIDEO VIEW
const incrementVideoView = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found",
      });
    }

    campaign.videoViews = Number(campaign.videoViews || 0) + 1;
    await campaign.save();

    res.status(200).json({
      success: true,
      message: "Video view incremented successfully",
      tracking: {
        videoViews: campaign.videoViews,
      },
    });
  } catch (error) {
    console.error("incrementVideoView error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to increment video view",
      error: error.message,
    });
  }
};

// VIDEO CLICK
const incrementVideoClick = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found",
      });
    }

    campaign.videoClicks = Number(campaign.videoClicks || 0) + 1;
    await campaign.save();

    res.status(200).json({
      success: true,
      message: "Video click incremented successfully",
      tracking: {
        videoClicks: campaign.videoClicks,
      },
    });
  } catch (error) {
    console.error("incrementVideoClick error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to increment video click",
      error: error.message,
    });
  }
};

// CONVERSION
const incrementConversion = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found",
      });
    }

    campaign.conversions = Number(campaign.conversions || 0) + 1;
    await campaign.save();

    res.status(200).json({
      success: true,
      message: "Conversion incremented successfully",
      tracking: {
        conversions: campaign.conversions,
      },
    });
  } catch (error) {
    console.error("incrementConversion error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to increment conversion",
      error: error.message,
    });
  }
};

module.exports = {
  getCampaignTracking,
  getSingleCampaignTracking,
  incrementImageView,
  incrementImageClick,
  incrementVideoView,
  incrementVideoClick,
  incrementConversion,
};
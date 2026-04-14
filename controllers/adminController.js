const User = require("../models/User");
const Campaign = require("../models/Campaign");
const Profile = require("../models/Profile");

// Dashboard stats
const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalCampaigns = await Campaign.countDocuments();
    const activeCampaigns = await Campaign.countDocuments({ status: "Active" });
    const pendingCampaigns = await Campaign.countDocuments({ status: "Pending" });
    const rejectedCampaigns = await Campaign.countDocuments({ status: "Rejected" });
    const completedCampaigns = await Campaign.countDocuments({ status: "Completed" });

    const campaigns = await Campaign.find();

    const totalBudget = campaigns.reduce(
      (sum, item) => sum + Number(item.budget || 0),
      0
    );

    const totalPaid = campaigns.reduce(
      (sum, item) => sum + Number(item.paidAmount || 0),
      0
    );

    const totalRemaining = campaigns.reduce(
      (sum, item) => sum + Number(item.remainingBudget || 0),
      0
    );

    res.status(200).json({
      success: true,
      totalUsers,
      totalCampaigns,
      activeCampaigns,
      pendingCampaigns,
      rejectedCampaigns,
      completedCampaigns,
      totalBudget,
      totalPaid,
      totalRemaining,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Admin stats fetch failed",
      error: error.message,
    });
  }
};



// Admin - get all users with profile data
const getAllUsersForAdmin = async (req, res) => {
  try {
    const users = await User.find()
      .sort({ createdAt: -1 })
      .select("-password")
      .lean();

    const profiles = await Profile.find().lean();

    const mergedUsers = users.map((user) => {
      const matchedProfile = profiles.find((p) => {
        if (!p.userId) return false;

        return String(p.userId) === String(user._id);
      });

      return {
        ...user,
        fullName:
          matchedProfile?.fullName ||
          user.name ||
          user.username ||
          user.email?.split("@")[0] ||
          "Unknown User",

        profileImage:
          matchedProfile?.profileImage ||
          matchedProfile?.image ||
          user.profileImage ||
          user.image ||
          "",

        mobile:
          matchedProfile?.mobile ||
          user.mobile ||
          "",

        city:
          matchedProfile?.city ||
          "",

        state:
          matchedProfile?.state ||
          "",
      };
    });

    res.status(200).json(mergedUsers);
  } catch (error) {
    console.log("getAllUsersForAdmin error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch users",
      error: error.message,
    });
  }
};

module.exports = {
  getAllUsersForAdmin,
};

// Update user status
const updateUserStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.status = status || user.status;
    await user.save();

    res.status(200).json({
      success: true,
      message: "User status updated",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "User status update failed",
      error: error.message,
    });
  }
};

// Delete user
const deleteUserByAdmin = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    await user.deleteOne();
    await Profile.findOneAndDelete({ userId: req.params.id });

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    console.log("Delete user failed:", error.message);
    res.status(500).json({
      success: false,
      message: "Delete user failed",
      error: error.message,
    });
  }
};

// Get all campaigns for admin


const getAllCampaignsForAdmin = async (req, res) => {
  try {
    const campaigns = await Campaign.find()
      .sort({ createdAt: -1 })
      .lean();

    const users = await User.find().select("-password").lean();
    const profiles = await Profile.find().lean();

    const mergedCampaigns = campaigns.map((campaign) => {
      const matchedUser = users.find(
        (u) => String(u._id) === String(campaign.userId)
      );

      const matchedProfile = profiles.find(
        (p) => String(p.userId) === String(campaign.userId)
      );

      return {
        ...campaign,
        userName:
          matchedProfile?.fullName ||
          matchedUser?.name ||
          matchedUser?.username ||
          matchedUser?.email?.split("@")[0] ||
          "Unknown User",

        userEmail: matchedUser?.email || "",
        userMobile: matchedProfile?.mobile || matchedUser?.mobile || "",

        userProfileImage:
          matchedProfile?.profileImage ||
          matchedProfile?.image ||
          matchedUser?.profileImage ||
          matchedUser?.image ||
          "",
      };
    });

    res.status(200).json(mergedCampaigns);
  } catch (error) {
    console.log("getAllCampaignsForAdmin error:", error);
    res.status(500).json({
      success: false,
      message: "Campaign fetch failed",
      error: error.message,
    });
  }
};



// Update campaign status
const updateCampaignStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const campaign = await Campaign.findById(req.params.id);
    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found",
      });
    }

    campaign.status = status || campaign.status;
    await campaign.save();

    res.status(200).json({
      success: true,
      message: "Campaign status updated",
      campaign,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Campaign status update failed",
      error: error.message,
    });
  }
};

// Delete campaign
const deleteCampaignByAdmin = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found",
      });
    }

    await campaign.deleteOne();

    res.status(200).json({
      success: true,
      message: "Campaign deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Delete campaign failed",
      error: error.message,
    });
  }
};

// Get all payments
const getAllPayments = async (req, res) => {
  try {
    const campaigns = await Campaign.find({
      paidAmount: { $gt: 0 },
    })
      .populate("userId", "name fullName email")
      .sort({ createdAt: -1 });

    const payments = campaigns.map((item) => ({
      _id: item._id,
      userName:
        item.userId?.fullName ||
        item.userId?.name ||
        item.userName ||
        "User",
      email: item.userId?.email || "",
      campaignName: item.campaignName || "No Campaign",
      amount: Number(item.paidAmount || 0),
      status: item.paymentStatus || "Paid",
      budget: Number(item.budget || 0),
      remainingBudget: Number(item.remainingBudget || 0),
      createdAt: item.createdAt,
    }));

    res.status(200).json({
      success: true,
      payments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Payments fetch failed",
      error: error.message,
    });
  }
};

module.exports = {
  getAdminStats,
  getAllUsersForAdmin,
  updateUserStatus,
  deleteUserByAdmin,
  getAllCampaignsForAdmin,
  updateCampaignStatus,
  deleteCampaignByAdmin,
  getAllPayments,
};
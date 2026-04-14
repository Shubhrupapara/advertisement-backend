const express = require("express");
const router = express.Router();

const {
  getAdminStats,
  getAllUsersForAdmin,
  updateUserStatus,
  deleteUserByAdmin,
  getAllCampaignsForAdmin,
  updateCampaignStatus,
  getAllPayments,
  deleteCampaignByAdmin,
} = require("../controllers/adminController");

router.get("/admin/stats", getAdminStats);
router.get("/admin/users", getAllUsersForAdmin);
router.put("/admin/users/:id", updateUserStatus);
router.delete("/admin/users/:id", deleteUserByAdmin);

router.get("/admin/campaigns", getAllCampaignsForAdmin);
router.put("/admin/campaigns/:id", updateCampaignStatus);
router.delete("/admin/campaigns/:id", deleteCampaignByAdmin);

router.get("/admin/payments", getAllPayments);

module.exports = router;
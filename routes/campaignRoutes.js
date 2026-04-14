const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const {
  createCampaign,
  getAllCampaigns,
  getCampaignById,
  updateCampaign,
  deleteCampaign,
  payRemainingBudget,
} = require("../controllers/campaignController");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(
      null,
      Date.now() + "-" + file.fieldname + path.extname(file.originalname)
    );
  },
});

const upload = multer({ storage });

// Create campaign
router.post(
  "/campaigns",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  createCampaign
);

// Get all campaigns
router.get("/campaigns", getAllCampaigns);
// pyment router
router.put("/campaigns/pay-remaining/:id" , payRemainingBudget);

// Get single campaign
router.get("/campaigns/:id", getCampaignById);

// Update campaign
router.put(
  "/campaigns/:id",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  updateCampaign
);

// Delete campaign
router.delete("/campaigns/:id", deleteCampaign);

module.exports = router;
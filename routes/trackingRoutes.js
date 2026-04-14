const express = require("express");
const router = express.Router();

const {
  getCampaignTracking,
  getSingleCampaignTracking,
  incrementImageView,
  incrementImageClick,
  incrementVideoView,
  incrementVideoClick,
  incrementConversion,
} = require("../controllers/trackingController");

// analytics
router.get("/tracking", getCampaignTracking);
router.get("/tracking/:id", getSingleCampaignTracking);

// media tracking
router.put("/tracking/image-view/:id", incrementImageView);
router.put("/tracking/image-click/:id", incrementImageClick);
router.put("/tracking/video-view/:id", incrementVideoView);
router.put("/tracking/video-click/:id", incrementVideoClick);
router.put("/tracking/conversion/:id", incrementConversion);

module.exports = router;
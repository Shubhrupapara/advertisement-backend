const express = require("express");
const router = express.Router();

const {
  createAd,
  getAllAds,
  getSingleAd,
  updateAd,
  deleteAd,
} = require("../controllers/adController");

router.post("/ads", createAd);
router.get("/ads", getAllAds);
router.get("/ads/:id", getSingleAd);
router.put("/ads/:id", updateAd);
router.delete("/ads/:id", deleteAd);

module.exports = router;  
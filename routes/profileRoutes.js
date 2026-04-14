const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const {
  getMyProfile,
  saveOrUpdateProfile,
} = require("../controllers/profileController");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-profile" + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.get("/profile/:userId", getMyProfile);
router.put("/profile/:userId", upload.single("profileImage"), saveOrUpdateProfile);

module.exports = router;
const Profile = require("../models/Profile");

const getMyProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    let profile = await Profile.findOne({ userId });

    if (!profile) {
      profile = await Profile.create({ userId });
    }

    return res.status(200).json(profile);
  } catch (error) {
    console.error("getMyProfile error:", error);
    return res.status(500).json({
      message: "Server error while fetching profile",
      error: error.message,
    });
  }
};

const saveOrUpdateProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const updateData = {
      fullName: req.body.fullName || "",
      email: req.body.email || "",
      mobile: req.body.mobile || "",
      bio: req.body.bio || "",
      address: req.body.address || "",
      city: req.body.city || "",
      state: req.body.state || "",
      pincode: req.body.pincode || "",
      profession: req.body.profession || "",
      companyName: req.body.companyName || "",
    };

    if (req.file) {
      updateData.profileImage = `/uploads/${req.file.filename}`;
    }

    let profile = await Profile.findOne({ userId });

    if (!profile) {
      profile = await Profile.create({
        userId,
        ...updateData,
      });
    } else {
      profile = await Profile.findOneAndUpdate(
        { userId },
        { $set: updateData },
        { new: true, runValidators: true }
      );
    }

    return res.status(200).json({
      message: "Profile updated successfully",
      profile,
    });
  } catch (error) {
    console.error("saveOrUpdateProfile error:", error);
    return res.status(500).json({
      message: "Server error while saving profile",
      error: error.message,
    });
  }
};

module.exports = {
  getMyProfile,
  saveOrUpdateProfile,
};
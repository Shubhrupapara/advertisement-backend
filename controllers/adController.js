const Ad = require("../models/Ad");

// ==========================
// Create Ad
// ==========================
const createAd = async (req, res) => {
  try {
    const { title, category, description, image, buttonText } = req.body;

    if (!title || !category || !description || !image) {
      return res.status(400).json({
        success: false,
        message: "Title, category, description and image are required",
      });
    }

    const newAd = await Ad.create({
      title: title.trim(),
      category: category.trim(),
      description: description.trim(),
      image: image.trim(),
      buttonText: buttonText?.trim() || "View Details",
    });

    res.status(201).json({
      success: true,
      message: "Ad created successfully",
      data: newAd,
    });
  } catch (error) {
    console.log("Create Ad Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create ad",
      error: error.message,
    });
  }
};

// ==========================
// Get All Ads
// ==========================
const getAllAds = async (req, res) => {
  try {
    const ads = await Ad.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: ads.length,
      data: ads,
    });
  } catch (error) {
    console.log("Get All Ads Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch ads",
      error: error.message,
    });
  }
};

// ==========================
// Get Single Ad
// ==========================
const getSingleAd = async (req, res) => {
  try {
    const { id } = req.params;

    const ad = await Ad.findById(id);

    if (!ad) {
      return res.status(404).json({
        success: false,
        message: "Ad not found",
      });
    }

    res.status(200).json({
      success: true,
      data: ad,
    });
  } catch (error) {
    console.log("Get Single Ad Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch ad",
      error: error.message,
    });
  }
};

// ==========================
// Update Ad
// ==========================
const updateAd = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category, description, image, buttonText } = req.body;

    const existingAd = await Ad.findById(id);

    if (!existingAd) {
      return res.status(404).json({
        success: false,
        message: "Ad not found",
      });
    }

    const updatedAd = await Ad.findByIdAndUpdate(
      id,
      {
        title: title?.trim() || existingAd.title,
        category: category?.trim() || existingAd.category,
        description: description?.trim() || existingAd.description,
        image: image?.trim() || existingAd.image,
        buttonText: buttonText?.trim() || existingAd.buttonText,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Ad updated successfully",
      data: updatedAd,
    });
  } catch (error) {
    console.log("Update Ad Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update ad",
      error: error.message,
    });
  }
};

// ==========================
// Delete Ad
// ==========================
const deleteAd = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedAd = await Ad.findByIdAndDelete(id);

    if (!deletedAd) {
      return res.status(404).json({
        success: false,
        message: "Ad not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Ad deleted successfully",
      data: deletedAd,
    });
  } catch (error) {
    console.log("Delete Ad Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete ad",
      error: error.message,
    });
  }
};

module.exports = {
  createAd,
  getAllAds,
  getSingleAd,
  updateAd,
  deleteAd,
};
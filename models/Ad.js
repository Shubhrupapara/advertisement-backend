const mongoose = require("mongoose");

const adSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    buttonText: { type: String, default: "View Details" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ad", adSchema);
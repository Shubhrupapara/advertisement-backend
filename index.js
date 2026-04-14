require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");


const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const adRoutes = require("./routes/adRoutes");
const campaignRoutes = require("./routes/campaignRoutes");
const trackingRoutes = require("./routes/trackingRoutes");
const  profileRoutes = require("./routes/profileRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api", userRoutes);
app.use("/api", adRoutes);
app.use("/api", campaignRoutes);
app.use("/api", trackingRoutes);
app.use("/api",  profileRoutes);
app.use("/api", adminRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const express = require("express");
const cors = require("cors");
require("dotenv").config();
console.log("JWT SECRET LOADED:", !!process.env.JWT_SECRET);
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const resumeRoutes = require("./routes/resumeRoutes");

const app = express();

// Connect MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("ResumeAI Backend is running!");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

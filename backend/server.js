require("dotenv").config({ path: "./config.env" });
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

// Import routes
const authRoutes = require("./routes/auth");
const chatRoutes = require("./routes/chat");
const historyRoutes = require("./routes/history");

const app = express();
const PORT = process.env.PORT || 5000;

// Log whether OpenAI key is present (mask most of it) to aid debugging
const OPENAI_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_KEY) {
  console.warn(
    "Warning: OPENAI_API_KEY is not set. OpenAI requests will fail.\nPlease set OPENAI_API_KEY in config.env or environment variables."
  );
} else {
  const masked = `${OPENAI_KEY.slice(0, 8)}...${OPENAI_KEY.slice(-4)}`;
  console.log(`OpenAI API key loaded: ${masked}`);
}

// Trust proxy for rate limiting
app.set("trust proxy", 1);

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});

// Middleware
app.use(limiter);
app.use(cors());
app.use(express.json());

// Security headers: allow popups to communicate back to the opener
// This sets Cross-Origin-Opener-Policy to `same-origin-allow-popups` which
// permits popup-based OAuth flows (window.postMessage) while keeping
// most of the same-origin protections.
app.use((req, res, next) => {
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
  next();
});

// MongoDB connection
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/chat_app";

mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/history", historyRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Something went wrong!",
    message:
      process.env.NODE_ENV === "development"
        ? err.message
        : "Internal server error",
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

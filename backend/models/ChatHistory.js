const mongoose = require("mongoose");

const chatHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  userQuery: {
    type: String,
    required: true,
    trim: true,
  },
  aiResponse: {
    type: String,
    required: true,
    trim: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  tokensUsed: {
    type: Number,
    default: 0,
  },
  model: {
    type: String,
    default: "gpt-3.5-turbo",
  },
});

// Index for efficient queries
chatHistorySchema.index({ userId: 1, timestamp: -1 });

module.exports = mongoose.model("ChatHistory", chatHistorySchema);


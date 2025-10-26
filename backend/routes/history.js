const express = require("express");
const mongoose = require("mongoose");
const ChatHistory = require("../models/ChatHistory");
const authenticateToken = require("../middleware/auth");

const router = express.Router();

// Get user's chat history
router.get("/user-history", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const chatHistory = await ChatHistory.find({ userId })
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(limit)
      .select("userQuery aiResponse timestamp tokensUsed model");

    const totalCount = await ChatHistory.countDocuments({ userId });
    const totalPages = Math.ceil(totalCount / limit);

    res.json({
      success: true,
      data: chatHistory,
      pagination: {
        currentPage: page,
        totalPages,
        totalCount,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    console.error("History fetch error:", error);
    res.status(500).json({ error: "Failed to fetch chat history" });
  }
});

// Get chat statistics
router.get("/stats", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;

    const stats = await ChatHistory.aggregate([
      { $match: { userId: mongoose.Types.ObjectId(userId) } },
      {
        $group: {
          _id: null,
          totalChats: { $sum: 1 },
          totalTokens: { $sum: "$tokensUsed" },
          avgTokensPerChat: { $avg: "$tokensUsed" },
        },
      },
    ]);

    const firstChat = await ChatHistory.findOne({ userId })
      .sort({ timestamp: 1 })
      .select("timestamp");

    res.json({
      success: true,
      stats: {
        totalChats: stats[0]?.totalChats || 0,
        totalTokens: stats[0]?.totalTokens || 0,
        avgTokensPerChat: Math.round(stats[0]?.avgTokensPerChat || 0),
        firstChatDate: firstChat?.timestamp || null,
      },
    });
  } catch (error) {
    console.error("Stats fetch error:", error);
    res.status(500).json({ error: "Failed to fetch statistics" });
  }
});

// Delete specific chat record
router.delete("/delete/:chatId", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const chatId = req.params.chatId;

    const deletedChat = await ChatHistory.findOneAndDelete({
      _id: chatId,
      userId: userId,
    });

    if (!deletedChat) {
      return res.status(404).json({ error: "Chat record not found" });
    }

    res.json({
      success: true,
      message: "Chat record deleted successfully",
    });
  } catch (error) {
    console.error("Delete chat error:", error);
    res.status(500).json({ error: "Failed to delete chat record" });
  }
});

module.exports = router;

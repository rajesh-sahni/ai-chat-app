const express = require("express");
const OpenAI = require("openai");
const ChatHistory = require("../models/ChatHistory");
const authenticateToken = require("../middleware/auth");

const router = express.Router();

// Initialize OpenAI (validate key presence)
const OPENAI_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_KEY) {
  console.error(
    "OPENAI_API_KEY is not set. Please set OPENAI_API_KEY in config.env or environment variables."
  );
}

const openai = new OpenAI({
  apiKey: OPENAI_KEY,
});

// Chat endpoint
router.post("/send-message", authenticateToken, async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.user.userId;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ error: "Message cannot be empty" });
    }

    if (message.length > 1000) {
      return res
        .status(400)
        .json({ error: "Message too long (max 1000 characters)" });
    }

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content:
            "You are a helpful AI assistant. Provide clear, concise, and helpful responses.",
        },
        {
          role: "user",
          content: message,
        },
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const aiResponse = completion.choices[0].message.content;
    const tokensUsed = completion.usage.total_tokens;

    // Save to database
    const chatRecord = new ChatHistory({
      userId,
      userQuery: message,
      aiResponse,
      tokensUsed,
      model: "gpt-3.5-turbo",
    });

    await chatRecord.save();

    res.json({
      success: true,
      response: aiResponse,
      tokensUsed,
      timestamp: chatRecord.timestamp,
    });
  } catch (error) {
    console.error("Chat error:", error);

    // Provide a clear response for invalid API keys
    if (
      error?.code === "invalid_api_key" ||
      error?.error?.code === "invalid_api_key" ||
      error?.status === 401
    ) {
      return res.status(401).json({
        error:
          "Invalid OpenAI API key. Please check your OPENAI_API_KEY (get a key at https://platform.openai.com/account/api-keys).",
      });
    }

    if (error.code === "insufficient_quota") {
      return res
        .status(429)
        .json({ error: "API quota exceeded. Please try again later." });
    }

    if (error.code === "rate_limit_exceeded") {
      return res.status(429).json({
        error: "Rate limit exceeded. Please slow down your requests.",
      });
    }

    res
      .status(500)
      .json({ error: "Failed to process your request. Please try again." });
  }
});

module.exports = router;

import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { chatService } from "../services/api";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const { user, logout } = useAuth();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    const userMessage = message.trim();
    setMessage("");
    setError("");
    setLoading(true);

    // Add user message to chat
    const newUserMessage = {
      id: Date.now(),
      type: "user",
      content: userMessage,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newUserMessage]);

    try {
      const response = await chatService.sendMessage(userMessage);

      // Add AI response to chat
      const aiMessage = {
        id: Date.now() + 1,
        type: "ai",
        content: response.response,
        timestamp: new Date(response.timestamp),
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      setError(
        error.response?.data?.error ||
          "Failed to send message. Please try again."
      );

      // Add error message to chat
      const errorMessage = {
        id: Date.now() + 1,
        type: "error",
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <div className="header-content">
          <div className="user-info">
            <img
              src={user.profilePicture || "/default-avatar.png"}
              alt="Profile"
              className="profile-picture"
            />
            <div className="user-details">
              <h2>Welcome, {user.name}</h2>
              <p>{user.email}</p>
            </div>
          </div>
          <div className="header-actions">
            <Link to="/history" className="history-button">
              Chat History
            </Link>
            <button onClick={logout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="chat-container">
        <div className="chat-messages">
          {messages.length === 0 && (
            <div className="welcome-message">
              <h3>Hello! I'm your AI assistant.</h3>
              <p>Ask me anything and I'll do my best to help you!</p>
            </div>
          )}

          {messages.map((msg) => (
            <div key={msg.id} className={`message ${msg.type}`}>
              <div className="message-content">
                {msg.type === "user" && (
                  <div className="message-header">
                    <strong>You</strong>
                    <span className="timestamp">
                      {msg.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                )}
                {msg.type === "ai" && (
                  <div className="message-header">
                    <strong>AI Assistant</strong>
                    <span className="timestamp">
                      {msg.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                )}
                <div className="message-text">{msg.content}</div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="message ai">
              <div className="message-content">
                <div className="message-header">
                  <strong>AI Assistant</strong>
                </div>
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleSendMessage} className="chat-input-form">
          <div className="input-container">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              className="message-input"
              rows="1"
              disabled={loading}
            />
            <button
              type="submit"
              className="send-button"
              disabled={!message.trim() || loading}
            >
              Send
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default Home;

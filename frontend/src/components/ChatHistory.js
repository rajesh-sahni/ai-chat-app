import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { historyService } from "../services/api";
import { Link } from "react-router-dom";
import "./ChatHistory.css";

const ChatHistory = () => {
  const { user, logout } = useAuth();
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  useEffect(() => {
    fetchHistory();
    fetchStats();
  }, [currentPage]);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const response = await historyService.getUserHistory(currentPage, 10);
      setHistory(response.data);
      setPagination(response.pagination);
    } catch (error) {
      console.error("Error fetching history:", error);
      setError("Failed to load chat history");
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await historyService.getStats();
      setStats(response.stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const handleDeleteChat = async (chatId) => {
    if (!window.confirm("Are you sure you want to delete this chat?")) {
      return;
    }

    try {
      await historyService.deleteChat(chatId);
      setHistory((prev) => prev.filter((chat) => chat._id !== chatId));
      fetchStats(); // Refresh stats
    } catch (error) {
      console.error("Error deleting chat:", error);
      setError("Failed to delete chat");
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="history-container">
      <header className="history-header">
        <div className="header-content">
          <div className="user-info">
            <img
              src={user.profilePicture || "/default-avatar.png"}
              alt="Profile"
              className="profile-picture"
            />
            <div className="user-details">
              <h2>{user.name}</h2>
              <p>Chat History</p>
            </div>
          </div>
          <div className="header-actions">
            <Link to="/" className="back-button">
              Back to Chat
            </Link>
            <button onClick={logout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </header>

      {stats && (
        <div className="stats-section">
          <h3>Your Chat Statistics</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">{stats.totalChats}</span>
              <span className="stat-label">Total Chats</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{stats.totalTokens}</span>
              <span className="stat-label">Total Tokens</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{stats.avgTokensPerChat}</span>
              <span className="stat-label">Avg Tokens/Chat</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">
                {stats.firstChatDate ? formatDate(stats.firstChatDate) : "N/A"}
              </span>
              <span className="stat-label">First Chat</span>
            </div>
          </div>
        </div>
      )}

      <main className="history-content">
        {loading && (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading chat history...</p>
          </div>
        )}

        {error && <div className="error-message">{error}</div>}

        {!loading && history.length === 0 && (
          <div className="empty-state">
            <h3>No chat history yet</h3>
            <p>Start chatting to see your conversation history here!</p>
            <Link to="/" className="start-chat-button">
              Start Chatting
            </Link>
          </div>
        )}

        {!loading && history.length > 0 && (
          <>
            <div className="history-list">
              {history.map((chat) => (
                <div key={chat._id} className="chat-item">
                  <div className="chat-header">
                    <span className="chat-date">
                      {formatDate(chat.timestamp)}
                    </span>
                    <button
                      onClick={() => handleDeleteChat(chat._id)}
                      className="delete-button"
                      title="Delete chat"
                    >
                      ×
                    </button>
                  </div>

                  <div className="chat-content">
                    <div className="user-query">
                      <strong>You:</strong>
                      <p>{chat.userQuery}</p>
                    </div>

                    <div className="ai-response">
                      <strong>AI:</strong>
                      <p>{chat.aiResponse}</p>
                    </div>
                  </div>

                  <div className="chat-meta">
                    <span className="tokens-used">
                      {chat.tokensUsed} tokens used
                    </span>
                    <span className="model-used">{chat.model}</span>
                  </div>
                </div>
              ))}
            </div>

            {pagination && pagination.totalPages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={!pagination.hasPrevPage}
                  className="pagination-button"
                >
                  Previous
                </button>

                <span className="pagination-info">
                  Page {currentPage} of {pagination.totalPages}
                </span>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={!pagination.hasNextPage}
                  className="pagination-button"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default ChatHistory;

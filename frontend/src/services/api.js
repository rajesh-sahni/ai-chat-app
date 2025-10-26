import axios from "axios";

const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const authService = {
  googleSignIn: async (googleData) => {
    try {
      console.log("authService.googleSignIn - sending:", googleData);
      const response = await api.post("/auth/google-signin", googleData);
      console.log("authService.googleSignIn - response:", response.data);
      return response.data;
    } catch (err) {
      console.error(
        "authService.googleSignIn - error:",
        err.response?.data || err.message || err
      );
      throw err;
    }
  },

  verifyToken: async (token) => {
    const response = await api.get("/auth/verify", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.user;
  },
};

export const chatService = {
  sendMessage: async (message) => {
    const response = await api.post("/chat/send-message", { message });
    return response.data;
  },
};

export const historyService = {
  getUserHistory: async (page = 1, limit = 10) => {
    const response = await api.get(
      `/history/user-history?page=${page}&limit=${limit}`
    );
    return response.data;
  },

  getStats: async () => {
    const response = await api.get("/history/stats");
    return response.data;
  },

  deleteChat: async (chatId) => {
    const response = await api.delete(`/history/delete/${chatId}`);
    return response.data;
  },
};

export default api;

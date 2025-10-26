import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleResponse = async (response) => {
    setLoading(true);
    setError("");

    try {
      console.log("Google credential response:", response);
      // Decode the JWT token to get user info
      const payload = JSON.parse(atob(response.credential.split(".")[1]));

      const googleData = {
        googleId: payload.sub,
        name: payload.name,
        email: payload.email,
        profilePicture: payload.picture,
      };

      const result = await login(googleData);
      console.log("login result:", result);

      if (!result.success) {
        setError(result.error || "Login failed. Please try again.");
      } else {
        // Navigate to the main page after successful login
        navigate("/");
      }
    } catch (error) {
      // Show a helpful error message and log details to console for debugging
      setError(
        error?.response?.data?.error ||
          error?.message ||
          "An unexpected error occurred. Please try again."
      );
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  const navigate = useNavigate();

  useEffect(() => {
    // Load Google Identity Services script
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);

    script.onload = () => {
      if (window.google && process.env.REACT_APP_GOOGLE_CLIENT_ID) {
        window.google.accounts.id.initialize({
          client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID,
          callback: handleGoogleResponse,
        });

        // Render the button
        window.google.accounts.id.renderButton(
          document.getElementById("google-signin-button"),
          {
            theme: "outline",
            size: "large",
            width: "100%",
            text: "signin_with",
          }
        );
      } else {
        console.error("Google Client ID is not configured");
        setError("Google Sign-In is not configured properly.");
      }
    };

    script.onerror = () => {
      setError(
        "Failed to load Google Sign-In. Please check your internet connection."
      );
    };

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector(
        'script[src="https://accounts.google.com/gsi/client"]'
      );
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, [login, navigate]);

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>AI Chat App</h1>
          <p>Sign in to start chatting with AI</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading && (
          <div style={{ textAlign: "center", margin: "20px 0" }}>
            Signing in...
          </div>
        )}

        <div className="login-content">
          <div id="google-signin-button"></div>
        </div>

        <div className="login-footer">
          <p>
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

import React, { useState } from "react";
import "./Login.css";

export default function Login({ onSwitch }) {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [showForgot, setShowForgot] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Logging in as: ${formData.username}`);
    // Add real login logic here
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    alert(`Password reset link sent to: ${email}`);
    setShowForgot(false);
    setEmail("");
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>{showForgot ? "Reset Password" : "Login"}</h2>

        {!showForgot ? (
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Username"
              value={formData.username}
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
            />

            {/* Forgot password as a link */}
            <div className="forgot-password">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setShowForgot(true);
                }}
              >
                Forgot Password?
              </a>
            </div>

            <button type="submit">LOGIN</button>
          </form>
        ) : (
          <form onSubmit={handleForgotSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Enter your New Password"
              value={email}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              value={email}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            
            <button type="submit">Send Reset Link</button>
            <a
              href="#"
              className="link-btn"
              onClick={(e) => {
                e.preventDefault();
                setShowForgot(false);
              }}
            >
              <div className="back-to-login">Back to Login</div>
            </a>
          </form>
        )}

        {!showForgot && (
          <p className=".registe">
            Don't have an account?{" "}
            <button className="link-btn" onClick={onSwitch}>
              Register
            </button>
          </p>
        )}
      </div>
    </div>
  );
}

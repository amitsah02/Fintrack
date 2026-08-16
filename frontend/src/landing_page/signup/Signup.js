import React, { useState } from "react";
import axios from "axios";
import getApiConfig from "../../config";

function Signup() {
  const config = getApiConfig();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function generateCaptcha() {
    return Math.floor(1000 + Math.random() * 9000);
  }

  function refreshCaptcha() {
    setCaptcha(generateCaptcha());
    setCaptchaInput("");
  }

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePhone = (phone) =>
    /^[0-9]{10}$/.test(phone);

  async function handleSubmit(e) {
    e.preventDefault();

    // Empty validation
    if (!name || !email || !phone || !password || !captchaInput) {
      alert("All fields are required");
      return;
    }

    // Email validation
    if (!validateEmail(email)) {
      alert("Enter a valid email address");
      return;
    }

    // Phone validation
    if (!validatePhone(phone)) {
      alert("Phone number must be 10 digits");
      return;
    }

    // Password validation
    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    // Captcha validation
    if (Number(captchaInput) !== captcha) {
      alert("Captcha incorrect");
      refreshCaptcha();
      return;
    }

    setIsLoading(true);
    try {
      console.log("Attempting signup with API URL:", config.apiBaseUrl);
      
      const res = await axios.post(`${config.apiBaseUrl}/signup`, {
        name,
        email,
        phone,
        password,
      });

      console.log("Signup successful:", res.data);
      alert(res.data.message);
      window.location.href = "/login";
    } catch (err) {
      console.error("Signup error:", err);
      alert(err.response?.data?.message || err.message || "Signup failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Create Your FinTrack Account
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            style={inputStyle}
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isLoading}
          />

          <input
            style={inputStyle}
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
          />

          <input
            style={inputStyle}
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            disabled={isLoading}
          />

          <input
            style={inputStyle}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
          />

          {/* CAPTCHA */}
          <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>Captcha</label>
          <div style={captchaRow}>
            <div style={captchaBox}>{captcha}</div>
            <button type="button" onClick={refreshCaptcha} style={refreshBtn} disabled={isLoading}>
              ↻
            </button>
          </div>

          <input
            style={inputStyle}
            placeholder="Enter captcha"
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
            disabled={isLoading}
          />

          <button type="submit" style={{...btnStyle, opacity: isLoading ? 0.6 : 1}} disabled={isLoading}>
            {isLoading ? "Creating Account..." : "Signup"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "15px", fontSize: "14px" }}>
          Already have an account? <a href="/login" style={{ color: "#2563eb", textDecoration: "none" }}>Login</a>
        </p>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const containerStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f2f6ff",
};

const cardStyle = {
  width: "380px",
  background: "#fff",
  padding: "30px",
  borderRadius: "8px",
  boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  fontSize: "15px",
  boxSizing: "border-box",
};

const btnStyle = {
  width: "100%",
  padding: "12px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  fontSize: "16px",
  cursor: "pointer",
  fontWeight: "600",
};

const captchaRow = {
  display: "flex",
  alignItems: "center",
  marginBottom: "10px",
  gap: "10px",
};

const captchaBox = {
  flex: 1,
  background: "#e0e7ff",
  padding: "10px",
  fontWeight: "bold",
  textAlign: "center",
  borderRadius: "5px",
  letterSpacing: "2px",
};

const refreshBtn = {
  padding: "10px 15px",
  background: "#f0f0f0",
  border: "1px solid #ccc",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "bold",
};

export default Signup;

const refreshBtn = {
  marginLeft: "10px",
  padding: "8px 12px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

export default Signup;

import React, { useState } from "react";

function Signup() {
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState("");

  function generateCaptcha() {
    return Math.floor(1000 + Math.random() * 9000); // 4 digit captcha
  }

  function refreshCaptcha() {
    setCaptcha(generateCaptcha());
    setCaptchaInput("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (Number(captchaInput) === captcha) {
      alert("Signup Successful!");
    } else {
      alert("Captcha Incorrect! Try again.");
      refreshCaptcha();
    }
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh", // footer overlap fix
        backgroundColor: "#f5f8ff",
        paddingBottom: "60px",
      }}
    >
      <div
        style={{
          width: "400px",
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "8px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "25px" }}>
          Create your Fintrack Account
        </h2>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input type="text" required placeholder="Enter your name" style={inputStyle} />

          <label>Email</label>
          <input type="email" required placeholder="Enter your email" style={inputStyle} />

          <label>Phone</label>
          <input type="tel" required placeholder="Enter phone number" style={inputStyle} />

          <label>Password</label>
          <input type="password" required placeholder="Create password" style={inputStyle} />

          {/* CAPTCHA */}
          <label>Captcha</label>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "10px",
            }}
          >
            <div
              style={{
                flex: 1,
                fontSize: "22px",
                letterSpacing: "3px",
                fontWeight: "bold",
                background: "#e7edff",
                padding: "10px",
                textAlign: "center",
                borderRadius: "4px",
                userSelect: "none",
              }}
            >
              {captcha}
            </div>

            {/* Refresh Button */}
            <button
              type="button"
              onClick={refreshCaptcha}
              style={{
                padding: "10px 14px",
                background: "#0066ff",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "bold",
              }}
            >
              ↻
            </button>
          </div>

          <input
            type="text"
            required
            placeholder="Enter captcha"
            style={inputStyle}
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
          />

          <button type="submit" style={btnStyle}>
            Signup
          </button>
        </form>

        <p style={{ marginTop: "15px", textAlign: "center", fontSize: "14px" }}>
          Already have an account? <a href="/login">Login here</a>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "4px",
  border: "1px solid #b9c5df",
  fontSize: "15px",
};

const btnStyle = {
  width: "100%",
  backgroundColor: "#0066ff",
  color: "white",
  padding: "12px",
  fontSize: "16px",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};

export default Signup;

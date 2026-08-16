import React, { useState } from "react";
import axios from "axios";
import getApiConfig from "../../config";

function Login() {
  const config = getApiConfig();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      alert("All fields are required");
      return;
    }

    setIsLoading(true);
    try {
      console.log("Attempting login with API URL:", config.apiBaseUrl);
      
      const res = await axios.post(`${config.apiBaseUrl}/login`, {
        email,
        password,
      });

      console.log("Login successful:", res.data);

      // Save token
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Redirect to dashboard with auth data
      const token = res.data.token;
      const user = encodeURIComponent(JSON.stringify(res.data.user));
      const dashboardUrl = `${config.dashboardUrl}/?token=${token}&user=${user}`;
      console.log("Redirecting to:", dashboardUrl);
      
      window.location.href = dashboardUrl;
    } catch (err) {
      console.error("Login error:", err);
      alert(err.response?.data?.message || err.message || "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div style={container}>
      <div style={card}>
        <h2>Login to FinTrack</h2>

        <form onSubmit={handleLogin}>
          <input
            style={input}
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
          />

          <input
            style={input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
          />

          <button style={{...btn, opacity: isLoading ? 0.6 : 1}} disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "15px", fontSize: "14px" }}>
          Don't have an account? <a href="#/signup" style={{ color: "#2563eb", textDecoration: "none" }}>Sign up</a>
        </p>
      </div>
    </div>
  );
}

const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f2f6ff",
};

const card = {
  width: "350px",
  background: "#fff",
  padding: "30px",
  borderRadius: "8px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  border: "1px solid #ddd",
  borderRadius: "4px",
  fontSize: "14px",
  boxSizing: "border-box",
};

const btn = {
  width: "100%",
  padding: "12px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "600",
};

export default Login;

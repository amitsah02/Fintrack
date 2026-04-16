import React, { useState } from "react";
import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://localhost:3002";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      alert("All fields are required");
      return;
    }

    try {
      const res = await axios.post(`${API_BASE_URL}/login`, {
        email,
        password,
      });

      // Save token
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user)); 
     window.location.href = "/";
    //   alert("Login successful");

      // Redirect to dashboard with auth data
      const token = res.data.token;
      const user = encodeURIComponent(JSON.stringify(res.data.user));
      window.location.href = `https://fintrack-dashboard-lcfc.onrender.com/?token=${token}&user=${user}`;
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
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
          />

          <input
            style={input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button style={btn}>Login</button>
        </form>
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
};

const btn = {
  width: "100%",
  padding: "12px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
};

export default Login;

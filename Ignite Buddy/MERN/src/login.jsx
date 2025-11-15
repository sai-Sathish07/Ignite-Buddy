import React, { useState } from "react";
import "./Form.css";

function Login({ setPage }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submitLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError("Please fill all fields");
      return;
    }

    // 🚀 Send login request to Express backend
    const res = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (data.success) {
      alert("Login Successful!");
      setPage("dashboard"); // go to dashboard after login
    } else {
      setError(data.message || "Invalid credentials");
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Login</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={submitLogin} className="form-box">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="form-input"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="form-input"
        />

        <button type="submit" className="form-btn">
          Login
        </button>
      </form>

      <div
        style={{
          marginTop: "10px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <button onClick={() => setPage("register")} className="form-btn">
          Register Now
        </button>

        <button onClick={() => setPage("dashboard")} className="back-btn">
          Back
        </button>
      </div>
    </div>
  );
}

export default Login;

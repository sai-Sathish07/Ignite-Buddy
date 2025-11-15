import React from "react";
import "./Form.css";

function Welcome({ user, setPage }) {
  return (
    <div className="form-container">
      <h1 className="welcome-title">Welcome, {user.username}!</h1>
      <button onClick={() => setPage("dashboard")} className="form-btn">Logout</button>
    </div>
  );
}

export default Welcome;

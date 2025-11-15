import React from "react"; 
import Slider from "./Slider";
import "./Home.css";

function Home({ setPage }) {
  return (
    <div className="home-container">
      <header className="home-header">
        <h1 className="home-title">IgniteBuddy</h1>

        <div className="home-buttons">
          <button className="home-btn" onClick={() => setPage("login")}>Login</button>
          <button className="home-btn" onClick={() => setPage("register")}>Register</button>
        </div>
      </header>

      <p className="home-quote">
       Find the best food, PGs, and more — rated by trainees, trusted by trainees!
      </p>

      <Slider />
    </div>
  );
}

export default Home;

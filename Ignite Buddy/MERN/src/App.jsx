import React, { useState } from "react";
import Home from "./Home";
import Login from "./login";
import Register from "./register";
import Welcome from "./welcome";

function App() {
  const [page, setPage] = useState("dashboard");
  const [user, setUser] = useState(null);

  const handleLogin = async (username, password) => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (data.success) {
      setUser(data.user);
      setPage("welcome");
    } else {
      alert("Invalid username or password");
    }
  };

  const handleRegister = async (newUser) => {
    const res = await fetch("http://localhost:5000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser)
    });

    const data = await res.json();

    if (data.success) {
      alert("Registered successfully!");
      setPage("login");
    } else {
      alert(data.message || "Registration failed");
    }
  };

  if (page === "dashboard") return <Home setPage={setPage} />;
  if (page === "login")
    return <Login setPage={setPage} handleLogin={handleLogin} />;
  if (page === "register")
    return <Register setPage={setPage} handleRegister={handleRegister} />;
  if (page === "welcome") return <Welcome user={user} setPage={setPage} />;

  return null;
}

export default App;

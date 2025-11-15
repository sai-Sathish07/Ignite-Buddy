const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔴 TEMPORARY STORAGE (not used once MongoDB starts)
let users = [];

// ----------------------------------------
// 🟢 AFTER MONGO TEAM IMPLEMENTS
// ----------------------------------------

// const mongoose = require("mongoose");

// mongoose.connect("mongodb://YOUR_MONGO_URL")
//   .then(() => console.log("MongoDB Connected"))
//   .catch(err => console.log(err));

// const User = require("./models/User");  //  Mongo team will give this file

app.get("/", (req, res) => {
  res.send("Backend running...");
});

// 🟦 REGISTER API
app.post("/api/register", async (req, res) => {
  try {
    const { username, empId, batch, password } = req.body;

    if (!username || !empId || !batch || !password) {
      return res.json({ success: false, message: "Missing fields" });
    }

    // 1) Check if username already exists
    const existingUser = await User.findOne({ username });

    if (existingUser) {
      return res.json({ success: false, message: "Username already taken" });
    }

    //  2) Save new user
    await User.create({ username, empId, batch, password });

    res.json({ success: true, message: "Registered successfully" });

  } catch (err) {
    console.log(err);
    res.json({ success: false, message: "Server error" });
  }
});


//  LOGIN API

app.post("/api/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.json({ success: false, message: "Missing fields" });
    }

    //  1) Find user
    const user = await User.findOne({ username });

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    //  2) Password check (simple)
    if (user.password !== password) {
      return res.json({ success: false, message: "Incorrect password" });
    }

    //  Login Success
    res.json({ success: true, message: "Logged in successfully" });

  } catch (err) {
    console.log(err);
    res.json({ success: false, message: "Server error" });
  }
});





app.listen(5000, () => console.log("Backend running on port 5000"));

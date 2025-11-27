const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Load existing data or empty array
let registrations = [];
const DATA_FILE = "data.json";

// Load previous data from file if exists
if (fs.existsSync(DATA_FILE)) {
    registrations = JSON.parse(fs.readFileSync(DATA_FILE));
}

// Save to file
function saveData() {
    fs.writeFileSync(DATA_FILE, JSON.stringify(registrations, null, 2));
}

// API: Save Registration
app.post("/register", (req, res) => {
    registrations.push(req.body);
    saveData();
    res.json({ message: "Saved successfully!" });
});

// API: Show All Registered Users
app.get("/registrations", (req, res) => {
    res.json(registrations);
});

// Start server
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔴 PASTE YOUR MONGODB URL HERE
mongoose.connect("mongodb+srv://prasannamuppidi23:db_password@cluster0.xxxxx.mongodb.net/classync")
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.log("❌ Error:", err));

// Schema
const timetableSchema = new mongoose.Schema({
    branch: String,
    section: String,
    timetable: Object
});

const Timetable = mongoose.model("timetables", timetableSchema);

// API
app.get("/timetable", async (req, res) => {
    const { branch, section } = req.query;

    try {
        const data = await Timetable.findOne({ branch, section });
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Server start
app.listen(5000, () => {
    console.log("🚀 Server running on http://localhost:5000");
});
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/portfolioDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
});

const Contact = mongoose.model("Contact", ContactSchema);

// Route (IMPORTANT)
app.post("/contact", async (req, res) => {
  try {
    const newData = new Contact(req.body);
    await newData.save();
    res.json({ message: "Message saved successfully ✅" });
  } catch (err) {
    res.status(500).json({ error: "Error saving data ❌" });
  }
});

// Start server (YOU WERE MISSING THIS)
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});
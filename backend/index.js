import express from "express";
import cors from "cors";
import { db } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Test DB connection
app.get("/api/users", (req, res) => {
  db.query("SELECT 'User1' as name UNION SELECT 'User2'", (err, results) => {
    if (err) return res.status(500).json({ error: err });

    res.json(results);
  });
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});

import express from "express";
import bcrypt from "bcryptjs";
import { db } from "../db.js";

const router = express.Router();

/* ======================
   REGISTER
====================== */
router.post("/register", async (req, res) => {
  const email = req.body.email?.trim();
  const password = req.body.password?.trim();

  if (!email || !password) {
    return res.status(400).json("Email and password are required");
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const q = "INSERT INTO users (email, password) VALUES (?, ?)";
    db.query(q, [email, hashedPassword], (err) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(409).json("Email already exists");
        }
        return res.status(500).json("Database error");
      }

      res.json("User registered successfully");
    });
  } catch (error) {
    res.status(500).json("Server error");
  }
});

/* ======================
   LOGIN
====================== */
router.post("/login", (req, res) => {
  const email = req.body.email?.trim();
  const password = req.body.password?.trim();

  if (!email || !password) {
    return res.status(400).json("Email and password are required");
  }

  const q = "SELECT * FROM users WHERE email = ?";
  db.query(q, [email], async (err, data) => {
    if (err) return res.status(500).json("Database error");

    if (data.length === 0) {
      return res.status(404).json("User not found");
    }

    const isMatch = await bcrypt.compare(password, data[0].password);
    if (!isMatch) {
      return res.status(401).json("Invalid email or password");
    }

    res.json("Login successful");
  });
});

/* ======================
   GET USERS (optional)
====================== */
router.get("/users", (req, res) => {
  const q = "SELECT id, email FROM users";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json("Database error");
    res.json(data);
  });
});

export default router;

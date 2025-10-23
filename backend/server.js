// backend/server.js
import express from "express";
import cors from "cors";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(cors());

const dbPromise = open({
  filename: path.join(__dirname, "menu.db"),
  driver: sqlite3.Database,
});

app.get("/api/cafes", async (req, res) => {
  const db = await dbPromise;
  const cafes = await db.all(`SELECT DISTINCT cafe FROM menu`);
  res.json(cafes.map((c) => c.cafe));
});

app.get("/api/menu", async (req, res) => {
  const db = await dbPromise;
  const { cafe } = req.query;
  if (!cafe) return res.status(400).json({ error: "Missing cafe parameter" });

  const rows = await db.all(`SELECT * FROM menu WHERE cafe = ?`, [cafe]);
  res.json(rows);
});

// Serve frontend for convenience
app.use(express.static(path.join(__dirname, "../frontend")));

app.listen(3000, () =>
  console.log("🚀 Server running at http://localhost:3000")
);

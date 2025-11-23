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
app.use(express.json()); // For parsing application/json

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

// Get all menu items for the admin page
app.get("/api/menu/all", async (req, res) => {
  const db = await dbPromise;
  const items = await db.all(`SELECT * FROM menu ORDER BY cafe, name`);
  res.json(items);
});

// Add a new menu item
app.post("/api/menu", async (req, res) => {
  const db = await dbPromise;
  const { cafe, category, name, price } = req.body;
  if (!cafe || !category || !name || price === undefined) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  const result = await db.run(
    `INSERT INTO menu (cafe, category, name, price) VALUES (?, ?, ?, ?)`,
    [cafe, category, name, price]
  );
  res.status(201).json({ id: result.lastID });
});

// Update a menu item
app.put("/api/menu/:id", async (req, res) => {
  const db = await dbPromise;
  const { cafe, category, name, price } = req.body;
  await db.run(
    `UPDATE menu SET cafe = ?, category = ?, name = ?, price = ? WHERE id = ?`,
    [cafe, category, name, price, req.params.id]
  );
  res.json({ message: "Updated successfully" });
});

// Delete a menu item
app.delete("/api/menu/:id", async (req, res) => {
  const db = await dbPromise;
  await db.run(`DELETE FROM menu WHERE id = ?`, [req.params.id]);
  res.status(204).send();
});

// Serve frontend for convenience
app.use(express.static(path.join(__dirname, "../frontend")));

app.listen(3000, () =>
  console.log("🚀 Server running at http://localhost:3000")
);

// backend/init_db.js
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const dbFile = path.join(__dirname, "menu.db");

(async () => {
  const db = await open({
    filename: dbFile,
    driver: sqlite3.Database,
  });

  await db.exec(`DROP TABLE IF EXISTS menu`);
  await db.exec(`
    CREATE TABLE menu (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      cafe TEXT,
      category TEXT,
      name TEXT,
      price REAL
    )
  `);

  const sampleData = [
    // Café A
    ["Cafe A", "Coffee", "Latte", 4.5],
    ["Cafe A", "Coffee", "Cappuccino", 4.8],
    ["Cafe A", "Dessert", "Cheesecake", 5.2],

    // Café B
    ["Cafe B", "Coffee", "Espresso", 3.8],
    ["Cafe B", "Dessert", "Brownie", 4.0],
    ["Cafe B", "Sandwich", "Ham & Cheese", 6.0],

    // Café C
    ["Cafe C", "Tea", "Green Tea", 3.5],
    ["Cafe C", "Tea", "Black Tea", 3.8],
    ["Cafe C", "Dessert", "Muffin", 4.2],
  ];

  for (const item of sampleData) {
    await db.run(
      `INSERT INTO menu (cafe, category, name, price) VALUES (?, ?, ?, ?)`,
      item
    );
  }

  console.log("✅ Database initialized with 3 cafés and sample data");
  await db.close();
})();

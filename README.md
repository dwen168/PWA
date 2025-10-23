# Café Menu (PWA) — Quick Start

# ☕ Café Menu PWA

A simple **Progressive Web App (PWA)** for displaying a café menu with categories, names, and prices.  
The app uses a **Node.js + Express** backend with a **SQLite** database,  
and a lightweight **HTML/CSS/JavaScript** frontend that can work offline.

---

## 🌟 Features

- Display café menu items (category, name, price)
- Filter menu by category
- Backend API with Express + SQLite
- Frontend PWA with offline caching (installable app)
- Simple, fast, and mobile-friendly

---

## 🧩 Tech Stack

| Layer | Technology |
|-------|-------------|
| Backend | Node.js, Express |
| Database | SQLite (via `sqlite3` + `sqlite`) |
| Frontend | HTML, CSS, JavaScript |
| PWA | Manifest + Service Worker |

---

## 🪄 Installation Guide

### 1. Clone the project
```bash
git clone https://github.com/yourusername/pwa.git
cd pwa

2. Install Node.js (if not installed)
brew install node

3. Install dependencies
npm install

This installs:

express

cors

sqlite3

sqlite

4. Initialize the database
node backend/init_db.js

5. Start the backend server
node backend/server.js

6. Open the app

Visit 👉 http://localhost:3000
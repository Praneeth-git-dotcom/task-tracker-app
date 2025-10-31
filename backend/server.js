// server.js
import express from "express";
import cors from "cors";
import Database from "better-sqlite3";
import tasksRouter from "./tasks.routes.js";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());


const db = new Database("tracker-app.db", { verbose: console.log });


db.prepare(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    priority TEXT CHECK(priority IN ('Low', 'Medium', 'High')) DEFAULT 'Low',
    due_date TEXT,
    status TEXT CHECK(status IN ('Open', 'In Progress', 'Done')) DEFAULT 'Open',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`).run();


app.use("/tasks", tasksRouter(db));


app.get("/", (req, res) => {
  res.send("✅ Task Tracker Backend is running!");
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

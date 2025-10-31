const express = require("express");
const router = express.Router();

module.exports = (db) => {

  // ==============================
  // POST /tasks → Create a new task
  // ==============================
  router.post("/", (req, res) => {
    const { title, description, priority, due_date, status } = req.body;

    if (!title || !priority || !due_date) {
      return res.status(400).json({ error: "Title, priority, and due_date are required." });
    }

    try {
      const stmt = db.prepare(`
        INSERT INTO tasks (title, description, priority, due_date, status)
        VALUES (?, ?, ?, ?, ?)
      `);
      const result = stmt.run(title, description || "", priority, due_date, status || "Open");

      res.status(201).json({ message: "Task created successfully", id: result.lastInsertRowid });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Database insertion failed." });
    }
  });

  // ==============================
  // GET /tasks → Fetch tasks (with filters/sorting)
  // ==============================
  router.get("/", (req, res) => {
    const { status, priority, sort } = req.query;

    let query = "SELECT * FROM tasks WHERE 1=1";
    const params = [];

    if (status) {
      query += " AND status = ?";
      params.push(status);
    }

    if (priority) {
      query += " AND priority = ?";
      params.push(priority);
    }

    if (sort === "due_date") {
      query += " ORDER BY due_date ASC";
    } else if (sort === "created_at") {
      query += " ORDER BY created_at DESC";
    }

    try {
      const stmt = db.prepare(query);
      const tasks = stmt.all(...params);
      res.json(tasks);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Failed to fetch tasks." });
    }
  });

  // ==============================
  // PATCH /tasks/:id → Update task
  // ==============================
  router.patch("/:id", (req, res) => {
    const { id } = req.params;
    const { status, priority } = req.body;

    if (!status && !priority) {
      return res.status(400).json({ error: "At least one field (status or priority) must be provided." });
    }

    let query = "UPDATE tasks SET";
    const params = [];
    const updates = [];

    if (status) {
      updates.push(" status = ?");
      params.push(status);
    }

    if (priority) {
      updates.push(" priority = ?");
      params.push(priority);
    }

    query += updates.join(",");
    query += " WHERE id = ?";
    params.push(id);

    try {
      const stmt = db.prepare(query);
      const result = stmt.run(...params);

      if (result.changes === 0) {
        return res.status(404).json({ error: "Task not found." });
      }

      res.json({ message: "Task updated successfully." });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Failed to update task." });
    }
  });

  // ==============================
  // GET /tasks/insights → Metrics + Summary
  // ==============================
  router.get("/insights", (req, res) => {
    try {
      const openCountStmt = db.prepare(`SELECT COUNT(*) AS openCount FROM tasks WHERE status = 'Open'`);
      const { openCount } = openCountStmt.get();

      const priorityCountsStmt = db.prepare(`
        SELECT priority, COUNT(*) AS count 
        FROM tasks 
        GROUP BY priority
      `);
      const priorityCounts = priorityCountsStmt.all();

      const dueSoonStmt = db.prepare(`
        SELECT COUNT(*) AS dueSoonCount 
        FROM tasks 
        WHERE DATE(due_date) BETWEEN DATE('now') AND DATE('now', '+3 day')
      `);
      const { dueSoonCount } = dueSoonStmt.get();

      const totalStmt = db.prepare(`SELECT COUNT(*) AS total FROM tasks`);
      const { total } = totalStmt.get();

      // ===== AI-like summary generation =====
      let summary = "";
      if (total === 0) {
        summary = "No tasks available. Everything looks clear!";
      } else {
        const highPriority = priorityCounts.find(p => p.priority === "High")?.count || 0;
        const mediumPriority = priorityCounts.find(p => p.priority === "Medium")?.count || 0;
        const lowPriority = priorityCounts.find(p => p.priority === "Low")?.count || 0;

        const highPercent = total > 0 ? Math.round((highPriority / total) * 100) : 0;

        if (highPercent >= 70) {
          summary += `⚠️ Most tasks (${highPercent}%) are High priority — focus on urgent ones. `;
        } else if (mediumPriority > highPriority) {
          summary += `🟡 You have more Medium priority tasks — plan steadily. `;
        } else {
          summary += `🟢 Task priorities look balanced. `;
        }

        if (dueSoonCount > 0) {
          summary += `⏰ ${dueSoonCount} task(s) due within 3 days — don’t miss deadlines! `;
        }

        if (openCount > 0) {
          summary += `📋 ${openCount} open task(s) still pending.`;
        }
      }

      res.json({
        metrics: {
          totalTasks: total,
          openTasks: openCount,
          priorityBreakdown: priorityCounts,
          dueSoonTasks: dueSoonCount,
        },
        summary,
      });
    } catch (err) {
      console.error("Error fetching insights:", err);
      res.status(500).json({ error: "Failed to fetch insights." });
    }
  });

  return router;
};

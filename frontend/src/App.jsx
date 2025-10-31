import React, { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import InsightsPanel from "./components/InsightsPanel"

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ status: "", priority: "", sort: "" });

  const fetchTasks = async () => {
    let url = "http://localhost:5000/tasks";
    const params = [];

    if (filters.status) params.push(`status=${filters.status}`);
    if (filters.priority) params.push(`priority=${filters.priority}`);
    if (filters.sort) params.push(`sort=${filters.sort}`);

    if (params.length > 0) url += "?" + params.join("&");

    const res = await fetch(url);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif", textAlign: "center" }}>
      <h1 style={{fontSize:"4rem"}}>🧩 Task Tracker</h1>
      <TaskForm onTaskAdded={fetchTasks} />

      <div style={{ margin: "1rem 0" }}>
        <label>Status: </label>
        <select onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          <option value="">All</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>

        <label style={{ marginLeft: "1rem" }}>Priority: </label>
        <select onChange={(e) => setFilters({ ...filters, priority: e.target.value })}>
          <option value="">All</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <label style={{ marginLeft: "1rem" }}>Sort by: </label>
        <select onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
          <option value="">None</option>
          <option value="due_date">Due Date</option>
          <option value="created_at">Created At</option>
        </select>
      </div>

      <TaskList tasks={tasks} onTaskUpdated={fetchTasks} />
      <InsightsPanel/>
    </div>
  );
}

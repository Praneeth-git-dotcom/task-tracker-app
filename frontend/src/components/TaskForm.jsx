import React, { useState } from "react";

export default function TaskForm({ onTaskAdded }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Low",
    due_date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setForm({ title: "", description: "", priority: "Low", due_date: "" });
      onTaskAdded();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row gap-3 md:gap-4 items-start md:items-center bg-white p-4 rounded-2xl shadow-md border border-gray-200"
    >
      <input
        type="text"
        name="title"
        placeholder="Task title"
        value={form.title}
        onChange={handleChange}
        required
        className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
      />

      <input
        type="text"
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
      />

      <select
        name="priority"
        value={form.priority}
        onChange={handleChange}
        className={`px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition ${
          form.priority === "High"
            ? "bg-red-50 text-red-600"
            : form.priority === "Medium"
            ? "bg-yellow-50 text-yellow-600"
            : "bg-green-50 text-green-600"
        }`}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <input
        type="date"
        name="due_date"
        value={form.due_date}
        onChange={handleChange}
        required
        className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
      />

      <button
        type="submit"
        className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-sm"
      >
        + Add Task
      </button>
    </form>
  );
}

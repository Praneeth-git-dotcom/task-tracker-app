# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# 📝 Task Tracker Application

A simple full-stack Task Tracker built with **React (frontend)** and **Node.js + Express + SQLite (backend)**.

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/task-tracker.git
cd task-tracker

2️⃣ Backend Setup


cd backend
npm install
Start the backend server:



npm start
By default, the backend runs at:

arduino
Copy code
http://localhost:5000


3️⃣ Frontend Setup

cd ../frontend
npm install
npm start
Frontend runs at:


http://localhost:3000
🧱 Tech Stack
Frontend: React, Styled-components, Fetch API
Backend: Node.js, Express.js, SQLite3
Database: Local SQLite database (task_tracker.db)

🧩 Features
Add, update, and delete tasks

Track task completion status

Persistent storage via SQLite

Modular and RESTful backend API

Clean UI with responsive design

⚙️ API Endpoints
Method	Endpoint	Description
GET	/tasks	Get all tasks
POST	/tasks	Add a new task
PATCH	/tasks/:id	Update task status
DELETE	/tasks/:id	Delete a task

📂 Folder Structure
pgsql
Copy code
task-tracker/
├── backend/
│   ├── server.js
│   ├── package.json
|   |──tasks.routes.js
│   └── tracker-app.db
├── frontend/
│   ├── src/
│   ├── package.json
│   └── public/
└── README.md
```

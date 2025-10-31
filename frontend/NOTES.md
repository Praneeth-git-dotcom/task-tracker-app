## 1️⃣ Database Choice

I selected **SQLite** because:

- It is lightweight and requires no external server setup.
- Ideal for small, self-contained applications.
- Data is stored locally in a single `.db` file, making it portable and easy to submit.

---

## 2️⃣ Schema Design

The database uses a single `tasks` table:

| Column | Type                  | Description                            |
| ------ | --------------------- | -------------------------------------- |
| id     | INTEGER (Primary Key) | Auto-incremented unique ID             |
| title  | TEXT                  | Task description                       |
| status | TEXT                  | Task status (`pending` or `completed`) |

---

## 3️⃣ API Logic

I followed **RESTful API design** principles:

- **GET /tasks** → Fetch all tasks
- **POST /tasks** → Add new task
- **PATCH /tasks/:id** → Update task status
- **DELETE /tasks/:id** → Delete task

The routes are defined under `src/routes/` and connected to logic in `src/services/`.

---

## 4️⃣ Key Implementation Decisions

- Backend structured for scalability using modular folders (`routes`, `services`, `db`).
- SQLite chosen for easy testing and submission without extra setup.
- API responses formatted as JSON for easy frontend integration.
- Used `fetch` in React to communicate with backend.

---

## 5️⃣ Smart Insights

- Tasks update in real-time using React state.
- Express handles CRUD operations cleanly with async database calls.
- The project can be easily extended to support due dates, priority, or user authentication.

---

## 6️⃣ Challenges & Learnings

- Debugging async issues in Express when updating SQLite data.
- Managing reactivity in React when backend data changes.
- Understanding REST architecture and clean folder organization.

---

🗓️ _Prepared by:_ **Eagala Praneeth**  
📅 _Date:_ 31 October 2025

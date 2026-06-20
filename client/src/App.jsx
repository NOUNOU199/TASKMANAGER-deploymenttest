import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "";
console.log("API_URL =", API_URL);

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchTasks() {
    try {
      const response = await fetch(`${API_URL}/api/tasks`);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    }
  }

  async function createTask(event) {
    event.preventDefault();

    if (!title.trim()) return;

    setLoading(true);

    try {
      await fetch(`${API_URL}/api/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title }),
      });

      setTitle("");
      await fetchTasks();
    } catch (error) {
      console.error("Failed to create task:", error);
    } finally {
      setLoading(false);
    }
  }

  async function toggleTask(id) {
    try {
      await fetch(`${API_URL}/api/tasks/${id}/toggle`, {
        method: "PATCH",
      });

      await fetchTasks();
    } catch (error) {
      console.error("Failed to toggle task:", error);
    }
  }

  async function deleteTask(id) {
    try {
      await fetch(`${API_URL}/api/tasks/${id}`, {
        method: "DELETE",
      });

      await fetchTasks();
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <main className="page">
      <section className="card">
        <p className="eyebrow">Fullstack Demo</p>

        <h1>Tasks App</h1>

        <p className="subtitle">
          React frontend, Express backend, and PostgreSQL database.
        </p>

        <form onSubmit={createTask} className="form">
          <input
            type="text"
            placeholder="Example: Deploy project"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Task"}
          </button>
        </form>

        <div className="tasks">
          {tasks.length === 0 ? (
            <p className="empty">No tasks yet. Add your first task.</p>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className="task">
                <button
                  className={task.completed ? "check done" : "check"}
                  onClick={() => toggleTask(task.id)}
                >
                  {task.completed ? "✓" : ""}
                </button>

                <span className={task.completed ? "doneText" : ""}>
                  {task.title}
                </span>

                <button
                  className="delete"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

export default App;

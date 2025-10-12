"use client";
import React, { useState, useEffect } from "react";
import "./todo.css"; // make sure this file is in the same folder

export default function Page() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [tasks, setTasks] = useState([]);

  // Load tasks from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("todoTasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add new task
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim()) {
      alert("Please fill both fields!");
      return;
    }

    const newTask = {
      id: Date.now(),
      title,
      desc,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setTitle("");
    setDesc("");
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Mark as done / undo
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="todo-container">
      <header className="todo-header">
        <h1>📝 My Todo List</h1>
        <p>Plan your day, stay organized, and never forget anything!</p>
      </header>

      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter task description..."
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <button type="submit">➕ Add Task</button>
      </form>

      <section className="task-section">
        {tasks.length === 0 ? (
          <p className="no-task">✨ Start by adding your first task!</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className={`task-card ${task.completed ? "completed" : ""}`}
            >
              <div className="task-info">
                <h2>{task.title}</h2>
                <p>{task.desc}</p>
              </div>
              <div className="task-buttons">
                <button
                  className="done-btn"
                  onClick={() => toggleTask(task.id)}
                >
                  {task.completed ? "Undo" : "Done"}
                </button>
                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

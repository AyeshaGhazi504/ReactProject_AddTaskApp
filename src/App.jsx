
import { useState } from "react";
import "./App.css";

function App() {

  // Store tasks
  const [tasks, setTasks] = useState([]);

  // Store input values
  const [taskName, setTaskName] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [search, setSearch] = useState("");

  // Add a new task
  function addTask(e) {
    e.preventDefault();

    if (taskName.trim() === "") {
      alert("Please enter a task");
      return;
    }

    const newTask = {
      id: Date.now(),
      name: taskName,
      priority: priority,
      completed: false
    };

    setTasks([...tasks, newTask]);

    setTaskName("");
    setPriority("Medium");
  }

  // Complete or uncomplete a task
  function completeTask(id) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, completed: !task.completed };
      }

      return task;
    });

    setTasks(updatedTasks);
  }

  // Delete a task
  function deleteTask(id) {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  }

  // Edit a task
  function editTask(id) {
    const newName = prompt("Enter updated task name:");

    if (newName && newName.trim() !== "") {
      const updatedTasks = tasks.map((task) => {
        if (task.id === id) {
          return { ...task, name: newName };
        }

        return task;
      });

      setTasks(updatedTasks);
    }
  }

  // Search tasks
  const filteredTasks = tasks.filter((task) =>
    task.name.toLowerCase().includes(search.toLowerCase())
  );

  // Dashboard calculations
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  return (
    <div>

      {/* Header */}
      <header className="header">

        <h2>TaskFlow</h2>

        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#add-task">Add Task</a>
          <a href="#my-tasks">My Tasks</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

      </header>


      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">

          <h1>Manage Your Tasks Easily!</h1>

          <p>
            Organize your daily activities, complete your tasks
            and achieve your goals with TaskFlow.
          </p>

          <a href="#add-task" className="hero-btn">
            Get Started
          </a>

        </div>

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=700"
            alt="Task planning"
          />

        </div>

      </section>


      {/* Dashboard */}
      <section id="dashboard" className="dashboard">

        <h2>My Dashboard</h2>

        <div className="dashboard-cards">

          <div className="card">
            <h3>Total Tasks</h3>
            <p>{totalTasks}</p>
          </div>

          <div className="card">
            <h3>Completed</h3>
            <p>{completedTasks}</p>
          </div>

          <div className="card">
            <h3>Pending</h3>
            <p>{pendingTasks}</p>
          </div>

        </div>

      </section>


      {/* Add Task */}
      <section id="add-task" className="add-section">

        <h2>Add New Task</h2>

        <form onSubmit={addTask}>

          <input
            type="text"
            placeholder="Enter your task"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <button type="submit">Add Task</button>

        </form>

      </section>


      {/* My Tasks */}
      <section id="my-tasks" className="tasks-section">

        <h2>My Tasks</h2>

        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search"
        />

        <div className="task-list">

          {filteredTasks.length === 0 ? (
            <p>No tasks found.</p>
          ) : (

            filteredTasks.map((task) => (

              <div className="task-card" key={task.id}>

                <div>
                  <h3 className={task.completed ? "completed" : ""}>
                    {task.name}
                  </h3>

                  <p>Priority: {task.priority}</p>

                  <p>
                    Status: {task.completed ? "Completed" : "Pending"}
                  </p>
                </div>

                <div className="task-buttons">

                  <button onClick={() => completeTask(task.id)}>
                    {task.completed ? "Undo" : "Complete"}
                  </button>

                  <button onClick={() => editTask(task.id)}>
                    Edit
                  </button>

                  <button onClick={() => deleteTask(task.id)}>
                    Delete
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

      </section>


      {/* About */}
      <section id="about" className="info-section">

        <h2>About TaskFlow</h2>

        <p>
          TaskFlow is a simple task management website that
          helps users organize their daily work and track progress.
        </p>

      </section>


      {/* Contact */}
      <section id="contact" className="info-section">

        <h2>Contact Us</h2>

        <p>Email: taskflow@example.com</p>

      </section>


      {/* Footer */}
      <footer>
        <p>© 2026 TaskFlow. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;

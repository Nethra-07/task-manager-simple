import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task.trim()) return;

    setTasks([
      ...tasks,
      {
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];

    updatedTasks[index].completed =
      !updatedTasks[index].completed;

    setTasks(updatedTasks);
  };
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;
  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h1>Task Manager Dashboard</h1>
      <div
  style={{
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  }}
>
  <div className="dashboard-card">
    <h3>Total</h3>
    <p>{totalTasks}</p>
  </div>

  <div className="dashboard-card">
    <h3>Completed</h3>
    <p>{completedTasks}</p>
  </div>

  <div className="dashboard-card">
    <h3>Pending</h3>
    <p>{pendingTasks}</p>
  </div>
</div>
    

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        style={{ padding: "8px", width: "70%" }}
      />

      <button
        onClick={addTask}
        style={{ padding: "8px", marginLeft: "10px" }}
      >
        Add Task
      </button>

      <ul>
        {tasks.map((item, index) => (
          <li key={index} style={{ marginTop: "10px" }}>
            <span
              style={{
                textDecoration: item.completed
                  ? "line-through"
                  : "none",
              }}
            >
              {item.text}
            </span>

            <button
              onClick={() => toggleComplete(index)}
              style={{ marginLeft: "10px" }}
            >
              {item.completed ? "Undo" : "Complete"}
            </button>

            <button
              onClick={() => deleteTask(index)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
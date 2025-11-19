import { useState, useEffect } from "react";
import "./App.css";
import NavBar from "./pages/NavBar";

export default function App() {
  // create a state variable for each input field
  const [taskTitle, setTaskTitle] = useState("");
  const [date, setDate] = useState("");
  const [details, setDetails] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null); // null = creating new

  // load saved tasks on mount
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(stored);
  }, []);

  // this handles the form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    const taskData = { taskTitle, date, details };

    if (taskTitle === "") {
      alert("Task Title is required.");
      return;
    }
    if (date === "") {
      alert("Date is required.");
      return;
    }
    if (details === "") {
      alert("Details are required.");
      return;
    }

    if (editingIndex === null) {
      // add new
      const updated = [...tasks, taskData];
      setTasks(updated);
      localStorage.setItem("tasks", JSON.stringify(updated));
      console.log("Saved:", taskData);
    } else {
      // update existing
      const updated = [...tasks];
      updated[editingIndex] = taskData;
      setTasks(updated);
      localStorage.setItem("tasks", JSON.stringify(updated));
      console.log("Updated index", editingIndex, taskData);
      setEditingIndex(null);
    }

    setTaskTitle("");
    setDate("");
    setDetails("");
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
    // if we deleted the item currently being edited, cancel edit
    if (editingIndex === index) {
      handleCancel();
    } else if (editingIndex != null && index < editingIndex) {
      // adjust editingIndex if an earlier item was removed
      setEditingIndex((prev) => (prev != null ? prev - 1 : prev));
    }
  };

  const startEdit = (index) => {
    const t = tasks[index];
    setTaskTitle(t.taskTitle || "");
    setDate(t.date || "");
    setDetails(t.details || "");
    setEditingIndex(index);
    // scroll to form (optional)
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => {
    setEditingIndex(null);
    setTaskTitle("");
    setDate("");
    setDetails("");
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans relative">
      <NavBar /> {/* <-- top design / blue bar is here */}
      <div className="w-full max-w-md mx-auto py-12">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-8 w-full"
        >
          <input
            type="text"
            placeholder="Task Title"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            name="title"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            name="date"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />

          <textarea
            placeholder="Details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            name="details"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24 mb-6 resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
          ></textarea>

          {/* simplified: single submit button (shows Update when editing) */}
          <button
            className="w-full bg-blue-500 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors"
            type="submit"
          >
            {editingIndex === null ? "Add Task" : "Update Task"}
          </button>
        </form>
      </div>
    </div>
  );
}

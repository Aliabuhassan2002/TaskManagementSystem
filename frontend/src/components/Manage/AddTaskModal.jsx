import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import ReactDOM from "react-dom";

const priorityOptions = [
  { value: "low", label: "Low", color: "#5D9C59" },
  { value: "medium", label: "Medium", color: "#E9B824" },
  { value: "high", label: "High", color: "#C46B6B" },
];

// Modal Portal
const ModalPortal = ({ children }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let root = document.getElementById("modal-root");
    if (!root) {
      root = document.createElement("div");
      root.id = "modal-root";
      document.body.appendChild(root);
    }
    setMounted(true);
  }, []);

  if (!mounted) return null;
  const modalRoot = document.getElementById("modal-root");
  return ReactDOM.createPortal(children, modalRoot);
};

// Add Task Modal
const AddTaskModal = ({ isOpen, onClose, onAddTask }) => {
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    status: "todo",
    dueDate: "",
    priority: "medium",
  });

  const firstInputRef = useRef(null);

  // Lock scroll + auto focus
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      if (firstInputRef.current) {
        setTimeout(() => firstInputRef.current.focus(), 0);
      }
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Close on ESC
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    if (isOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTask.title.trim() === "") return;

    const task = {
      id: Date.now().toString(),
      ...newTask,
    };

    onAddTask(task);

    setNewTask({
      title: "",
      description: "",
      status: "todo",
      dueDate: "",
      priority: "medium",
    });

    onClose();
  };

  if (!isOpen) return null;

  return (
    <ModalPortal>
      <div
        className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.18 }}
          className="bg-white p-6 rounded-lg shadow-md max-w-md w-full max-h-[90vh] overflow-y-auto"
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold" style={{ color: "#222832" }}>
              Add New Task
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-xl"
              aria-label="Close"
            >
              &times;
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title */}
            <div>
              <label
                className="block text-sm font-medium mb-1"
                style={{ color: "#222832" }}
              >
                Title *
              </label>
              <input
                ref={firstInputRef}
                type="text"
                value={newTask.title}
                onChange={(e) =>
                  setNewTask({ ...newTask, title: e.target.value })
                }
                className="w-full p-2 border rounded focus:outline-none focus:ring-2"
                style={{ borderColor: "#948979" }}
                required
              />
            </div>

            {/* Description */}
            <div>
              <label
                className="block text-sm font-medium mb-1"
                style={{ color: "#222832" }}
              >
                Description
              </label>
              <textarea
                value={newTask.description}
                onChange={(e) =>
                  setNewTask({ ...newTask, description: e.target.value })
                }
                className="w-full p-2 border rounded focus:outline-none focus:ring-2"
                style={{ borderColor: "#948979" }}
                rows="3"
              />
            </div>

            {/* Status + Priority */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-sm font-medium mb-1"
                  style={{ color: "#222832" }}
                >
                  Status
                </label>
                <select
                  value={newTask.status}
                  onChange={(e) =>
                    setNewTask({ ...newTask, status: e.target.value })
                  }
                  className="w-full p-2 border rounded focus:outline-none focus:ring-2"
                  style={{ borderColor: "#948979" }}
                >
                  <option value="todo">To Do</option>
                  <option value="doing">Doing</option>
                  <option value="done">Done</option>
                </select>
              </div>

              <div>
                <label
                  className="block text-sm font-medium mb-1"
                  style={{ color: "#222832" }}
                >
                  Priority
                </label>
                <select
                  value={newTask.priority}
                  onChange={(e) =>
                    setNewTask({ ...newTask, priority: e.target.value })
                  }
                  className="w-full p-2 border rounded focus:outline-none focus:ring-2"
                  style={{ borderColor: "#948979" }}
                >
                  {priorityOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Due Date */}
            <div>
              <label
                className="block text-sm font-medium mb-1"
                style={{ color: "#222832" }}
              >
                Due Date
              </label>
              <input
                type="date"
                value={newTask.dueDate}
                onChange={(e) =>
                  setNewTask({ ...newTask, dueDate: e.target.value })
                }
                className="w-full p-2 border rounded focus:outline-none focus:ring-2"
                style={{ borderColor: "#948979" }}
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end space-x-2 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded border hover:bg-gray-100 transition-colors"
                style={{ borderColor: "#948979", color: "#222832" }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded text-white font-medium hover:opacity-90 transition-opacity"
                style={{ backgroundColor: "#948979" }}
              >
                Add Task
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </ModalPortal>
  );
};

export default AddTaskModal;

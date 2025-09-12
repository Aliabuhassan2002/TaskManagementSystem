import React from "react";

const TaskCard = ({
  task,
  editingTask,
  setEditingTask,
  saveEdit,
  cancelEdit,
  deleteTask,
  handleStatusChange,
  handlePriorityChange,
  priorityOptions,
  getPriorityColor,
  columnColor,
}) => {
  return (
    <div
      className="p-4 rounded-lg border relative mb-4"
      style={{
        borderColor: columnColor,
        backgroundColor: "#f9fafb",
      }}
    >
      {editingTask && editingTask.id === task.id ? (
        /* Edit Mode */
        <div className="space-y-3">
          <input
            type="text"
            value={editingTask.title}
            onChange={(e) =>
              setEditingTask({ ...editingTask, title: e.target.value })
            }
            className="w-full p-2 border rounded focus:outline-none focus:ring-2"
            style={{ borderColor: "#948979" }}
          />
          <textarea
            value={editingTask.description}
            onChange={(e) =>
              setEditingTask({ ...editingTask, description: e.target.value })
            }
            className="w-full p-2 border rounded focus:outline-none focus:ring-2"
            style={{ borderColor: "#948979" }}
            rows="3"
          />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                className="block text-sm font-medium mb-1"
                style={{ color: "#222832" }}
              >
                Status
              </label>
              <select
                value={editingTask.status}
                onChange={(e) =>
                  setEditingTask({ ...editingTask, status: e.target.value })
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
                value={editingTask.priority}
                onChange={(e) =>
                  setEditingTask({ ...editingTask, priority: e.target.value })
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

          <div>
            <label
              className="block text-sm font-medium mb-1"
              style={{ color: "#222832" }}
            >
              Due Date
            </label>
            <input
              type="date"
              value={editingTask.dueDate}
              onChange={(e) =>
                setEditingTask({ ...editingTask, dueDate: e.target.value })
              }
              className="w-full p-2 border rounded focus:outline-none focus:ring-2"
              style={{ borderColor: "#948979" }}
            />
          </div>

          <div className="flex justify-end space-x-2">
            <button
              onClick={cancelEdit}
              className="px-3 py-1 rounded border hover:bg-gray-100 transition-colors"
              style={{ borderColor: "#948979", color: "#222832" }}
            >
              Cancel
            </button>
            <button
              onClick={saveEdit}
              className="px-3 py-1 rounded text-white hover:opacity-90 transition-opacity"
              style={{ backgroundColor: "#948979" }}
            >
              Save
            </button>
          </div>
        </div>
      ) : (
        /* View Mode */
        <>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-medium" style={{ color: "#222832" }}>
              {task.title}
            </h3>
            <span
              className="text-xs px-2 py-1 rounded-full text-white"
              style={{
                backgroundColor: getPriorityColor(task.priority),
              }}
            >
              {task.priority}
            </span>
          </div>

          <p className="text-gray-600 mt-2">{task.description}</p>

          {task.dueDate && (
            <p className="text-sm mt-2" style={{ color: "#948979" }}>
              <i className="far fa-calendar-alt mr-2"></i>
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </p>
          )}

          <div className="mt-4 grid grid-cols-2 gap-2">
            <div>
              <label
                className="block text-sm font-medium mb-1"
                style={{ color: "#222832" }}
              >
                Status
              </label>
              <select
                value={task.status}
                onChange={(e) => handleStatusChange(task.id, e.target.value)}
                className="w-full p-2 border rounded focus:outline-none focus:ring-2 text-sm"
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
                value={task.priority}
                onChange={(e) => handlePriorityChange(task.id, e.target.value)}
                className="w-full p-2 border rounded focus:outline-none focus:ring-2 text-sm"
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

          <div className="flex justify-end space-x-2 mt-4">
            <button
              onClick={() => setEditingTask(task)}
              className="px-3 py-1 rounded text-white text-sm hover:opacity-90 transition-opacity"
              style={{ backgroundColor: "#948979" }}
            >
              <i className="fas fa-edit mr-1"></i> Edit
            </button>
            <button
              onClick={() => deleteTask(task.id)}
              className="px-3 py-1 rounded border text-sm hover:bg-red-50 transition-colors"
              style={{ borderColor: "#dc2626", color: "#dc2626" }}
            >
              <i className="fas fa-trash mr-1"></i> Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskCard;

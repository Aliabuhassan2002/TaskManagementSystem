const express = require("express");
const router = express.Router();
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  updateTaskStatus,
  updateTaskPriority,
  deleteTask,
  getTaskStats,
} = require("../controllers/taskController");
const { protect } = require("../middlewares/auth");

// All routes are protected
router.use(protect);

// Task routes
router.get("/", getTasks);
router.get("/stats", getTaskStats);
router.get("/:id", getTask);
router.post("/", createTask);
router.put("/:id", updateTask);
router.patch("/:id/status", updateTaskStatus);
router.patch("/:id/priority", updateTaskPriority);
router.delete("/:id", deleteTask);

module.exports = router;

// import React, { useState, useEffect, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import ReactDOM from "react-dom";

// // Sample initial tasks
// const initialTasks = [
//   {
//     id: "1",
//     title: "Design Homepage",
//     description: "Create UI design for the homepage",
//     status: "todo",
//     dueDate: "2023-06-15",
//     priority: "high",
//   },
//   {
//     id: "2",
//     title: "Implement Backend",
//     description: "Develop API endpoints for user management",
//     status: "doing",
//     dueDate: "2023-06-20",
//     priority: "medium",
//   },
//   {
//     id: "3",
//     title: "Write Documentation",
//     description: "Prepare user guide and API documentation",
//     status: "done",
//     dueDate: "2023-06-10",
//     priority: "low",
//   },
//   {
//     id: "4",
//     title: "Testing",
//     description: "Perform unit and integration testing",
//     status: "todo",
//     dueDate: "2023-06-25",
//     priority: "high",
//   },
// ];

// // Priority options with colors
// const priorityOptions = [
//   { value: "low", label: "Low", color: "#5D9C59" },
//   { value: "medium", label: "Medium", color: "#E9B824" },
//   { value: "high", label: "High", color: "#C46B6B" },
// ];

// // Modal portal that ensures modal-root exists
// const ModalPortal = ({ children }) => {
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     let root = document.getElementById("modal-root");
//     if (!root) {
//       root = document.createElement("div");
//       root.id = "modal-root";
//       document.body.appendChild(root);
//     }
//     setMounted(true);
//   }, []);

//   if (!mounted) return null;
//   const modalRoot = document.getElementById("modal-root");
//   return ReactDOM.createPortal(children, modalRoot);
// };

// // Add Task Modal Component
// const AddTaskModal = ({ isOpen, onClose, onAddTask }) => {
//   const [newTask, setNewTask] = useState({
//     title: "",
//     description: "",
//     status: "todo",
//     dueDate: "",
//     priority: "medium",
//   });

//   const firstInputRef = useRef(null);

//   // lock scroll + focus input + escape key
//   useEffect(() => {
//     if (isOpen) {
//       document.body.style.overflow = "hidden";
//       if (firstInputRef.current) {
//         // small timeout to ensure element is focusable after mount
//         setTimeout(() => firstInputRef.current.focus(), 0);
//       }
//     }
//     return () => {
//       document.body.style.overflow = "unset";
//     };
//   }, [isOpen]);

//   useEffect(() => {
//     const onKey = (e) => {
//       if (e.key === "Escape" && isOpen) onClose();
//     };
//     if (isOpen) document.addEventListener("keydown", onKey);
//     return () => document.removeEventListener("keydown", onKey);
//   }, [isOpen, onClose]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (newTask.title.trim() === "") return;

//     const task = {
//       id: Date.now().toString(),
//       ...newTask,
//     };

//     onAddTask(task);

//     setNewTask({
//       title: "",
//       description: "",
//       status: "todo",
//       dueDate: "",
//       priority: "medium",
//     });

//     onClose();
//   };

//   if (!isOpen) return null;

//   // overlay onMouseDown approach: if user clicks the overlay (target === currentTarget) close
//   return (
//     <ModalPortal>
//       <div
//         className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50"
//         onMouseDown={(e) => {
//           if (e.target === e.currentTarget) onClose();
//         }}
//       >
//         <motion.div
//           initial={{ opacity: 0, scale: 0.92 }}
//           animate={{ opacity: 1, scale: 1 }}
//           exit={{ opacity: 0, scale: 0.92 }}
//           transition={{ duration: 0.18 }}
//           className="bg-white p-6 rounded-lg shadow-md max-w-md w-full max-h-[90vh] overflow-y-auto"
//         >
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-xl font-semibold" style={{ color: "#222832" }}>
//               Add New Task
//             </h2>
//             <button
//               onClick={onClose}
//               className="text-gray-500 hover:text-gray-700 text-xl"
//               aria-label="Close"
//             >
//               &times;
//             </button>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div>
//               <label
//                 className="block text-sm font-medium mb-1"
//                 style={{ color: "#222832" }}
//               >
//                 Title *
//               </label>
//               <input
//                 ref={firstInputRef}
//                 type="text"
//                 value={newTask.title}
//                 onChange={(e) =>
//                   setNewTask({ ...newTask, title: e.target.value })
//                 }
//                 className="w-full p-2 border rounded focus:outline-none focus:ring-2"
//                 style={{ borderColor: "#948979" }}
//                 required
//               />
//             </div>

//             <div>
//               <label
//                 className="block text-sm font-medium mb-1"
//                 style={{ color: "#222832" }}
//               >
//                 Description
//               </label>
//               <textarea
//                 value={newTask.description}
//                 onChange={(e) =>
//                   setNewTask({ ...newTask, description: e.target.value })
//                 }
//                 className="w-full p-2 border rounded focus:outline-none focus:ring-2"
//                 style={{ borderColor: "#948979" }}
//                 rows="3"
//               />
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label
//                   className="block text-sm font-medium mb-1"
//                   style={{ color: "#222832" }}
//                 >
//                   Status
//                 </label>
//                 <select
//                   value={newTask.status}
//                   onChange={(e) =>
//                     setNewTask({ ...newTask, status: e.target.value })
//                   }
//                   className="w-full p-2 border rounded focus:outline-none focus:ring-2"
//                   style={{ borderColor: "#948979" }}
//                 >
//                   <option value="todo">To Do</option>
//                   <option value="doing">Doing</option>
//                   <option value="done">Done</option>
//                 </select>
//               </div>

//               <div>
//                 <label
//                   className="block text-sm font-medium mb-1"
//                   style={{ color: "#222832" }}
//                 >
//                   Priority
//                 </label>
//                 <select
//                   value={newTask.priority}
//                   onChange={(e) =>
//                     setNewTask({ ...newTask, priority: e.target.value })
//                   }
//                   className="w-full p-2 border rounded focus:outline-none focus:ring-2"
//                   style={{ borderColor: "#948979" }}
//                 >
//                   {priorityOptions.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <div>
//               <label
//                 className="block text-sm font-medium mb-1"
//                 style={{ color: "#222832" }}
//               >
//                 Due Date
//               </label>
//               <input
//                 type="date"
//                 value={newTask.dueDate}
//                 onChange={(e) =>
//                   setNewTask({ ...newTask, dueDate: e.target.value })
//                 }
//                 className="w-full p-2 border rounded focus:outline-none focus:ring-2"
//                 style={{ borderColor: "#948979" }}
//               />
//             </div>

//             <div className="flex justify-end space-x-2 pt-4">
//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="px-4 py-2 rounded border hover:bg-gray-100 transition-colors"
//                 style={{ borderColor: "#948979", color: "#222832" }}
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="px-4 py-2 rounded text-white font-medium hover:opacity-90 transition-opacity"
//                 style={{ backgroundColor: "#948979" }}
//               >
//                 Add Task
//               </button>
//             </div>
//           </form>
//         </motion.div>
//       </div>
//     </ModalPortal>
//   );
// };

// // Main Component
// const Manage = () => {
//   const [tasks, setTasks] = useState(initialTasks);
//   const [filter, setFilter] = useState({
//     status: "all",
//     priority: "all",
//     search: "",
//   });
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingTask, setEditingTask] = useState(null);

//   // Add a new task (functional update to avoid stale closure)
//   const addTask = (task) => {
//     setTasks((prev) => [...prev, task]);
//   };

//   // Update a task
//   const updateTask = (taskId, updates) => {
//     setTasks((prev) =>
//       prev.map((task) => (task.id === taskId ? { ...task, ...updates } : task))
//     );
//   };

//   // Delete a task
//   const deleteTask = (taskId) => {
//     setTasks((prev) => prev.filter((task) => task.id !== taskId));
//   };

//   // Start editing a task
//   const startEditing = (task) => {
//     setEditingTask({ ...task });
//   };

//   // Save edited task
//   const saveEdit = () => {
//     if (editingTask) {
//       updateTask(editingTask.id, editingTask);
//       setEditingTask(null);
//     }
//   };

//   // Cancel editing
//   const cancelEdit = () => {
//     setEditingTask(null);
//   };

//   // Handle status change via select dropdown
//   const handleStatusChange = (taskId, newStatus) => {
//     updateTask(taskId, { status: newStatus });
//   };

//   // Handle priority change
//   const handlePriorityChange = (taskId, newPriority) => {
//     updateTask(taskId, { priority: newPriority });
//   };

//   // Filter tasks based on selected filters
//   const filteredTasks = tasks.filter((task) => {
//     // Status filter
//     if (filter.status !== "all" && task.status !== filter.status) return false;

//     // Priority filter
//     if (filter.priority !== "all" && task.priority !== filter.priority)
//       return false;

//     // Search filter
//     if (
//       filter.search &&
//       !task.title.toLowerCase().includes(filter.search.toLowerCase()) &&
//       !task.description.toLowerCase().includes(filter.search.toLowerCase())
//     )
//       return false;

//     return true;
//   });

//   // Group tasks by status
//   const tasksByStatus = {
//     todo: filteredTasks.filter((task) => task.status === "todo"),
//     doing: filteredTasks.filter((task) => task.status === "doing"),
//     done: filteredTasks.filter((task) => task.status === "done"),
//   };

//   // Status columns configuration
//   const statusColumns = [
//     { id: "todo", title: "To Do", color: "#948979" },
//     { id: "doing", title: "Doing", color: "#E9B824" },
//     { id: "done", title: "Done", color: "#5D9C59" },
//   ];

//   // Get priority color
//   const getPriorityColor = (priority) => {
//     const option = priorityOptions.find((opt) => opt.value === priority);
//     return option ? option.color : "#948979";
//   };

//   return (
//     <div className="min-h-screen p-6" style={{ backgroundColor: "#222832" }}>
//       <motion.h1
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="text-4xl font-bold mb-8 text-center pt-6"
//         style={{ color: "#948979" }}
//       >
//         Task Manager
//       </motion.h1>

//       {/* Header with Add Button */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: 0.2 }}
//         className="flex justify-between items-center mb-8 max-w-6xl mx-auto"
//       >
//         <div className="flex-1 max-w-md">
//           <div className="relative">
//             <input
//               type="text"
//               placeholder="Search tasks..."
//               value={filter.search}
//               onChange={(e) => setFilter({ ...filter, search: e.target.value })}
//               className="w-full p-3 pl-10 border rounded focus:outline-none focus:ring-2"
//               style={{ borderColor: "#948979" }}
//             />
//             <span className="absolute left-3 top-3 text-gray-400">
//               <i className="fas fa-search"></i>
//             </span>
//           </div>
//         </div>
//         <button
//           onClick={() => setIsModalOpen(true)}
//           className="ml-4 px-6 py-3 rounded text-white font-medium hover:opacity-90 transition-opacity flex items-center"
//           style={{ backgroundColor: "#948979" }}
//         >
//           <i className="fas fa-plus mr-2"></i> Add Task
//         </button>
//       </motion.div>

//       {/* Filter Options */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: 0.3 }}
//         className="bg-white p-4 rounded-lg shadow-md mb-8 max-w-6xl mx-auto"
//       >
//         <div className="flex flex-wrap gap-4">
//           <div>
//             <label
//               className="block text-sm font-medium mb-1"
//               style={{ color: "#222832" }}
//             >
//               Status
//             </label>
//             <select
//               value={filter.status}
//               onChange={(e) => setFilter({ ...filter, status: e.target.value })}
//               className="p-2 border rounded focus:outline-none focus:ring-2"
//               style={{ borderColor: "#948979" }}
//             >
//               <option value="all">All Statuses</option>
//               <option value="todo">To Do</option>
//               <option value="doing">Doing</option>
//               <option value="done">Done</option>
//             </select>
//           </div>

//           <div>
//             <label
//               className="block text-sm font-medium mb-1"
//               style={{ color: "#222832" }}
//             >
//               Priority
//             </label>
//             <select
//               value={filter.priority}
//               onChange={(e) =>
//                 setFilter({ ...filter, priority: e.target.value })
//               }
//               className="p-2 border rounded focus:outline-none focus:ring-2"
//               style={{ borderColor: "#948979" }}
//             >
//               <option value="all">All Priorities</option>
//               {priorityOptions.map((option) => (
//                 <option key={option.value} value={option.value}>
//                   {option.label}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="flex items-end">
//             <button
//               onClick={() =>
//                 setFilter({ status: "all", priority: "all", search: "" })
//               }
//               className="px-4 py-2 rounded border hover:bg-gray-100 transition-colors"
//               style={{ borderColor: "#948979", color: "#222832" }}
//             >
//               Clear Filters
//             </button>
//           </div>
//         </div>
//       </motion.div>

//       {/* Task Columns */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
//         {statusColumns.map((column) => (
//           <div
//             key={column.id}
//             className="column bg-white p-4 rounded-lg shadow-md"
//           >
//             <h2
//               className="text-xl font-semibold mb-4 text-center p-2 rounded-md text-white"
//               style={{ backgroundColor: column.color }}
//             >
//               {column.title}{" "}
//               <span className="text-sm font-normal">
//                 ({tasksByStatus[column.id].length})
//               </span>
//             </h2>
//             <div className="min-h-96 rounded-lg p-2">
//               <AnimatePresence>
//                 {tasksByStatus[column.id].map((task) => (
//                   <motion.div
//                     key={task.id}
//                     layout
//                     initial={{ opacity: 0, scale: 0.8 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     exit={{ opacity: 0, scale: 0.8 }}
//                     transition={{ duration: 0.3 }}
//                     className="p-4 rounded-lg border relative mb-4"
//                     style={{
//                       borderColor: column.color,
//                       backgroundColor: "#f9fafb",
//                     }}
//                   >
//                     {editingTask && editingTask.id === task.id ? (
//                       <div className="space-y-3">
//                         <input
//                           type="text"
//                           value={editingTask.title}
//                           onChange={(e) =>
//                             setEditingTask({
//                               ...editingTask,
//                               title: e.target.value,
//                             })
//                           }
//                           className="w-full p-2 border rounded focus:outline-none focus:ring-2"
//                           style={{ borderColor: "#948979" }}
//                         />
//                         <textarea
//                           value={editingTask.description}
//                           onChange={(e) =>
//                             setEditingTask({
//                               ...editingTask,
//                               description: e.target.value,
//                             })
//                           }
//                           className="w-full p-2 border rounded focus:outline-none focus:ring-2"
//                           style={{ borderColor: "#948979" }}
//                           rows="3"
//                         />
//                         <div className="grid grid-cols-2 gap-4">
//                           <div>
//                             <label
//                               className="block text-sm font-medium mb-1"
//                               style={{ color: "#222832" }}
//                             >
//                               Status
//                             </label>
//                             <select
//                               value={editingTask.status}
//                               onChange={(e) =>
//                                 setEditingTask({
//                                   ...editingTask,
//                                   status: e.target.value,
//                                 })
//                               }
//                               className="w-full p-2 border rounded focus:outline-none focus:ring-2"
//                               style={{ borderColor: "#948979" }}
//                             >
//                               <option value="todo">To Do</option>
//                               <option value="doing">Doing</option>
//                               <option value="done">Done</option>
//                             </select>
//                           </div>

//                           <div>
//                             <label
//                               className="block text-sm font-medium mb-1"
//                               style={{ color: "#222832" }}
//                             >
//                               Priority
//                             </label>
//                             <select
//                               value={editingTask.priority}
//                               onChange={(e) =>
//                                 setEditingTask({
//                                   ...editingTask,
//                                   priority: e.target.value,
//                                 })
//                               }
//                               className="w-full p-2 border rounded focus:outline-none focus:ring-2"
//                               style={{ borderColor: "#948979" }}
//                             >
//                               {priorityOptions.map((option) => (
//                                 <option key={option.value} value={option.value}>
//                                   {option.label}
//                                 </option>
//                               ))}
//                             </select>
//                           </div>
//                         </div>

//                         <div>
//                           <label
//                             className="block text-sm font-medium mb-1"
//                             style={{ color: "#222832" }}
//                           >
//                             Due Date
//                           </label>
//                           <input
//                             type="date"
//                             value={editingTask.dueDate}
//                             onChange={(e) =>
//                               setEditingTask({
//                                 ...editingTask,
//                                 dueDate: e.target.value,
//                               })
//                             }
//                             className="w-full p-2 border rounded focus:outline-none focus:ring-2"
//                             style={{ borderColor: "#948979" }}
//                           />
//                         </div>

//                         <div className="flex justify-end space-x-2">
//                           <button
//                             onClick={cancelEdit}
//                             className="px-3 py-1 rounded border hover:bg-gray-100 transition-colors"
//                             style={{ borderColor: "#948979", color: "#222832" }}
//                           >
//                             Cancel
//                           </button>
//                           <button
//                             onClick={saveEdit}
//                             className="px-3 py-1 rounded text-white hover:opacity-90 transition-opacity"
//                             style={{ backgroundColor: "#948979" }}
//                           >
//                             Save
//                           </button>
//                         </div>
//                       </div>
//                     ) : (
//                       <>
//                         <div className="flex justify-between items-start mb-2">
//                           <h3
//                             className="text-lg font-medium"
//                             style={{ color: "#222832" }}
//                           >
//                             {task.title}
//                           </h3>
//                           <span
//                             className="text-xs px-2 py-1 rounded-full text-white"
//                             style={{
//                               backgroundColor: getPriorityColor(task.priority),
//                             }}
//                           >
//                             {task.priority}
//                           </span>
//                         </div>

//                         <p className="text-gray-600 mt-2">{task.description}</p>

//                         {task.dueDate && (
//                           <p
//                             className="text-sm mt-2"
//                             style={{ color: "#948979" }}
//                           >
//                             <i className="far fa-calendar-alt mr-2"></i>
//                             Due: {new Date(task.dueDate).toLocaleDateString()}
//                           </p>
//                         )}

//                         <div className="mt-4 grid grid-cols-2 gap-2">
//                           <div>
//                             <label
//                               className="block text-sm font-medium mb-1"
//                               style={{ color: "#222832" }}
//                             >
//                               Status
//                             </label>
//                             <select
//                               value={task.status}
//                               onChange={(e) =>
//                                 handleStatusChange(task.id, e.target.value)
//                               }
//                               className="w-full p-2 border rounded focus:outline-none focus:ring-2 text-sm"
//                               style={{ borderColor: "#948979" }}
//                             >
//                               <option value="todo">To Do</option>
//                               <option value="doing">Doing</option>
//                               <option value="done">Done</option>
//                             </select>
//                           </div>

//                           <div>
//                             <label
//                               className="block text-sm font-medium mb-1"
//                               style={{ color: "#222832" }}
//                             >
//                               Priority
//                             </label>
//                             <select
//                               value={task.priority}
//                               onChange={(e) =>
//                                 handlePriorityChange(task.id, e.target.value)
//                               }
//                               className="w-full p-2 border rounded focus:outline-none focus:ring-2 text-sm"
//                               style={{ borderColor: "#948979" }}
//                             >
//                               {priorityOptions.map((option) => (
//                                 <option key={option.value} value={option.value}>
//                                   {option.label}
//                                 </option>
//                               ))}
//                             </select>
//                           </div>
//                         </div>

//                         <div className="flex justify-end space-x-2 mt-4">
//                           <button
//                             onClick={() => startEditing(task)}
//                             className="px-3 py-1 rounded text-white text-sm hover:opacity-90 transition-opacity"
//                             style={{ backgroundColor: "#948979" }}
//                           >
//                             <i className="fas fa-edit mr-1"></i> Edit
//                           </button>
//                           <button
//                             onClick={() => deleteTask(task.id)}
//                             className="px-3 py-1 rounded border text-sm hover:bg-red-50 transition-colors"
//                             style={{ borderColor: "#dc2626", color: "#dc2626" }}
//                           >
//                             <i className="fas fa-trash mr-1"></i> Delete
//                           </button>
//                         </div>
//                       </>
//                     )}
//                   </motion.div>
//                 ))}
//               </AnimatePresence>

//               {tasksByStatus[column.id].length === 0 && (
//                 <div className="text-center text-gray-500 py-8">
//                   No tasks in {column.title}
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Add Task Modal */}
//       <AddTaskModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onAddTask={addTask}
//       />

//       {/* Instructions */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.5, delay: 0.8 }}
//         className="mt-8 text-center text-white"
//       >
//         <p>Use the status dropdown to change task status</p>
//       </motion.div>
//     </div>
//   );
// };

// export default Manage;
/////////////////////////////////////////////////////////////////////////////
// import React, { useState, useEffect, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Plus, Search, Edit2, Trash2, Calendar, X } from "lucide-react";
// import ReactDOM from "react-dom";
// // Sample initial tasks
// const initialTasks = [
//   {
//     id: "1",
//     title: "Design Homepage",
//     description: "Create UI design for the homepage",
//     status: "todo",
//     dueDate: "2023-06-15",
//     priority: "high",
//   },
//   {
//     id: "2",
//     title: "Implement Backend",
//     description: "Develop API endpoints for user management",
//     status: "doing",
//     dueDate: "2023-06-20",
//     priority: "medium",
//   },
//   {
//     id: "3",
//     title: "Write Documentation",
//     description: "Prepare user guide and API documentation",
//     status: "done",
//     dueDate: "2023-06-10",
//     priority: "low",
//   },
//   {
//     id: "4",
//     title: "Testing",
//     description: "Perform unit and integration testing",
//     status: "todo",
//     dueDate: "2023-06-25",
//     priority: "high",
//   },
// ];

// // Priority options with colors
// const priorityOptions = [
//   { value: "low", label: "Low", color: "#10b981" },
//   { value: "medium", label: "Medium", color: "#f59e0b" },
//   { value: "high", label: "High", color: "#ef4444" },
// ];
// // Unified dropdown style
// const dropdownClass =
//   "w-full p-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 focus:ring-gray-400 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md appearance-none";

// // Modal portal that ensures modal-root exists
// const ModalPortal = ({ children }) => {
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     let root = document.getElementById("modal-root");
//     if (!root) {
//       root = document.createElement("div");
//       root.id = "modal-root";
//       document.body.appendChild(root);
//     }
//     setMounted(true);
//   }, []);

//   if (!mounted) return null;
//   const modalRoot = document.getElementById("modal-root");
//   return ReactDOM.createPortal
//     ? ReactDOM.createPortal(children, modalRoot)
//     : null;
// };

// // Add Task Modal Component
// const AddTaskModal = ({ isOpen, onClose, onAddTask }) => {
//   const [newTask, setNewTask] = useState({
//     title: "",
//     description: "",
//     status: "todo",
//     dueDate: "",
//     priority: "medium",
//   });

//   const firstInputRef = useRef(null);

//   // lock scroll + focus input + escape key
//   useEffect(() => {
//     if (isOpen) {
//       document.body.style.overflow = "hidden";
//       if (firstInputRef.current) {
//         setTimeout(() => firstInputRef.current.focus(), 0);
//       }
//     }
//     return () => {
//       document.body.style.overflow = "unset";
//     };
//   }, [isOpen]);

//   useEffect(() => {
//     const onKey = (e) => {
//       if (e.key === "Escape" && isOpen) onClose();
//     };
//     if (isOpen) document.addEventListener("keydown", onKey);
//     return () => document.removeEventListener("keydown", onKey);
//   }, [isOpen, onClose]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (newTask.title.trim() === "") return;

//     const task = {
//       id: Date.now().toString(),
//       ...newTask,
//     };

//     onAddTask(task);

//     setNewTask({
//       title: "",
//       description: "",
//       status: "todo",
//       dueDate: "",
//       priority: "medium",
//     });

//     onClose();
//   };

//   if (!isOpen) return null;

//   return (
//     <ModalPortal>
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50"
//         onMouseDown={(e) => {
//           if (e.target === e.currentTarget) onClose();
//         }}
//       >
//         <motion.div
//           initial={{ opacity: 0, scale: 0.9, y: 20 }}
//           animate={{ opacity: 1, scale: 1, y: 0 }}
//           exit={{ opacity: 0, scale: 0.9, y: 20 }}
//           transition={{ duration: 0.3, ease: "easeOut" }}
//           className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-gray-200"
//         >
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-2xl font-bold" style={{ color: "#222832" }}>
//               Add New Task
//             </h2>
//             <motion.button
//               whileHover={{ scale: 1.1, rotate: 90 }}
//               whileTap={{ scale: 0.9 }}
//               onClick={onClose}
//               className="p-2 hover:bg-gray-100 rounded-full transition-all duration-200"
//               style={{ color: "#948979" }}
//             >
//               <X size={24} />
//             </motion.button>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div>
//               <label
//                 className="block text-sm font-semibold mb-2"
//                 style={{ color: "#222832" }}
//               >
//                 Title *
//               </label>
//               <motion.input
//                 ref={firstInputRef}
//                 type="text"
//                 value={newTask.title}
//                 onChange={(e) =>
//                   setNewTask({ ...newTask, title: e.target.value })
//                 }
//                 className="w-full p-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
//                 style={{ borderColor: "#948979" }}
//                 whileFocus={{ scale: 1.02 }}
//                 required
//                 placeholder="Enter task title..."
//               />
//             </div>

//             <div>
//               <label
//                 className="block text-sm font-semibold mb-2"
//                 style={{ color: "#222832" }}
//               >
//                 Description
//               </label>
//               <motion.textarea
//                 value={newTask.description}
//                 onChange={(e) =>
//                   setNewTask({ ...newTask, description: e.target.value })
//                 }
//                 className="w-full p-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300 resize-none"
//                 style={{ borderColor: "#948979" }}
//                 rows="4"
//                 whileFocus={{ scale: 1.02 }}
//                 placeholder="Describe your task..."
//               />
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label
//                   className="block text-sm font-semibold mb-2"
//                   style={{ color: "#222832" }}
//                 >
//                   Status
//                 </label>
//                 {/* <select
//                   value={newTask.status}
//                   onChange={(e) =>
//                     setNewTask({ ...newTask, status: e.target.value })
//                   }
//                   className="w-full p-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300 appearance-none cursor-pointer bg-white shadow-sm hover:shadow-md"
//                   style={{
//                     borderColor: "#948979",
//                     color: "#222832",
//                   }}
//                 >
//                   <option value="todo" style={{ color: "#222832" }}>
//                     To Do
//                   </option>
//                   <option value="doing" style={{ color: "#222832" }}>
//                     Doing
//                   </option>
//                   <option value="done" style={{ color: "#222832" }}>
//                     Done
//                   </option>
//                 </select> */}
//                 <select
//                   value={newTask.status}
//                   onChange={(e) =>
//                     setNewTask({ ...newTask, status: e.target.value })
//                   }
//                   className={dropdownClass}
//                 >
//                   <option value="todo">To Do</option>
//                   <option value="doing">Doing</option>
//                   <option value="done">Done</option>
//                 </select>
//               </div>

//               <div>
//                 <label
//                   className="block text-sm font-semibold mb-2"
//                   style={{ color: "#222832" }}
//                 >
//                   Priority
//                 </label>
//                 {/* <select
//                   value={newTask.priority}
//                   onChange={(e) =>
//                     setNewTask({ ...newTask, priority: e.target.value })
//                   }
//                   className="w-full p-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
//                   style={{ borderColor: "#948979" }}
//                 >
//                   {priorityOptions.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select> */}
//                 <select
//                   value={newTask.priority}
//                   onChange={(e) =>
//                     setNewTask({ ...newTask, priority: e.target.value })
//                   }
//                   className={dropdownClass}
//                 >
//                   {priorityOptions.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <div>
//               <label
//                 className="block text-sm font-semibold mb-2"
//                 style={{ color: "#222832" }}
//               >
//                 Due Date
//               </label>
//               <input
//                 type="date"
//                 value={newTask.dueDate}
//                 onChange={(e) =>
//                   setNewTask({ ...newTask, dueDate: e.target.value })
//                 }
//                 className="w-full p-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
//                 style={{ borderColor: "#948979" }}
//               />
//             </div>

//             <div className="flex justify-end space-x-4 pt-6">
//               <motion.button
//                 type="button"
//                 onClick={onClose}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-6 py-3 rounded-xl border-2 font-semibold hover:bg-gray-50 transition-all duration-300"
//                 style={{ borderColor: "#948979", color: "#222832" }}
//               >
//                 Cancel
//               </motion.button>
//               <motion.button
//                 type="submit"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-6 py-3 rounded-xl text-white font-semibold hover:opacity-90 transition-all duration-300 shadow-lg"
//                 style={{ backgroundColor: "#948979" }}
//               >
//                 Add Task
//               </motion.button>
//             </div>
//           </form>
//         </motion.div>
//       </motion.div>
//     </ModalPortal>
//   );
// };

// // Main Component
// const Manage = () => {
//   const [tasks, setTasks] = useState(initialTasks);
//   const [filter, setFilter] = useState({
//     status: "all",
//     priority: "all",
//     search: "",
//   });
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingTask, setEditingTask] = useState(null);

//   // Add a new task (functional update to avoid stale closure)
//   const addTask = (task) => {
//     setTasks((prev) => [...prev, task]);
//   };

//   // Update a task
//   const updateTask = (taskId, updates) => {
//     setTasks((prev) =>
//       prev.map((task) => (task.id === taskId ? { ...task, ...updates } : task))
//     );
//   };

//   // Delete a task
//   const deleteTask = (taskId) => {
//     setTasks((prev) => prev.filter((task) => task.id !== taskId));
//   };

//   // Start editing a task
//   const startEditing = (task) => {
//     setEditingTask({ ...task });
//   };

//   // Save edited task
//   const saveEdit = () => {
//     if (editingTask) {
//       updateTask(editingTask.id, editingTask);
//       setEditingTask(null);
//     }
//   };

//   // Cancel editing
//   const cancelEdit = () => {
//     setEditingTask(null);
//   };

//   // Handle status change via select dropdown
//   const handleStatusChange = (taskId, newStatus) => {
//     updateTask(taskId, { status: newStatus });
//   };

//   // Handle priority change
//   const handlePriorityChange = (taskId, newPriority) => {
//     updateTask(taskId, { priority: newPriority });
//   };

//   // Filter tasks based on selected filters
//   const filteredTasks = tasks.filter((task) => {
//     // Status filter
//     if (filter.status !== "all" && task.status !== filter.status) return false;

//     // Priority filter
//     if (filter.priority !== "all" && task.priority !== filter.priority)
//       return false;

//     // Search filter
//     if (
//       filter.search &&
//       !task.title.toLowerCase().includes(filter.search.toLowerCase()) &&
//       !task.description.toLowerCase().includes(filter.search.toLowerCase())
//     )
//       return false;

//     return true;
//   });

//   // Group tasks by status
//   const tasksByStatus = {
//     todo: filteredTasks.filter((task) => task.status === "todo"),
//     doing: filteredTasks.filter((task) => task.status === "doing"),
//     done: filteredTasks.filter((task) => task.status === "done"),
//   };

//   // Status columns configuration
//   const statusColumns = [
//     { id: "todo", title: "To Do", color: "#948979" },
//     { id: "doing", title: "Doing", color: "#948979" },
//     { id: "done", title: "Done", color: "#948979" },
//   ];

//   // Get priority color
//   const getPriorityColor = (priority) => {
//     const option = priorityOptions.find((opt) => opt.value === priority);
//     return option ? option.color : "#948979";
//   };

//   return (
//     <div
//       className="min-h-screen p-8 transition-all duration-500"
//       style={{ backgroundColor: "#222832" }}
//     >
//       <motion.h1
//         initial={{ opacity: 0, y: -30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="text-5xl font-bold mb-4 text-center pt-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
//       >
//         Task Manager
//       </motion.h1>

//       <motion.p
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.2, duration: 0.6 }}
//         className="text-xl text-center mb-12 text-gray-300"
//       >
//         Organize your work with style and efficiency
//       </motion.p>

//       {/* Header with Add Button */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: 0.3 }}
//         className="flex flex-col md:flex-row justify-between items-center mb-8 max-w-6xl mx-auto gap-6"
//       >
//         <div className="flex-1 max-w-md w-full">
//           <div className="relative">
//             <Search
//               className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
//               size={20}
//             />
//             <motion.input
//               type="text"
//               placeholder="Search tasks..."
//               value={filter.search}
//               onChange={(e) => setFilter({ ...filter, search: e.target.value })}
//               className="w-full p-4 pl-12 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300 bg-white"
//               style={{ borderColor: "#948979" }}
//               whileFocus={{ scale: 1.02 }}
//             />
//           </div>
//         </div>

//         <motion.button
//           onClick={() => setIsModalOpen(true)}
//           whileHover={{ scale: 1.05, y: -2 }}
//           whileTap={{ scale: 0.95 }}
//           className="px-8 py-4 rounded-xl text-white font-semibold hover:opacity-90 transition-all duration-300 flex items-center shadow-lg hover:shadow-xl"
//           style={{ backgroundColor: "#948979" }}
//         >
//           <Plus size={20} className="mr-2" />
//           Add Task
//         </motion.button>
//       </motion.div>

//       {/* Filter Options */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: 0.4 }}
//         className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-xl mb-8 max-w-6xl mx-auto border border-gray-200"
//       >
//         <div className="flex flex-wrap gap-6 items-end">
//           <div>
//             <label
//               className="block text-sm font-semibold mb-2"
//               style={{ color: "#222832" }}
//             >
//               Status Filter
//             </label>
//             <select
//               value={filter.status}
//               onChange={(e) => setFilter({ ...filter, status: e.target.value })}
//               className={dropdownClass}
//               style={{ borderColor: "#948979" }}
//             >
//               <option value="all">All Statuses</option>
//               <option value="todo">To Do</option>
//               <option value="doing">Doing</option>
//               <option value="done">Done</option>
//             </select>
//           </div>

//           <div>
//             <label
//               className="block text-sm font-semibold mb-2"
//               style={{ color: "#222832" }}
//             >
//               Priority Filter
//             </label>
//             <select
//               value={filter.priority}
//               onChange={(e) =>
//                 setFilter({ ...filter, priority: e.target.value })
//               }
//               className="p-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
//               style={{ borderColor: "#948979" }}
//             >
//               <option value="all">All Priorities</option>
//               {priorityOptions.map((option) => (
//                 <option key={option.value} value={option.value}>
//                   {option.label}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <motion.button
//             onClick={() =>
//               setFilter({ status: "all", priority: "all", search: "" })
//             }
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="px-6 py-3 rounded-xl border-2 font-semibold hover:bg-gray-50 transition-all duration-300"
//             style={{ borderColor: "#948979", color: "#222832" }}
//           >
//             Clear Filters
//           </motion.button>
//         </div>
//       </motion.div>

//       {/* Task Columns */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//         {statusColumns.map((column, columnIndex) => (
//           <motion.div
//             key={column.id}
//             initial={{ opacity: 0, x: -30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: columnIndex * 0.1 + 0.5, duration: 0.6 }}
//             className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-gray-200"
//           >
//             <motion.h2
//               className="text-xl font-bold mb-6 text-center p-4 rounded-xl text-white shadow-lg"
//               style={{ backgroundColor: column.color }}
//               whileHover={{ scale: 1.02 }}
//             >
//               {column.title}{" "}
//               <span className="text-sm font-normal bg-white/20 px-2 py-1 rounded-full ml-2">
//                 ({tasksByStatus[column.id].length})
//               </span>
//             </motion.h2>

//             <div className="min-h-96 space-y-4">
//               <AnimatePresence mode="popLayout">
//                 {tasksByStatus[column.id].map((task, taskIndex) => (
//                   <motion.div
//                     key={task.id}
//                     layout
//                     initial={{ opacity: 0, scale: 0.8, y: 20 }}
//                     animate={{ opacity: 1, scale: 1, y: 0 }}
//                     exit={{ opacity: 0, scale: 0.8, y: -20 }}
//                     transition={{ duration: 0.3, delay: taskIndex * 0.1 }}
//                     className="group p-6 rounded-xl border-2 relative hover:shadow-lg transition-all duration-300"
//                     style={{
//                       borderColor: column.color,
//                       backgroundColor: "#ffffff",
//                     }}
//                     whileHover={{ scale: 1.02, y: -2 }}
//                   >
//                     {editingTask && editingTask.id === task.id ? (
//                       <motion.div
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         className="space-y-4"
//                       >
//                         <input
//                           type="text"
//                           value={editingTask.title}
//                           onChange={(e) =>
//                             setEditingTask({
//                               ...editingTask,
//                               title: e.target.value,
//                             })
//                           }
//                           className="w-full p-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
//                           style={{ borderColor: "#948979" }}
//                         />
//                         <textarea
//                           value={editingTask.description}
//                           onChange={(e) =>
//                             setEditingTask({
//                               ...editingTask,
//                               description: e.target.value,
//                             })
//                           }
//                           className="w-full p-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300 resize-none"
//                           style={{ borderColor: "#948979" }}
//                           rows="3"
//                         />
//                         <div className="grid grid-cols-2 gap-4">
//                           <div>
//                             <label
//                               className="block text-sm font-semibold mb-1"
//                               style={{ color: "#222832" }}
//                             >
//                               Status
//                             </label>
//                             <select
//                               value={editingTask.status}
//                               onChange={(e) =>
//                                 setEditingTask({
//                                   ...editingTask,
//                                   status: e.target.value,
//                                 })
//                               }
//                               className="w-full p-2 border-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
//                               style={{ borderColor: "#948979" }}
//                             >
//                               <option value="todo">To Do</option>
//                               <option value="doing">Doing</option>
//                               <option value="done">Done</option>
//                             </select>
//                           </div>

//                           <div>
//                             <label
//                               className="block text-sm font-semibold mb-1"
//                               style={{ color: "#222832" }}
//                             >
//                               Priority
//                             </label>
//                             <select
//                               value={editingTask.priority}
//                               onChange={(e) =>
//                                 setEditingTask({
//                                   ...editingTask,
//                                   priority: e.target.value,
//                                 })
//                               }
//                               className="w-full p-2 border-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
//                               style={{ borderColor: "#948979" }}
//                             >
//                               {priorityOptions.map((option) => (
//                                 <option key={option.value} value={option.value}>
//                                   {option.label}
//                                 </option>
//                               ))}
//                             </select>
//                           </div>
//                         </div>

//                         <div>
//                           <label
//                             className="block text-sm font-semibold mb-1"
//                             style={{ color: "#222832" }}
//                           >
//                             Due Date
//                           </label>
//                           <input
//                             type="date"
//                             value={editingTask.dueDate}
//                             onChange={(e) =>
//                               setEditingTask({
//                                 ...editingTask,
//                                 dueDate: e.target.value,
//                               })
//                             }
//                             className="w-full p-2 border-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
//                             style={{ borderColor: "#948979" }}
//                           />
//                         </div>

//                         <div className="flex justify-end space-x-3 pt-2">
//                           <motion.button
//                             onClick={cancelEdit}
//                             whileHover={{ scale: 1.05 }}
//                             whileTap={{ scale: 0.95 }}
//                             className="px-4 py-2 rounded-lg border-2 font-semibold hover:bg-gray-50 transition-all duration-300"
//                             style={{ borderColor: "#948979", color: "#222832" }}
//                           >
//                             Cancel
//                           </motion.button>
//                           <motion.button
//                             onClick={saveEdit}
//                             whileHover={{ scale: 1.05 }}
//                             whileTap={{ scale: 0.95 }}
//                             className="px-4 py-2 rounded-lg text-white font-semibold hover:opacity-90 transition-all duration-300"
//                             style={{ backgroundColor: "#948979" }}
//                           >
//                             Save
//                           </motion.button>
//                         </div>
//                       </motion.div>
//                     ) : (
//                       <>
//                         <div className="flex justify-between items-start mb-4">
//                           <h3
//                             className="text-lg font-bold leading-tight"
//                             style={{ color: "#222832" }}
//                           >
//                             {task.title}
//                           </h3>
//                           <span
//                             className="text-xs px-3 py-1 rounded-full text-white font-semibold shadow-sm"
//                             style={{
//                               backgroundColor: getPriorityColor(task.priority),
//                             }}
//                           >
//                             {task.priority.toUpperCase()}
//                           </span>
//                         </div>

//                         <p className="text-gray-600 mb-4 leading-relaxed">
//                           {task.description}
//                         </p>

//                         {task.dueDate && (
//                           <div
//                             className="flex items-center gap-2 mb-4 text-sm"
//                             style={{ color: "#948979" }}
//                           >
//                             <Calendar size={16} />
//                             <span>
//                               Due: {new Date(task.dueDate).toLocaleDateString()}
//                             </span>
//                           </div>
//                         )}

//                         <div className="grid grid-cols-2 gap-3 mb-4">
//                           <div>
//                             <label
//                               className="block text-xs font-semibold mb-1"
//                               style={{ color: "#222832" }}
//                             >
//                               Status
//                             </label>
//                             <select
//                               value={task.status}
//                               onChange={(e) =>
//                                 handleStatusChange(task.id, e.target.value)
//                               }
//                               className="w-full p-2 border-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-opacity-20 text-sm transition-all duration-300"
//                               style={{ borderColor: "#948979" }}
//                             >
//                               <option value="todo">To Do</option>
//                               <option value="doing">Doing</option>
//                               <option value="done">Done</option>
//                             </select>
//                           </div>

//                           <div>
//                             <label
//                               className="block text-xs font-semibold mb-1"
//                               style={{ color: "#222832" }}
//                             >
//                               Priority
//                             </label>
//                             <select
//                               value={task.priority}
//                               onChange={(e) =>
//                                 handlePriorityChange(task.id, e.target.value)
//                               }
//                               className="w-full p-2 border-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-opacity-20 text-sm transition-all duration-300"
//                               style={{ borderColor: "#948979" }}
//                             >
//                               {priorityOptions.map((option) => (
//                                 <option key={option.value} value={option.value}>
//                                   {option.label}
//                                 </option>
//                               ))}
//                             </select>
//                           </div>
//                         </div>

//                         <div className="flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
//                           <motion.button
//                             onClick={() => startEditing(task)}
//                             whileHover={{ scale: 1.1 }}
//                             whileTap={{ scale: 0.9 }}
//                             className="p-2 rounded-lg text-white text-sm hover:opacity-90 transition-all duration-300 shadow-sm"
//                             style={{ backgroundColor: "#948979" }}
//                           >
//                             <Edit2 size={14} />
//                           </motion.button>
//                           <motion.button
//                             onClick={() => deleteTask(task.id)}
//                             whileHover={{ scale: 1.1 }}
//                             whileTap={{ scale: 0.9 }}
//                             className="p-2 rounded-lg border-2 text-sm hover:bg-red-50 transition-all duration-300 shadow-sm"
//                             style={{ borderColor: "#dc2626", color: "#dc2626" }}
//                           >
//                             <Trash2 size={14} />
//                           </motion.button>
//                         </div>
//                       </>
//                     )}
//                   </motion.div>
//                 ))}
//               </AnimatePresence>

//               {tasksByStatus[column.id].length === 0 && (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   className="text-center text-gray-400 py-12"
//                 >
//                   <motion.div
//                     animate={{
//                       scale: [1, 1.05, 1],
//                       opacity: [0.5, 0.8, 0.5],
//                     }}
//                     transition={{
//                       duration: 2,
//                       repeat: Infinity,
//                       ease: "easeInOut",
//                     }}
//                     className="text-6xl mb-4"
//                   >
//                     📝
//                   </motion.div>
//                   <p className="text-lg font-medium">
//                     No tasks in {column.title}
//                   </p>
//                 </motion.div>
//               )}
//             </div>
//           </motion.div>
//         ))}
//       </div>

//       {/* Add Task Modal */}
//       <AnimatePresence>
//         {isModalOpen && (
//           <AddTaskModal
//             isOpen={isModalOpen}
//             onClose={() => setIsModalOpen(false)}
//             onAddTask={addTask}
//           />
//         )}
//       </AnimatePresence>

//       {/* Instructions */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.5, delay: 0.8 }}
//         className="mt-12 text-center"
//       >
//         <p className="text-lg text-white/80 font-medium">
//           Use the status and priority dropdowns to manage your tasks
//         </p>
//         <p className="text-sm text-white/60 mt-2">
//           Click Edit to modify task details or Delete to remove tasks
//         </p>
//       </motion.div>
//     </div>
//   );
// };

// export default Manage;
// import React, { useState, useEffect, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Plus, Search, Edit2, Trash2, Calendar, X } from "lucide-react";
// import ReactDOM from "react-dom";
// import axios from "axios";

// // Priority options with colors
// const priorityOptions = [
//   { value: "low", label: "Low", color: "#10b981" },
//   { value: "medium", label: "Medium", color: "#f59e0b" },
//   { value: "high", label: "High", color: "#ef4444" },
// ];

// // Unified dropdown style
// const dropdownClass =
//   "w-full p-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 focus:ring-gray-400 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md appearance-none";

// // Modal portal that ensures modal-root exists
// const ModalPortal = ({ children }) => {
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     let root = document.getElementById("modal-root");
//     if (!root) {
//       root = document.createElement("div");
//       root.id = "modal-root";
//       document.body.appendChild(root);
//     }
//     setMounted(true);
//   }, []);

//   if (!mounted) return null;
//   const modalRoot = document.getElementById("modal-root");
//   return ReactDOM.createPortal
//     ? ReactDOM.createPortal(children, modalRoot)
//     : null;
// };

// // Add Task Modal Component
// const AddTaskModal = ({ isOpen, onClose, onAddTask }) => {
//   const [newTask, setNewTask] = useState({
//     title: "",
//     description: "",
//     status: "to do",
//     dueDate: "",
//     priority: "medium",
//   });

//   const firstInputRef = useRef(null);

//   // lock scroll + focus input + escape key
//   useEffect(() => {
//     if (isOpen) {
//       document.body.style.overflow = "hidden";
//       if (firstInputRef.current) {
//         setTimeout(() => firstInputRef.current.focus(), 0);
//       }
//     }
//     return () => {
//       document.body.style.overflow = "unset";
//     };
//   }, [isOpen]);

//   useEffect(() => {
//     const onKey = (e) => {
//       if (e.key === "Escape" && isOpen) onClose();
//     };
//     if (isOpen) document.addEventListener("keydown", onKey);
//     return () => document.removeEventListener("keydown", onKey);
//   }, [isOpen, onClose]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (newTask.title.trim() === "") return;

//     try {
//       const response = await axios.post(
//         "http://localhost:5000/api/tasks",
//         newTask,
//         {
//           withCredentials: true,
//         }
//       );

//       if (response.data.success) {
//         onAddTask(response.data.task);
//         setNewTask({
//           title: "",
//           description: "",
//           status: "to do",
//           dueDate: "",
//           priority: "medium",
//         });
//         onClose();
//       }
//     } catch (error) {
//       console.error("Error creating task:", error);
//       alert(error.response?.data?.message || "Failed to create task");
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <ModalPortal>
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50"
//         onMouseDown={(e) => {
//           if (e.target === e.currentTarget) onClose();
//         }}
//       >
//         <motion.div
//           initial={{ opacity: 0, scale: 0.9, y: 20 }}
//           animate={{ opacity: 1, scale: 1, y: 0 }}
//           exit={{ opacity: 0, scale: 0.9, y: 20 }}
//           transition={{ duration: 0.3, ease: "easeOut" }}
//           className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-gray-200"
//         >
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-2xl font-bold" style={{ color: "#222832" }}>
//               Add New Task
//             </h2>
//             <motion.button
//               whileHover={{ scale: 1.1, rotate: 90 }}
//               whileTap={{ scale: 0.9 }}
//               onClick={onClose}
//               className="p-2 hover:bg-gray-100 rounded-full transition-all duration-200"
//               style={{ color: "#948979" }}
//             >
//               <X size={24} />
//             </motion.button>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div>
//               <label
//                 className="block text-sm font-semibold mb-2"
//                 style={{ color: "#222832" }}
//               >
//                 Title *
//               </label>
//               <motion.input
//                 ref={firstInputRef}
//                 type="text"
//                 value={newTask.title}
//                 onChange={(e) =>
//                   setNewTask({ ...newTask, title: e.target.value })
//                 }
//                 className="w-full p-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
//                 style={{ borderColor: "#948979" }}
//                 whileFocus={{ scale: 1.02 }}
//                 required
//                 placeholder="Enter task title..."
//               />
//             </div>

//             <div>
//               <label
//                 className="block text-sm font-semibold mb-2"
//                 style={{ color: "#222832" }}
//               >
//                 Description
//               </label>
//               <motion.textarea
//                 value={newTask.description}
//                 onChange={(e) =>
//                   setNewTask({ ...newTask, description: e.target.value })
//                 }
//                 className="w-full p-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300 resize-none"
//                 style={{ borderColor: "#948979" }}
//                 rows="4"
//                 whileFocus={{ scale: 1.02 }}
//                 placeholder="Describe your task..."
//               />
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label
//                   className="block text-sm font-semibold mb-2"
//                   style={{ color: "#222832" }}
//                 >
//                   Status
//                 </label>
//                 <select
//                   value={newTask.status}
//                   onChange={(e) =>
//                     setNewTask({ ...newTask, status: e.target.value })
//                   }
//                   className={dropdownClass}
//                 >
//                   <option value="to do">To Do</option>
//                   <option value="doing">Doing</option>
//                   <option value="done">Done</option>
//                 </select>
//               </div>

//               <div>
//                 <label
//                   className="block text-sm font-semibold mb-2"
//                   style={{ color: "#222832" }}
//                 >
//                   Priority
//                 </label>
//                 <select
//                   value={newTask.priority}
//                   onChange={(e) =>
//                     setNewTask({ ...newTask, priority: e.target.value })
//                   }
//                   className={dropdownClass}
//                 >
//                   {priorityOptions.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <div>
//               <label
//                 className="block text-sm font-semibold mb-2"
//                 style={{ color: "#222832" }}
//               >
//                 Due Date
//               </label>
//               <input
//                 type="date"
//                 value={newTask.dueDate}
//                 onChange={(e) =>
//                   setNewTask({ ...newTask, dueDate: e.target.value })
//                 }
//                 className="w-full p-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
//                 style={{ borderColor: "#948979" }}
//               />
//             </div>

//             <div className="flex justify-end space-x-4 pt-6">
//               <motion.button
//                 type="button"
//                 onClick={onClose}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-6 py-3 rounded-xl border-2 font-semibold hover:bg-gray-50 transition-all duration-300"
//                 style={{ borderColor: "#948979", color: "#222832" }}
//               >
//                 Cancel
//               </motion.button>
//               <motion.button
//                 type="submit"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-6 py-3 rounded-xl text-white font-semibold hover:opacity-90 transition-all duration-300 shadow-lg"
//                 style={{ backgroundColor: "#948979" }}
//               >
//                 Add Task
//               </motion.button>
//             </div>
//           </form>
//         </motion.div>
//       </motion.div>
//     </ModalPortal>
//   );
// };

// // Main Component
// const Manage = () => {
//   const [tasks, setTasks] = useState([]);
//   const [filter, setFilter] = useState({
//     status: "all",
//     priority: "all",
//     search: "",
//   });
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingTask, setEditingTask] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Fetch tasks from backend
//   useEffect(() => {
//     fetchTasks();
//   }, [filter]);

//   const fetchTasks = async () => {
//     try {
//       setLoading(true);
//       const params = new URLSearchParams();
//       if (filter.status !== "all") params.append("status", filter.status);
//       if (filter.priority !== "all") params.append("priority", filter.priority);
//       if (filter.search) params.append("search", filter.search);

//       const response = await axios.get(
//         `http://localhost:5000/api/tasks?${params}`,
//         {
//           withCredentials: true,
//         }
//       );

//       if (response.data.success) {
//         setTasks(response.data.tasks);
//       }
//     } catch (error) {
//       console.error("Error fetching tasks:", error);
//       alert("Failed to fetch tasks");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Add a new task
//   const addTask = (task) => {
//     setTasks((prev) => [...prev, task]);
//   };

//   // Update a task
//   const updateTask = async (taskId, updates) => {
//     try {
//       const response = await axios.put(
//         `http://localhost:5000/api/tasks/${taskId}`,
//         updates,
//         {
//           withCredentials: true,
//         }
//       );

//       if (response.data.success) {
//         setTasks((prev) =>
//           prev.map((task) =>
//             task._id === taskId ? { ...task, ...updates } : task
//           )
//         );
//       }
//     } catch (error) {
//       console.error("Error updating task:", error);
//       alert(error.response?.data?.message || "Failed to update task");
//     }
//   };

//   // Delete a task
//   const deleteTask = async (taskId) => {
//     try {
//       const response = await axios.delete(
//         `http://localhost:5000/api/tasks/${taskId}`,
//         {
//           withCredentials: true,
//         }
//       );

//       if (response.data.success) {
//         setTasks((prev) => prev.filter((task) => task._id !== taskId));
//       }
//     } catch (error) {
//       console.error("Error deleting task:", error);
//       alert(error.response?.data?.message || "Failed to delete task");
//     }
//   };

//   // Update task status
//   const handleStatusChange = async (taskId, newStatus) => {
//     try {
//       const response = await axios.patch(
//         `http://localhost:5000/api/tasks/${taskId}/status`,
//         { status: newStatus },
//         {
//           withCredentials: true,
//         }
//       );

//       if (response.data.success) {
//         setTasks((prev) =>
//           prev.map((task) =>
//             task._id === taskId ? { ...task, status: newStatus } : task
//           )
//         );
//       }
//     } catch (error) {
//       console.error("Error updating status:", error);
//       alert(error.response?.data?.message || "Failed to update status");
//     }
//   };

//   // Update task priority
//   const handlePriorityChange = async (taskId, newPriority) => {
//     try {
//       const response = await axios.patch(
//         `http://localhost:5000/api/tasks/${taskId}/priority`,
//         { priority: newPriority },
//         {
//           withCredentials: true,
//         }
//       );

//       if (response.data.success) {
//         setTasks((prev) =>
//           prev.map((task) =>
//             task._id === taskId ? { ...task, priority: newPriority } : task
//           )
//         );
//       }
//     } catch (error) {
//       console.error("Error updating priority:", error);
//       alert(error.response?.data?.message || "Failed to update priority");
//     }
//   };

//   // Start editing a task
//   const startEditing = (task) => {
//     setEditingTask({ ...task });
//   };

//   // Save edited task
//   const saveEdit = () => {
//     if (editingTask) {
//       updateTask(editingTask._id, editingTask);
//       setEditingTask(null);
//     }
//   };

//   // Cancel editing
//   const cancelEdit = () => {
//     setEditingTask(null);
//   };

//   // Filter tasks based on selected filters
//   const filteredTasks = tasks.filter((task) => {
//     // Status filter
//     if (filter.status !== "all" && task.status !== filter.status) return false;

//     // Priority filter
//     if (filter.priority !== "all" && task.priority !== filter.priority)
//       return false;

//     // Search filter
//     if (
//       filter.search &&
//       !task.title.toLowerCase().includes(filter.search.toLowerCase()) &&
//       !task.description.toLowerCase().includes(filter.search.toLowerCase())
//     )
//       return false;

//     return true;
//   });

//   // Group tasks by status
//   const tasksByStatus = {
//     "to do": filteredTasks.filter((task) => task.status === "to do"),
//     doing: filteredTasks.filter((task) => task.status === "doing"),
//     done: filteredTasks.filter((task) => task.status === "done"),
//   };

//   // Status columns configuration
//   const statusColumns = [
//     { id: "to do", title: "To Do", color: "#948979" },
//     { id: "doing", title: "Doing", color: "#948979" },
//     { id: "done", title: "Done", color: "#948979" },
//   ];

//   // Get priority color
//   const getPriorityColor = (priority) => {
//     const option = priorityOptions.find((opt) => opt.value === priority);
//     return option ? option.color : "#948979";
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-900">
//         <div className="text-white text-xl">Loading tasks...</div>
//       </div>
//     );
//   }

//   return (
//     <div
//       className="min-h-screen p-8 transition-all duration-500"
//       style={{ backgroundColor: "#222832" }}
//     >
//       <motion.h1
//         initial={{ opacity: 0, y: -30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="text-5xl font-bold mb-4 text-center pt-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
//       >
//         Task Manager
//       </motion.h1>

//       <motion.p
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.2, duration: 0.6 }}
//         className="text-xl text-center mb-12 text-gray-300"
//       >
//         Organize your work with style and efficiency
//       </motion.p>

//       {/* Header with Add Button */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: 0.3 }}
//         className="flex flex-col md:flex-row justify-between items-center mb-8 max-w-6xl mx-auto gap-6"
//       >
//         <div className="flex-1 max-w-md w-full">
//           <div className="relative">
//             <Search
//               className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
//               size={20}
//             />
//             <motion.input
//               type="text"
//               placeholder="Search tasks..."
//               value={filter.search}
//               onChange={(e) => setFilter({ ...filter, search: e.target.value })}
//               className="w-full p-4 pl-12 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300 bg-white"
//               style={{ borderColor: "#948979" }}
//               whileFocus={{ scale: 1.02 }}
//             />
//           </div>
//         </div>

//         <motion.button
//           onClick={() => setIsModalOpen(true)}
//           whileHover={{ scale: 1.05, y: -2 }}
//           whileTap={{ scale: 0.95 }}
//           className="px-8 py-4 rounded-xl text-white font-semibold hover:opacity-90 transition-all duration-300 flex items-center shadow-lg hover:shadow-xl"
//           style={{ backgroundColor: "#948979" }}
//         >
//           <Plus size={20} className="mr-2" />
//           Add Task
//         </motion.button>
//       </motion.div>

//       {/* Filter Options */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: 0.4 }}
//         className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-xl mb-8 max-w-6xl mx-auto border border-gray-200"
//       >
//         <div className="flex flex-wrap gap-6 items-end">
//           <div>
//             <label
//               className="block text-sm font-semibold mb-2"
//               style={{ color: "#222832" }}
//             >
//               Status Filter
//             </label>
//             <select
//               value={filter.status}
//               onChange={(e) => setFilter({ ...filter, status: e.target.value })}
//               className={dropdownClass}
//               style={{ borderColor: "#948979" }}
//             >
//               <option value="all">All Statuses</option>
//               <option value="todo">To Do</option>
//               <option value="doing">Doing</option>
//               <option value="done">Done</option>
//             </select>
//           </div>

//           <div>
//             <label
//               className="block text-sm font-semibold mb-2"
//               style={{ color: "#222832" }}
//             >
//               Priority Filter
//             </label>
//             <select
//               value={filter.priority}
//               onChange={(e) =>
//                 setFilter({ ...filter, priority: e.target.value })
//               }
//               className="p-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
//               style={{ borderColor: "#948979" }}
//             >
//               <option value="all">All Priorities</option>
//               {priorityOptions.map((option) => (
//                 <option key={option.value} value={option.value}>
//                   {option.label}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <motion.button
//             onClick={() =>
//               setFilter({ status: "all", priority: "all", search: "" })
//             }
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="px-6 py-3 rounded-xl border-2 font-semibold hover:bg-gray-50 transition-all duration-300"
//             style={{ borderColor: "#948979", color: "#222832" }}
//           >
//             Clear Filters
//           </motion.button>
//         </div>
//       </motion.div>

//       {/* Task Columns */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//         {statusColumns.map((column, columnIndex) => (
//           <motion.div
//             key={column.id}
//             initial={{ opacity: 0, x: -30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: columnIndex * 0.1 + 0.5, duration: 0.6 }}
//             className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-gray-200"
//           >
//             <motion.h2
//               className="text-xl font-bold mb-6 text-center p-4 rounded-xl text-white shadow-lg"
//               style={{ backgroundColor: column.color }}
//               whileHover={{ scale: 1.02 }}
//             >
//               {column.title}{" "}
//               <span className="text-sm font-normal bg-white/20 px-2 py-1 rounded-full ml-2">
//                 ({tasksByStatus[column.id].length})
//               </span>
//             </motion.h2>

//             <div className="min-h-96 space-y-4">
//               <AnimatePresence mode="popLayout">
//                 {tasksByStatus[column.id].map((task, taskIndex) => (
//                   <motion.div
//                     key={task._id}
//                     layout
//                     initial={{ opacity: 0, scale: 0.8, y: 20 }}
//                     animate={{ opacity: 1, scale: 1, y: 0 }}
//                     exit={{ opacity: 0, scale: 0.8, y: -20 }}
//                     transition={{ duration: 0.3, delay: taskIndex * 0.1 }}
//                     className="group p-6 rounded-xl border-2 relative hover:shadow-lg transition-all duration-300"
//                     style={{
//                       borderColor: column.color,
//                       backgroundColor: "#ffffff",
//                     }}
//                     whileHover={{ scale: 1.02, y: -2 }}
//                   >
//                     {editingTask && editingTask.id === task._id ? (
//                       <motion.div
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         className="space-y-4"
//                       >
//                         <input
//                           type="text"
//                           value={editingTask.title}
//                           onChange={(e) =>
//                             setEditingTask({
//                               ...editingTask,
//                               title: e.target.value,
//                             })
//                           }
//                           className="w-full p-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
//                           style={{ borderColor: "#948979" }}
//                         />
//                         <textarea
//                           value={editingTask.description}
//                           onChange={(e) =>
//                             setEditingTask({
//                               ...editingTask,
//                               description: e.target.value,
//                             })
//                           }
//                           className="w-full p-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300 resize-none"
//                           style={{ borderColor: "#948979" }}
//                           rows="3"
//                         />
//                         <div className="grid grid-cols-2 gap-4">
//                           <div>
//                             <label
//                               className="block text-sm font-semibold mb-1"
//                               style={{ color: "#222832" }}
//                             >
//                               Status
//                             </label>
//                             <select
//                               value={editingTask.status}
//                               onChange={(e) =>
//                                 setEditingTask({
//                                   ...editingTask,
//                                   status: e.target.value,
//                                 })
//                               }
//                               className="w-full p-2 border-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
//                               style={{ borderColor: "#948979" }}
//                             >
//                               <option value="todo">To Do</option>
//                               <option value="doing">Doing</option>
//                               <option value="done">Done</option>
//                             </select>
//                           </div>

//                           <div>
//                             <label
//                               className="block text-sm font-semibold mb-1"
//                               style={{ color: "#222832" }}
//                             >
//                               Priority
//                             </label>
//                             <select
//                               value={editingTask.priority}
//                               onChange={(e) =>
//                                 setEditingTask({
//                                   ...editingTask,
//                                   priority: e.target.value,
//                                 })
//                               }
//                               className="w-full p-2 border-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
//                               style={{ borderColor: "#948979" }}
//                             >
//                               {priorityOptions.map((option) => (
//                                 <option key={option.value} value={option.value}>
//                                   {option.label}
//                                 </option>
//                               ))}
//                             </select>
//                           </div>
//                         </div>

//                         <div>
//                           <label
//                             className="block text-sm font-semibold mb-1"
//                             style={{ color: "#222832" }}
//                           >
//                             Due Date
//                           </label>
//                           <input
//                             type="date"
//                             value={editingTask.dueDate}
//                             onChange={(e) =>
//                               setEditingTask({
//                                 ...editingTask,
//                                 dueDate: e.target.value,
//                               })
//                             }
//                             className="w-full p-2 border-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
//                             style={{ borderColor: "#948979" }}
//                           />
//                         </div>

//                         <div className="flex justify-end space-x-3 pt-2">
//                           <motion.button
//                             onClick={cancelEdit}
//                             whileHover={{ scale: 1.05 }}
//                             whileTap={{ scale: 0.95 }}
//                             className="px-4 py-2 rounded-lg border-2 font-semibold hover:bg-gray-50 transition-all duration-300"
//                             style={{ borderColor: "#948979", color: "#222832" }}
//                           >
//                             Cancel
//                           </motion.button>
//                           <motion.button
//                             onClick={saveEdit}
//                             whileHover={{ scale: 1.05 }}
//                             whileTap={{ scale: 0.95 }}
//                             className="px-4 py-2 rounded-lg text-white font-semibold hover:opacity-90 transition-all duration-300"
//                             style={{ backgroundColor: "#948979" }}
//                           >
//                             Save
//                           </motion.button>
//                         </div>
//                       </motion.div>
//                     ) : (
//                       <>
//                         <div className="flex justify-between items-start mb-4">
//                           <h3
//                             className="text-lg font-bold leading-tight"
//                             style={{ color: "#222832" }}
//                           >
//                             {task.title}
//                           </h3>
//                           <span
//                             className="text-xs px-3 py-1 rounded-full text-white font-semibold shadow-sm"
//                             style={{
//                               backgroundColor: getPriorityColor(task.priority),
//                             }}
//                           >
//                             {task.priority.toUpperCase()}
//                           </span>
//                         </div>

//                         <p className="text-gray-600 mb-4 leading-relaxed">
//                           {task.description}
//                         </p>

//                         {task.dueDate && (
//                           <div
//                             className="flex items-center gap-2 mb-4 text-sm"
//                             style={{ color: "#948979" }}
//                           >
//                             <Calendar size={16} />
//                             <span>
//                               Due: {new Date(task.dueDate).toLocaleDateString()}
//                             </span>
//                           </div>
//                         )}

//                         <div className="grid grid-cols-2 gap-3 mb-4">
//                           <div>
//                             <label
//                               className="block text-xs font-semibold mb-1"
//                               style={{ color: "#222832" }}
//                             >
//                               Status
//                             </label>
//                             <select
//                               value={task.status}
//                               onChange={(e) =>
//                                 handleStatusChange(task._id, e.target.value)
//                               }
//                               className="w-full p-2 border-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-opacity-20 text-sm transition-all duration-300"
//                               style={{ borderColor: "#948979" }}
//                             >
//                               <option value="todo">To Do</option>
//                               <option value="doing">Doing</option>
//                               <option value="done">Done</option>
//                             </select>
//                           </div>

//                           <div>
//                             <label
//                               className="block text-xs font-semibold mb-1"
//                               style={{ color: "#222832" }}
//                             >
//                               Priority
//                             </label>
//                             <select
//                               value={task.priority}
//                               onChange={(e) =>
//                                 handlePriorityChange(task._id, e.target.value)
//                               }
//                               className="w-full p-2 border-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-opacity-20 text-sm transition-all duration-300"
//                               style={{ borderColor: "#948979" }}
//                             >
//                               {priorityOptions.map((option) => (
//                                 <option key={option.value} value={option.value}>
//                                   {option.label}
//                                 </option>
//                               ))}
//                             </select>
//                           </div>
//                         </div>

//                         <div className="flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
//                           <motion.button
//                             onClick={() => startEditing(task)}
//                             whileHover={{ scale: 1.1 }}
//                             whileTap={{ scale: 0.9 }}
//                             className="p-2 rounded-lg text-white text-sm hover:opacity-90 transition-all duration-300 shadow-sm"
//                             style={{ backgroundColor: "#948979" }}
//                           >
//                             <Edit2 size={14} />
//                           </motion.button>
//                           <motion.button
//                             onClick={() => deleteTask(task._id)}
//                             whileHover={{ scale: 1.1 }}
//                             whileTap={{ scale: 0.9 }}
//                             className="p-2 rounded-lg border-2 text-sm hover:bg-red-50 transition-all duration-300 shadow-sm"
//                             style={{ borderColor: "#dc2626", color: "#dc2626" }}
//                           >
//                             <Trash2 size={14} />
//                           </motion.button>
//                         </div>
//                       </>
//                     )}
//                   </motion.div>
//                 ))}
//               </AnimatePresence>

//               {tasksByStatus[column.id].length === 0 && (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   className="text-center text-gray-400 py-12"
//                 >
//                   <motion.div
//                     animate={{
//                       scale: [1, 1.05, 1],
//                       opacity: [0.5, 0.8, 0.5],
//                     }}
//                     transition={{
//                       duration: 2,
//                       repeat: Infinity,
//                       ease: "easeInOut",
//                     }}
//                     className="text-6xl mb-4"
//                   >
//                     📝
//                   </motion.div>
//                   <p className="text-lg font-medium">
//                     No tasks in {column.title}
//                   </p>
//                 </motion.div>
//               )}
//             </div>
//           </motion.div>
//         ))}
//       </div>

//       {/* Add Task Modal */}
//       <AnimatePresence>
//         {isModalOpen && (
//           <AddTaskModal
//             isOpen={isModalOpen}
//             onClose={() => setIsModalOpen(false)}
//             onAddTask={addTask}
//           />
//         )}
//       </AnimatePresence>

//       {/* Instructions */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.5, delay: 0.8 }}
//         className="mt-12 text-center"
//       >
//         <p className="text-lg text-white/80 font-medium">
//           Use the status and priority dropdowns to manage your tasks
//         </p>
//         <p className="text-sm text-white/60 mt-2">
//           Click Edit to modify task details or Delete to remove tasks
//         </p>
//       </motion.div>
//     </div>
//   );
// };

// export default Manage;
///////////////////////////////////////
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, Edit2, Trash2, Calendar, X } from "lucide-react";
import ReactDOM from "react-dom";
import axios from "axios";

// Priority options with colors
const priorityOptions = [
  { value: "low", label: "Low", color: "#10b981" },
  { value: "medium", label: "Medium", color: "#f59e0b" },
  { value: "high", label: "High", color: "#ef4444" },
];

// Unified dropdown style
const dropdownClass =
  "w-full p-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 focus:ring-gray-400 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md appearance-none";

// Modal portal that ensures modal-root exists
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
  return ReactDOM.createPortal
    ? ReactDOM.createPortal(children, modalRoot)
    : null;
};

// Add Task Modal Component
const AddTaskModal = ({ isOpen, onClose, onAddTask }) => {
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    status: "to do",
    dueDate: "",
    priority: "medium",
  });

  const firstInputRef = useRef(null);

  // lock scroll + focus input + escape key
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

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    if (isOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newTask.title.trim() === "") return;

    try {
      const response = await axios.post(
        "http://localhost:5000/api/tasks",
        newTask,
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        onAddTask(response.data.task);
        setNewTask({
          title: "",
          description: "",
          status: "to do",
          dueDate: "",
          priority: "medium",
        });
        onClose();
      }
    } catch (error) {
      console.error("Error creating task:", error);
      alert(error.response?.data?.message || "Failed to create task");
    }
  };

  if (!isOpen) return null;

  return (
    <ModalPortal>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-gray-200"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold" style={{ color: "#222832" }}>
              Add New Task
            </h2>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-all duration-200"
              style={{ color: "#948979" }}
            >
              <X size={24} />
            </motion.button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                className="block text-sm font-semibold mb-2"
                style={{ color: "#222832" }}
              >
                Title *
              </label>
              <motion.input
                ref={firstInputRef}
                type="text"
                value={newTask.title}
                onChange={(e) =>
                  setNewTask({ ...newTask, title: e.target.value })
                }
                className="w-full p-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
                style={{ borderColor: "#948979" }}
                whileFocus={{ scale: 1.02 }}
                required
                placeholder="Enter task title..."
              />
            </div>

            <div>
              <label
                className="block text-sm font-semibold mb-2"
                style={{ color: "#222832" }}
              >
                Description
              </label>
              <motion.textarea
                value={newTask.description}
                onChange={(e) =>
                  setNewTask({ ...newTask, description: e.target.value })
                }
                className="w-full p-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300 resize-none"
                style={{ borderColor: "#948979" }}
                rows="4"
                whileFocus={{ scale: 1.02 }}
                placeholder="Describe your task..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{ color: "#222832" }}
                >
                  Status
                </label>
                <select
                  value={newTask.status}
                  onChange={(e) =>
                    setNewTask({ ...newTask, status: e.target.value })
                  }
                  className={dropdownClass}
                >
                  <option value="to do">To Do</option>
                  <option value="doing">Doing</option>
                  <option value="done">Done</option>
                </select>
              </div>

              <div>
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{ color: "#222832" }}
                >
                  Priority
                </label>
                <select
                  value={newTask.priority}
                  onChange={(e) =>
                    setNewTask({ ...newTask, priority: e.target.value })
                  }
                  className={dropdownClass}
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
                className="block text-sm font-semibold mb-2"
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
                className="w-full p-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
                style={{ borderColor: "#948979" }}
              />
            </div>

            <div className="flex justify-end space-x-4 pt-6">
              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-xl border-2 font-semibold hover:bg-gray-50 transition-all duration-300"
                style={{ borderColor: "#948979", color: "#222832" }}
              >
                Cancel
              </motion.button>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-xl text-white font-semibold hover:opacity-90 transition-all duration-300 shadow-lg"
                style={{ backgroundColor: "#948979" }}
              >
                Add Task
              </motion.button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </ModalPortal>
  );
};

// Main Component
const Manage = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState({
    status: "all",
    priority: "all",
    search: "",
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch tasks from backend
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filter.status !== "all") params.append("status", filter.status);
      if (filter.priority !== "all") params.append("priority", filter.priority);
      if (filter.search) params.append("search", filter.search);

      const response = await axios.get(
        `http://localhost:5000/api/tasks?${params}`,
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        setTasks(response.data.tasks);
      }
    } catch (error) {
      console.error("Error fetching tasks:", error);
      alert("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  // Handle search with button
  const handleSearch = () => {
    fetchTasks();
  };

  // Add a new task
  const addTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  // Update a task
  const updateTask = async (taskId, updates) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/tasks/${taskId}`,
        updates,
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        setTasks((prev) =>
          prev.map((task) =>
            task._id === taskId ? { ...task, ...updates } : task
          )
        );
      }
    } catch (error) {
      console.error("Error updating task:", error);
      alert(error.response?.data?.message || "Failed to update task");
    }
  };

  // Delete a task
  const deleteTask = async (taskId) => {
    try {
      const response = await axios.delete(
        `http://localhost:5000/api/tasks/${taskId}`,
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        setTasks((prev) => prev.filter((task) => task._id !== taskId));
      }
    } catch (error) {
      console.error("Error deleting task:", error);
      alert(error.response?.data?.message || "Failed to delete task");
    }
  };

  // Update task status
  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const response = await axios.patch(
        `http://localhost:5000/api/tasks/${taskId}/status`,
        { status: newStatus },
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        setTasks((prev) =>
          prev.map((task) =>
            task._id === taskId ? { ...task, status: newStatus } : task
          )
        );
      }
    } catch (error) {
      console.error("Error updating status:", error);
      alert(error.response?.data?.message || "Failed to update status");
    }
  };

  // Update task priority
  const handlePriorityChange = async (taskId, newPriority) => {
    try {
      const response = await axios.patch(
        `http://localhost:5000/api/tasks/${taskId}/priority`,
        { priority: newPriority },
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        setTasks((prev) =>
          prev.map((task) =>
            task._id === taskId ? { ...task, priority: newPriority } : task
          )
        );
      }
    } catch (error) {
      console.error("Error updating priority:", error);
      alert(error.response?.data?.message || "Failed to update priority");
    }
  };

  // Start editing a task
  const startEditing = (task) => {
    setEditingTask({ ...task });
  };

  // Save edited task
  const saveEdit = () => {
    if (editingTask) {
      updateTask(editingTask._id, editingTask);
      setEditingTask(null);
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingTask(null);
  };

  // Filter tasks based on selected filters
  const filteredTasks = tasks.filter((task) => {
    // Status filter
    if (filter.status !== "all" && task.status !== filter.status) return false;

    // Priority filter
    if (filter.priority !== "all" && task.priority !== filter.priority)
      return false;

    // Search filter
    if (
      filter.search &&
      !task.title.toLowerCase().includes(filter.search.toLowerCase()) &&
      !task.description.toLowerCase().includes(filter.search.toLowerCase())
    )
      return false;

    return true;
  });

  // Group tasks by status
  const tasksByStatus = {
    "to do": filteredTasks.filter((task) => task.status === "to do"),
    doing: filteredTasks.filter((task) => task.status === "doing"),
    done: filteredTasks.filter((task) => task.status === "done"),
  };

  // Status columns configuration
  const statusColumns = [
    { id: "to do", title: "To Do", color: "#948979" },
    { id: "doing", title: "Doing", color: "#948979" },
    { id: "done", title: "Done", color: "#948979" },
  ];

  // Get priority color
  const getPriorityColor = (priority) => {
    const option = priorityOptions.find((opt) => opt.value === priority);
    return option ? option.color : "#948979";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-white text-xl">Loading tasks...</div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen p-8 transition-all duration-500"
      style={{ backgroundColor: "#222832" }}
    >
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-bold mb-4 text-center pt-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
      >
        Task Manager
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-xl text-center mb-12 text-gray-300"
      >
        Organize your work with style and efficiency
      </motion.p>

      {/* Header with Add Button */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-col md:flex-row justify-between items-center mb-8 max-w-6xl mx-auto gap-6"
      >
        <div className="flex-1 max-w-md w-full">
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <motion.input
              type="text"
              placeholder="Search tasks..."
              value={filter.search}
              onChange={(e) => setFilter({ ...filter, search: e.target.value })}
              className="w-full p-4 pl-12 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300 bg-white"
              style={{ borderColor: "#948979" }}
              whileFocus={{ scale: 1.02 }}
            />
            <motion.button
              onClick={handleSearch}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all duration-300"
            >
              Search
            </motion.button>
          </div>
        </div>

        <motion.button
          onClick={() => setIsModalOpen(true)}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 rounded-xl text-white font-semibold hover:opacity-90 transition-all duration-300 flex items-center shadow-lg hover:shadow-xl"
          style={{ backgroundColor: "#948979" }}
        >
          <Plus size={20} className="mr-2" />
          Add Task
        </motion.button>
      </motion.div>

      {/* Filter Options */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-xl mb-8 max-w-6xl mx-auto border border-gray-200"
      >
        <div className="flex flex-wrap gap-6 items-end">
          <div>
            <label
              className="block text-sm font-semibold mb-2"
              style={{ color: "#222832" }}
            >
              Status Filter
            </label>
            <select
              value={filter.status}
              onChange={(e) => setFilter({ ...filter, status: e.target.value })}
              className={dropdownClass}
              style={{ borderColor: "#948979" }}
            >
              <option value="all">All Statuses</option>
              <option value="to do">To Do</option>
              <option value="doing">Doing</option>
              <option value="done">Done</option>
            </select>
          </div>

          <div>
            <label
              className="block text-sm font-semibold mb-2"
              style={{ color: "#222832" }}
            >
              Priority Filter
            </label>
            <select
              value={filter.priority}
              onChange={(e) =>
                setFilter({ ...filter, priority: e.target.value })
              }
              className="p-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
              style={{ borderColor: "#948979" }}
            >
              <option value="all">All Priorities</option>
              {priorityOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* <motion.button
            onClick={handleSearch}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl text-white font-semibold hover:opacity-90 transition-all duration-300"
            style={{ backgroundColor: "#948979" }}
          >
            Apply Filters
          </motion.button> */}

          {/* <motion.button
            onClick={() => {
              setFilter({ status: "all", priority: "all", search: "" });
              fetchTasks();
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl border-2 font-semibold hover:bg-gray-50 transition-all duration-300"
            style={{ borderColor: "#948979", color: "#222832" }}
          >
            Clear Filters
          </motion.button> */}
        </div>
      </motion.div>

      {/* Task Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {statusColumns.map((column, columnIndex) => (
          <motion.div
            key={column.id}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: columnIndex * 0.1 + 0.5, duration: 0.6 }}
            className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-gray-200"
          >
            <motion.h2
              className="text-xl font-bold mb-6 text-center p-4 rounded-xl text-white shadow-lg"
              style={{ backgroundColor: column.color }}
              whileHover={{ scale: 1.02 }}
            >
              {column.title}{" "}
              <span className="text-sm font-normal bg-white/20 px-2 py-1 rounded-full ml-2">
                ({tasksByStatus[column.id].length})
              </span>
            </motion.h2>

            <div className="min-h-96 space-y-4">
              <AnimatePresence mode="popLayout">
                {tasksByStatus[column.id].map((task, taskIndex) => (
                  <motion.div
                    key={task._id}
                    layout
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: -20 }}
                    transition={{ duration: 0.3, delay: taskIndex * 0.1 }}
                    className="group p-6 rounded-xl border-2 relative hover:shadow-lg transition-all duration-300"
                    style={{
                      borderColor: column.color,
                      backgroundColor: "#ffffff",
                    }}
                    whileHover={{ scale: 1.02, y: -2 }}
                  >
                    {editingTask && editingTask._id === task._id ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-4"
                      >
                        <input
                          type="text"
                          value={editingTask.title}
                          onChange={(e) =>
                            setEditingTask({
                              ...editingTask,
                              title: e.target.value,
                            })
                          }
                          className="w-full p-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
                          style={{ borderColor: "#948979" }}
                        />
                        <textarea
                          value={editingTask.description}
                          onChange={(e) =>
                            setEditingTask({
                              ...editingTask,
                              description: e.target.value,
                            })
                          }
                          className="w-full p-3 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300 resize-none"
                          style={{ borderColor: "#948979" }}
                          rows="3"
                        />
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label
                              className="block text-sm font-semibold mb-1"
                              style={{ color: "#222832" }}
                            >
                              Status
                            </label>
                            <select
                              value={editingTask.status}
                              onChange={(e) =>
                                setEditingTask({
                                  ...editingTask,
                                  status: e.target.value,
                                })
                              }
                              className="w-full p-2 border-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
                              style={{ borderColor: "#948979" }}
                            >
                              <option value="to do">To Do</option>
                              <option value="doing">Doing</option>
                              <option value="done">Done</option>
                            </select>
                          </div>

                          <div>
                            <label
                              className="block text-sm font-semibold mb-1"
                              style={{ color: "#222832" }}
                            >
                              Priority
                            </label>
                            <select
                              value={editingTask.priority}
                              onChange={(e) =>
                                setEditingTask({
                                  ...editingTask,
                                  priority: e.target.value,
                                })
                              }
                              className="w-full p-2 border-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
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
                            className="block text-sm font-semibold mb-1"
                            style={{ color: "#222832" }}
                          >
                            Due Date
                          </label>
                          <input
                            type="date"
                            value={editingTask.dueDate || ""}
                            onChange={(e) =>
                              setEditingTask({
                                ...editingTask,
                                dueDate: e.target.value,
                              })
                            }
                            className="w-full p-2 border-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300"
                            style={{ borderColor: "#948979" }}
                          />
                        </div>

                        <div className="flex justify-end space-x-3 pt-2">
                          <motion.button
                            onClick={cancelEdit}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-4 py-2 rounded-lg border-2 font-semibold hover:bg-gray-50 transition-all duration-300"
                            style={{ borderColor: "#948979", color: "#222832" }}
                          >
                            Cancel
                          </motion.button>
                          <motion.button
                            onClick={saveEdit}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-4 py-2 rounded-lg text-white font-semibold hover:opacity-90 transition-all duration-300"
                            style={{ backgroundColor: "#948979" }}
                          >
                            Save
                          </motion.button>
                        </div>
                      </motion.div>
                    ) : (
                      <>
                        <div className="flex justify-between items-start mb-4">
                          <h3
                            className="text-lg font-bold leading-tight"
                            style={{ color: "#222832" }}
                          >
                            {task.title}
                          </h3>
                          <span
                            className="text-xs px-3 py-1 rounded-full text-white font-semibold shadow-sm"
                            style={{
                              backgroundColor: getPriorityColor(task.priority),
                            }}
                          >
                            {task.priority.toUpperCase()}
                          </span>
                        </div>

                        <p className="text-gray-600 mb-4 leading-relaxed">
                          {task.description}
                        </p>

                        {task.dueDate && (
                          <div
                            className="flex items-center gap-2 mb-4 text-sm"
                            style={{ color: "#948979" }}
                          >
                            <Calendar size={16} />
                            <span>
                              Due: {new Date(task.dueDate).toLocaleDateString()}
                            </span>
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-3 mb-4">
                          <div>
                            <label
                              className="block text-xs font-semibold mb-1"
                              style={{ color: "#222832" }}
                            >
                              Status
                            </label>
                            <select
                              value={task.status}
                              onChange={(e) =>
                                handleStatusChange(task._id, e.target.value)
                              }
                              className="w-full p-2 border-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-opacity-20 text-sm transition-all duration-300"
                              style={{ borderColor: "#948979" }}
                            >
                              <option value="to do">To Do</option>
                              <option value="doing">Doing</option>
                              <option value="done">Done</option>
                            </select>
                          </div>

                          <div>
                            <label
                              className="block text-xs font-semibold mb-1"
                              style={{ color: "#222832" }}
                            >
                              Priority
                            </label>
                            <select
                              value={task.priority}
                              onChange={(e) =>
                                handlePriorityChange(task._id, e.target.value)
                              }
                              className="w-full p-2 border-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-opacity-20 text-sm transition-all duration-300"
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

                        <div className="flex justify-end space-x-2 transition-all duration-300">
                          <motion.button
                            onClick={() => startEditing(task)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 rounded-lg text-white text-sm hover:opacity-90 transition-all duration-300 shadow-sm"
                            style={{ backgroundColor: "#948979" }}
                          >
                            <Edit2 size={14} />
                          </motion.button>
                          <motion.button
                            onClick={() => {
                              if (
                                window.confirm(
                                  "Are you sure you want to delete this task?"
                                )
                              ) {
                                deleteTask(task._id);
                              }
                            }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 rounded-lg border-2 text-sm hover:bg-red-50 transition-all duration-300 shadow-sm"
                            style={{ borderColor: "#dc2626", color: "#dc2626" }}
                          >
                            <Trash2 size={14} />
                          </motion.button>
                        </div>
                      </>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {tasksByStatus[column.id].length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-gray-400 py-12"
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.05, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="text-6xl mb-4"
                  >
                    📝
                  </motion.div>
                  <p className="text-lg font-medium">
                    No tasks in {column.title}
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Task Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <AddTaskModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onAddTask={addTask}
          />
        )}
      </AnimatePresence>

      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="mt-12 text-center"
      >
        <p className="text-lg text-white/80 font-medium">
          Use the status and priority dropdowns to manage your tasks
        </p>
        <p className="text-sm text-white/60 mt-2">
          Click Edit to modify task details or Delete to remove tasks
        </p>
      </motion.div>
    </div>
  );
};

export default Manage;

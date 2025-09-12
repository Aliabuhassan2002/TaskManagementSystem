import React, { useState, useEffect, Profiler } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  User,
  Mail,
  Info,
  LogIn,
  UserPlus,
  Settings,
  Plus,
  Edit3,
  Trash2,
  Check,
  Filter,
  Search,
  Menu,
  X,
  Heart,
  Github,
  Twitter,
  Linkedin,
} from "lucide-react";
function About() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          className="text-4xl md:text-6xl font-bold text-white mb-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          About TaskFlow
        </motion.h1>

        <motion.div
          className="bg-[#222831]/50 backdrop-blur-sm p-8 rounded-2xl border border-[#393E46] mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            TaskFlow is a modern, intuitive task management system designed to
            help you stay organized and productive. Built with the latest web
            technologies, it provides a seamless experience for managing your
            daily tasks and projects.
          </p>

          <h2 className="text-2xl font-semibold text-white mb-4">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Kanban-style task board with To-Do, Doing, and Done columns",
              "Easy task creation, editing, and deletion",
              "Advanced filtering options (All, Pending, Completed)",
              "Beautiful animations and smooth transitions",
              "Responsive design for all devices",
              "User authentication and personal profiles",
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-start space-x-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <div className="w-2 h-2 bg-[#948979] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-300">{feature}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="bg-[#222831]/50 backdrop-blur-sm p-6 rounded-xl border border-[#393E46]">
            <h3 className="text-xl font-semibold text-white mb-3">Mission</h3>
            <p className="text-gray-300">
              To provide an elegant, efficient solution for task management that
              helps individuals and teams achieve their goals with clarity and
              focus.
            </p>
          </div>

          <div className="bg-[#222831]/50 backdrop-blur-sm p-6 rounded-xl border border-[#393E46]">
            <h3 className="text-xl font-semibold text-white mb-3">Vision</h3>
            <p className="text-gray-300">
              To become the go-to platform for task management, combining
              simplicity with powerful features to enhance productivity
              worldwide.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default About;

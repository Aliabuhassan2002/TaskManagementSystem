TaskFlow - Task Management System
A full-stack MERN (MongoDB, Express.js, React, Node.js) application for managing tasks with user authentication and a beautiful UI.

🚀 Features
User Authentication - Register, login, and logout functionality

Task Management - Create, read, update, and delete tasks

Responsive Design - Works on desktop and mobile devices

Modern UI - Built with Tailwind CSS and Framer Motion animations

RESTful API - Clean backend architecture with Express.js

User Profiles - Personalized user accounts and profiles

🛠️ Tech Stack
Frontend
React - UI framework

React Router - Navigation and routing

Tailwind CSS - Styling

Framer Motion - Animations

Lucide React - Icons

Backend
Node.js - Runtime environment

Express.js - Web framework

MongoDB - Database

Mongoose - ODM for MongoDB

JWT - Authentication tokens

bcryptjs - Password hashing

Cookie-parser - Cookie management

📋 Prerequisites
Before running this project, make sure you have the following installed:

Node.js (v14 or higher)

npm or yarn package manager

MongoDB (local installation or MongoDB Atlas account)

🚀 Installation & Setup
1. Clone the Repository
bash
git clone <your-repository-url>
cd TaskManagementSystem
2. Backend Setup
bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment variables file
touch .env
Add the following to your .env file:

env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=30d
3. Frontend Setup
bash
# Navigate to frontend directory (if separate)
cd ../frontend

# Install dependencies
npm install

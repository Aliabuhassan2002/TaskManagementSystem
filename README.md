# Task Flow - Task Management System

[Mockup](https://www.figma.com/design/5f4jLT0gOxiOAlbhjADWS7/Untitled?node-id=0-1&t=cB9UOCA6D7PbIrcI-1)
---
🚀 Features:
- ## User Authentication
- ## Task Management
- ## Responsive Design
- ## Modern UI
- ## RESTful API
- ## User Profiles
---
Tech Stack
- React.js
- Node.js
- Express.js
- MongoDB

## ⚙️ Prerequisites
Before running this project, install the following:  

- [Node.js](https://nodejs.org/) (v16+ recommended)  
- npm or yarn package manager  

---

## 📂 Project Structure
```bash
project-root/
│── backend/         # Express + MongoDB API
│   ├── models/      # Mongoose models
│   ├── routes/      # Express routes
│   ├── middlewares/      # auth
│   ├── controllers/ # Business logic
│   └── server.js    
│
│── frontend/        # React app
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md

```
## Backend Setup
```bash
cd backend
npm i
create .env file
```
## create .env file contain:(shouldn't be shared)
```bash
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://ali:1234@cluster0.db87k7p.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=your_super_secret_jwt_key_here
FRONTEND_URL= http://localhost:5173
```
## Frontend Setup:
```bash
cd frontend
npm i
```
## How to Run:
in the backend:
```bash
cd bacend
node --watch server.js
```
at the same time run the frontend :
```bash
cd frontend
npm run dev
```

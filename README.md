# 📝 Task Manager – Kanban Board (MERN)

A modern **Task Management Web Application** with authentication and a **Kanban-style dashboard**, built as part of the *Frontend Developer Intern assignment*.

This project demonstrates **frontend engineering skills**, **backend integration**, **authentication**, and **scalable project structure** using the MERN stack.

---

## 🚀 Features

### 🔐 Authentication

* User Registration
* User Login
* User Logout
* JWT-based authentication
* Protected routes (Dashboard accessible only after login)
* Password hashing using bcrypt

### 📊 Dashboard (Kanban Board)

* Personalized dashboard with logged-in user’s name
* Kanban board with columns:

  * 📝 Todo
  * ⚡ In Progress
  * ✅ Done
* Drag & Drop tasks between columns (native HTML5 Drag & Drop)
* Task status updates in real-time
* Create new tasks
* Secure task access (user-specific tasks)

### 🎨 UI / UX

* Responsive design
* Modern UI using **Tailwind CSS**
* Clean and intuitive layout
* Mobile-friendly structure

---

## 🛠 Tech Stack

### Frontend

* React.js (Vite)
* Tailwind CSS
* React Router
* Axios
* Context API (Auth management)

### Backend

* Node.js
* Express.js
* MongoDB + Mongoose
* JWT (Authentication)
* bcryptjs (Password hashing)

---

## 📂 Project Structure

```
root
│
├── client
│   ├── src
│   │   ├── api
│   │   ├── context
│   │   ├── pages
│   │   ├── routes
│   │   └── main.jsx
│   └── package.json
│
├── server
│   ├── config
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env` file inside the **server** folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

---

## ▶️ How to Run the Project Locally

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

---

### 2️⃣ Start Backend

```bash
cd server
npm install
npm run dev
```

Server runs on:

```
http://localhost:5000
```

---

### 3️⃣ Start Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## 🔐 API Endpoints

### Auth

| Method | Endpoint             | Description   |
| ------ | -------------------- | ------------- |
| POST   | `/api/auth/register` | Register user |
| POST   | `/api/auth/login`    | Login user    |
| POST   | `/api/auth/logout`   | Logout user   |

### Tasks

| Method | Endpoint         | Description        |
| ------ | ---------------- | ------------------ |
| GET    | `/api/tasks`     | Get all user tasks |
| POST   | `/api/tasks`     | Create task        |
| PUT    | `/api/tasks/:id` | Update task        |
| DELETE | `/api/tasks/:id` | Delete task        |

---

## 🔒 Security Practices

* Passwords hashed using bcrypt
* JWT token validation middleware
* Protected backend routes
* User-specific data access
* No sensitive data exposed to client

---

## 🧠 Key Highlights

* No external drag-and-drop library used
* Native HTML5 Drag & Drop API
* Clean, readable, and scalable codebase
* Real-world Kanban workflow
* Designed with best practices in mind

---

## 👤 Author

**Aishwarya M**
Frontend / MERN Developer

---

# 🎥 Live Session Web App

A full-stack **MERN (MongoDB, Express, React, Node.js)** web application for creating and joining live video sessions.  
The project is divided into two parts: **Frontend (React + Vite + Tailwind CSS)** and **Backend (Node.js + Express + MongoDB)**.

---

## 🚀 Project Structure

```
project-root/
│
├── frontend/        # React (Vite + Tailwind CSS)
│   ├── src/
│   ├── package.json
│   └── ...
│
└── backend/         # Node.js + Express + MongoDB
    ├── utils/
    ├── routes/
    ├── controllers/
    ├── models/
    ├── package.json
    └── ...
```

---

## ⚙️ Prerequisites

Before you begin, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or above)
- [npm](https://www.npmjs.com/)
- [MongoDB](https://www.mongodb.com/try/download/community) (local or cloud e.g. MongoDB Atlas)

---

## 🧩 Environment Variables

Create a `.env` file inside the **backend** folder and configure it like this:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/liveSessionDB
```

*(You can replace with your MongoDB Atlas connection string if using cloud database.)*

---

## 🖥️ Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the frontend development server:
   ```bash
   npm run dev
   ```
4. The app will start at:
   ```
   http://localhost:5173
   ```

---

## ⚙️ Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend server:
   ```bash
   npm start
   ```
4. The server will run on:
   ```
   http://localhost:5000
   ```

---

## 🔗 Connecting Frontend & Backend

Make sure the frontend API calls point to:
```
http://localhost:5000/api
```

If you’re using Axios, your base URL should look like:
```js
axios.post("http://localhost:5000/api/session/start", { ...data });
```

---

## 🎬 Features

✅ Create and join live sessions  
✅ Video player with full controls (supports MP4, MKV, WEBM, OGG)  
✅ Dynamic session management  
✅ Responsive UI with Tailwind CSS  
✅ Modular backend using Express and Mongoose  
✅ Environment-based configuration

---

## 🧰 Tech Stack

**Frontend:** React (Vite), Tailwind CSS, Axios  
**Backend:** Node.js, Express.js, MongoDB, Mongoose  
**Utilities:** asyncHandler, ApiResponse class, dotenv  

---


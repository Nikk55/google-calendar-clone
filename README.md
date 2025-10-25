# 🗓️ Google Calendar Clone — Full Stack MERN Project

A **high-fidelity Google Calendar Clone** built using **React (Vite)**, **Redux Toolkit**, **Node.js**, and **MongoDB**.  
This project replicates core Google Calendar functionalities — event creation, modification, deletion, and visualization —  
with smooth UI interactions, logical data handling, and backend synchronization.

---

## 🚀 Features

### 🌐 Frontend
- 📅 **Multiple Views** — Switch between **Month**, **Week**, and **Day** layouts.
- ✨ **Interactive Modals** — Create, edit, or delete events directly from the UI.
- ⚡ **Real-time Updates** — Changes reflect instantly through Redux state management.
- 📱 **Responsive Design** — Clean, adaptive layout that works across devices.
- 🎨 **Modern UI/UX** — Professional Google Calendar–like design built with `.module.css` for scoped styling.

### 🧠 Backend
- 🌍 **REST APIs** built using **Node.js + Express**.
- 🧾 **CRUD Operations** for event creation, modification, and deletion.
- 🗃️ **MongoDB (Mongoose)** integration for data persistence.
- ⚙️ Clean, maintainable folder structure (Models, Routes, Controllers).

---

## 🧩 Tech Stack

| Layer | Technology Used |
|--------|----------------|
| **Frontend** | React (Vite), Redux Toolkit, Axios, date-fns, CSS Modules |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB + Mongoose |
| **Build Tools** | Vite, npm |
| **Version Control** | Git + GitHub |

---

## 📁 Folder Structure

google-calendar-clone/
├── backend/
│ ├── server.js
│ ├── routes/
│ ├── models/
│ └── .env
│
└── frontend/
├── src/
│ ├── components/
│ ├── store/
│ ├── api/
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css
├── package.json
└── vite.config.js


---

## ⚙️ Setup & Run Instructions

### 🧠 Prerequisites
Ensure you have installed:
- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB Compass or Atlas](https://www.mongodb.com/try/download/compass)
- npm (comes with Node)

---

### 🔧 1️⃣ Backend Setup
```bash
# Go to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
# Add this line:
MONGO_URI=mongodb://127.0.0.1:27017/googleCalendarDB

# Run server
npm start

Your backend should now be running on:
👉 http://localhost:5000/api/events


# Go to frontend folder
cd ../frontend

# Install dependencies
npm install

# Run development server
npm run dev

Frontend runs on:
👉 http://localhost:5173

🧠 Architecture Overview

This project follows a clean MERN Architecture:

🖼️ Frontend (React + Redux)

CalendarView.jsx handles the Month/Week/Day switching logic.

EventModal.jsx manages create/edit/delete functionality.

Redux Toolkit handles API communication and local state updates.

⚙️ Backend (Node.js + Express)

Routes under /api/events handle CRUD operations.

MongoDB stores event details with timestamps.

Follows RESTful principles with modular folder structure.

🔄 Data Flow

Frontend (React) → Axios → Express API → MongoDB → Response → Redux State Update

🧮 Business Logic & Edge Cases

Prevents empty title submissions.

Events fetched and displayed chronologically.

Handles all CRUD (Create, Read, Update, Delete) operations safely.

Validates MongoDB ObjectIDs to prevent invalid access.

✨ UI Highlights

Smooth transitions between Month, Week, and Day views.

Hover effects, responsive grid, and subtle shadows for modern design.

Styled using CSS Modules to avoid class conflicts.

🧭 Future Enhancements

🔁 Recurring Events (e.g., daily/weekly meetings)

🕐 Event Overlap Detection

🔔 Reminders/Notifications

🌙 Dark Mode Theme

🌐 User Authentication (Login/Register)

☁️ Deployed Backend (Render/Railway) Integration

🖼️ Screenshots

(Add screenshots before submission for visual proof)

Month View	Week View	Day View	Modal

	
	
	
🧑‍💻 Contributors / Collaborators

As per assignment guidelines:

@Naman-Bhalla

@raun

@NikhilVarshney (You)

🏁 Submission Summary

✅ Full Stack (Frontend + Backend)
✅ CRUD Functionalities
✅ Month / Week / Day Views
✅ Responsive High-Fidelity UI
✅ Modular Code with Redux Toolkit
✅ MongoDB Data Persistence
✅ Ready for Review & Deployment

💬 Author

👨‍💻 Nikhil Varshney
MERN Stack Developer
📧 Email: (Your email here)
🔗 Portfolio / GitHub: github.com/NikhilVarshney

“A good project isn’t just about code — it’s about clarity, consistency, and completeness. This project reflects all three.” ✨
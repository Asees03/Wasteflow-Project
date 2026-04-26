# 🌱 EcoSync - Smart Waste Management Web App

EcoSync is a modern, full-stack waste management platform designed to facilitate waste reporting, schedule pickups, enhance recycling awareness, and manage waste systematically.

## ✨ Features

- **Waste Reporting** report waste by uploading an image and pinning the location on an interactive map.
- **Schedule Pickups** easy booking for household or bulk waste collection.
- **Eco Points & Leaderboard** gamified system to encourage recycling and eco-friendly habits.
- **AI Chatbot (EcoBot)** intelligent automated guidance for all waste management queries.
- **Stunning UI** built with Tailwind CSS, Framer Motion, Dark/Light modes, and a modern glassmorphism aesthetic.
- **Full-Stack Features** JWT Authentication, MongoDB Integration, and Multer Image Uploads.

## 🛠️ Technology Stack

**Frontend:**
- React.js (Vite)
- Tailwind CSS
- Framer Motion (Animations)
- React Router DOM
- Leaflet & React-Leaflet (Interactive Maps)
- Lucide React (Icons)

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose
- JWT (JSON Web Tokens)
- Bcrypt.js
- Multer (Image uploads)

---

## 🚀 Setup & Installation Guide

Follow these steps to run the application locally.

### 1. Prerequisites
- Node.js installed (v16+ recommended)
- MongoDB installed locally or a MongoDB Atlas URI

### 2. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server (uses nodemon):
   ```bash
   npm run dev
   # OR
   node server.js
   ```
   *The backend will run on `http://localhost:5000`*

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on `http://localhost:5173`*

---

## 📸 Sample UI Previews

1. **Home Page (Landing):** Features a beautiful dynamic hero section with animated statistics. Glassmorphism effect in the stat cards. Dark mode auto-switches theme flawlessly.
2. **Report Waste Page:** Dual-layout with an image dropzone on the left and an interactive Leaflet map on the right to pinpoint exactly where waste needs collecting.
3. **Dashboard:** Summarizes the user's activity, pending requests, resolved issues, and total recycled amount. Features an 'Eco Points' display to highlight gamification.
4. **Chatbot Component:** An omnipresent floating chat icon (bottom right) that opens `EcoBot`, an AI assistant built-in to the interface to answer scheduling and recycling questions.

---

## 🌍 Deployment Strategy

**Frontend (Vercel):**
1. Push the repository to GitHub.
2. Un-ignore `frontend` from git track if nested, or deploy directly.
3. In Vercel, set the build command to `npm run build` and output directory to `dist`.

**Backend (Render / Heroku):**
1. Set up a Web Service on Render.
2. Supply environment variables (`MONGODB_URI`, `JWT_SECRET`).
3. Deploy!

### 🎤 Demo Script for Presentation
- **Introduction:** "Welcome to EcoSync. We aim to revolutionize urban waste management by incentivizing recycling." 
- **Demo Dashboard & Theme:** Show Dark/Light mode toggle. Open Dashboard to show progress.
- **Reporting Flow:** Tap "Report Waste", upload a sample garbage photo, drop a pin on the map.
- **Scheduling:** Go to "Schedule Pickup," select "Bulky Waste" and schedule it. 
- **AI Assist:** Open the Chatbot. Ask "How do I recycle plastic?" Show instant guiding response.

*Developed with React, Express, MongoDB and Tailwind css.*

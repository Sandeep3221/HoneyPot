# 🍯 HoneyPot

![HoneyPot OS Dashboard](https://img.shields.io/badge/Status-Active-brightgreen.svg)
![Tech Stack](https://img.shields.io/badge/Tech-MERN%20%7C%20Next.js%20%7C%20Socket.io-blue)
![License](https://img.shields.io/badge/License-MIT-purple.svg)

HoneyPot is a full-stack cybersecurity monitoring application designed to trap, log, and visualize malicious web requests in real-time. By exposing fake vulnerabilities (like `/wp-admin` or `/.env`), the system captures information about attackers and streams it directly to a sleek, terminal-inspired Next.js dashboard.

---

Live Backend URL = https://honeypot-j4nd.onrender.com

## ✨ Features

- **Fake Endpoints (Traps):** Simulates vulnerable routes commonly scanned by automated bots and hackers.
- **Real-Time Live Feed:** Utilizes Socket.io to instantly stream incoming attacks to the dashboard without refreshing.
- **Threat Intelligence:** Extracts attacker IP, Geographical Location (Country & City), Browser, OS, and requested route.
- **Analytics Dashboard:** Beautiful and interactive charts visualizing threat patterns, top targeted routes, and attack origins.
- **Terminal UI:** Clean, dark-mode, hacker-style interface designed for cybersecurity operations.
- **Admin Authentication:** JWT-based single-admin login with HTTP-only cookies. Dashboard is protected — only you can access it.

---

## 🛠️ Architecture & Tech Stack

The project is split into two main directories: `backend` and `frontend`.

### Backend
- **Node.js & Express.js:** Handles routing and middleware.
- **MongoDB & Mongoose:** Stores the attack logs securely.
- **Socket.io:** Emits real-time events when an attack is logged.
- **GeoIP-lite & UA-Parser:** Analyzes IP locations and user-agent strings.

### Frontend
- **Next.js (App Router):** Fast, React-based frontend framework.
- **Tailwind CSS v4:** Styling the terminal-like user interface.
- **Recharts:** Rendering dynamic and responsive data charts.
- **Axios & Socket.io-client:** Communicating with the backend API and listening to the web socket.

---

## 🚀 Getting Started

Follow these instructions to get the HoneyPot running on your local machine.

### Prerequisites
- [Node.js](https://nodejs.org/en/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/) (Local installation or Atlas URI)

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `backend/.env`:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   CLIENT_URL=http://localhost:3000
   ADMIN_EMAIL=admin@honeypot.io
   ADMIN_PASSWORD=admin123
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The backend runs on `http://localhost:5000`.*

### 2. Frontend Setup

1. Open a new terminal window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `frontend/.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The dashboard runs on `http://localhost:3000`.*

---

## 🔐 Authentication

The dashboard is protected by a single admin account. Credentials are set in `backend/.env`:

| Variable | Default |
|---|---|
| `ADMIN_EMAIL` | `admin@honeypot.io` |
| `ADMIN_PASSWORD` | `admin123` |

- Visiting `/` or `/live` without logging in redirects you to `/login`.
- After login, a JWT is stored in an HTTP-only cookie (valid for 7 days).
- There is no registration — only one admin account exists.
- **Change the defaults before deploying.**

---

## 🎣 How to test the HoneyPot

Once both servers are running, try accessing any of the following fake endpoints on the backend (`http://localhost:5000`):

- `/admin`
- `/login`
- `/wp-admin`
- `/.env`
- `/phpmyadmin`
- `/dashboard`
- `/config`
- `/administrator`
- `/api/admin`

You will receive a `403 Access Denied` response, but if you look at your frontend dashboard (`http://localhost:3000/live`), you will instantly see your request logged in the Live Feed!

---

## ⚠️ Disclaimer

This project is intended for educational and defensive purposes only. Do not use this software for malicious activities. The developers assume no liability for misuse.

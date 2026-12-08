# MediSlot Clinic Appointment Booking System (ITUE301 · Set B)

## Folder Structure
- `frontend/` — React + Vite client application
- `backend/` — Express.js + MongoDB (Mongoose) REST API

## Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local `mongod` or MongoDB Atlas)

## MongoDB Setup
1. Start MongoDB locally (or obtain a MongoDB Atlas connection string).
2. Copy `backend/.env.example` to `backend/.env` and update `MONGO_URI`, `JWT_SECRET`, and `PORT`.

## Running the Backend
```bash
cd backend
npm install
npm start
# or: node server.js
```

## Running the Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

---

## Task 2: Lazy Loading Bundle Size Comparison
_To be recorded after Task 2 implementation._

| Build Stage | Main JS Bundle Size |
| --- | --- |
| Before `React.lazy` | — |
| After `React.lazy` | — |

## Task 3: Richardson Maturity Model Level
_To be completed after Task 3 implementation._

## Task 5: Caching Response Time Evidence
_To be recorded after Task 5 implementation._

| Request | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
| --- | --- | --- |
| 1 | — | — |
| 2 | — | — |
| 3 | — | — |
| **Average** | — | — |

## Task 5: Scaling Analysis
_To be completed after Task 5 implementation._

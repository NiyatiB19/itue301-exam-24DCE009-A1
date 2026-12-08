# MediSlot Clinic Appointment Booking System (ITUE301 · Set B)

## Folder Structure
- `frontend/` — React + Vite client application
- `backend/` — Express.js + MongoDB (Mongoose) REST API

## Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local `mongod` or MongoDB Atlas)

## MongoDB Setup
1. Start MongoDB locally (or obtain a MongoDB Atlas connection string).
2. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`, `JWT_SECRET`, and `PORT`.
3. Seed sample doctors and test accounts:
   ```bash
   cd backend
   node seed.js
   ```
   Seeded accounts:
   - Patient: `patient@medislot.com` / `patient123`
   - Doctor: `doctor@medislot.com` / `doctor123`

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

| Build Stage | Main JS Bundle Size |
| --- | --- |
| Before `React.lazy` | `335.48 kB` (`dist/assets/index-BbI-2Qro.js`, gzip `109.22 kB`) |
| After `React.lazy` | `336.14 kB` (`dist/assets/index-D6Y-vlTN.js`, gzip `109.55 kB`) + separate `DoctorPanel` chunk `3.47 kB` (`dist/assets/DoctorPanel-Dzz16sO2.js`) |

---

## Task 3: Richardson Maturity Model Level

This API reaches **Level 2 (HTTP Verbs & Status Codes)** of the Richardson Maturity Model.
It models entities as resource URIs (`/api/v1/doctors`, `/api/v1/appointments`), uses appropriate HTTP methods (`GET`, `POST`, `PATCH`), and returns accurate HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`), without implementing Level 3 HATEOAS hypermedia links.

---

## Task 5: Caching Response Time Evidence

> Record 3 `X-Cache: MISS` and 3 `X-Cache: HIT` response times for `GET /api/v1/doctors` in Postman and fill in the table below:

| Request | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
| --- | --- | --- |
| 1 | _fill from Postman_ | _fill from Postman_ |
| 2 | _fill from Postman_ | _fill from Postman_ |
| 3 | _fill from Postman_ | _fill from Postman_ |
| **Average** | _avg MISS ms_ | _avg HIT ms_ |

**Interpretation:** Cache hits are significantly faster than cache misses because `HIT` responses are served directly from in-memory `node-cache` without querying MongoDB over the network/disk.

---

## Task 5: Scaling Analysis (3 Instances Behind a Load Balancer)

Running 3 backend instances behind a load balancer breaks in-process state and violates stateless service design: (1) `node-cache` is local to each instance, so `PATCH /doctors/:id` only invalidates one instance's cache while the other two serve stale availability—replace it with a shared **Redis** cache; (2) `EventEmitter` only notifies listeners in the same process (and duplicates or drops reminders on crashes/restarts)—replace it with a distributed message queue such as **BullMQ/Redis** or **RabbitMQ**; (3) the read-then-write slot-clash check has a race condition across instances when two patients book the same slot simultaneously—enforce a **MongoDB unique partial index** (`{ doctorId: 1, date: 1, timeSlot: 1 }` where `status != 'cancelled'`) so the database guarantees atomicity while keeping API instances stateless.

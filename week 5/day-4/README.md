# Week 5 Day 4 — Middleware, REST API, Folder Structure & Error Handling

Complete Express.js backend project following the recommended internship-level folder structure and implementing all student tasks:
1. **Task 1 (`routes/userRoutes.js` & `controllers/userController.js`)**: Full CRUD REST API for `/users` (`GET /users`, `GET /users/:id`, `POST /users`, `PUT /users/:id`, `DELETE /users/:id`) with proper HTTP status codes (`200`, `201`, `400`, `404`).
2. **Task 2 (`middleware/logger.js`)**: Custom logger middleware printing timestamp, HTTP method, and URL for every incoming request before calling `next()`.
3. **Task 3 (`middleware/errorHandler.js` & `server.js`)**: Centralized 4-parameter Express error-handling middleware (`(err, req, res, next)`) returning status `500` JSON errors (plus a `/error-test` route to verify it).

## Setup & Run
```bash
npm install
npm start
# Or with auto-reload:
npm run dev
```

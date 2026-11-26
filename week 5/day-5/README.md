# Week 5 Day 5 — Advanced Routing & API Structuring

Complete modular Express.js backend implementing all hands-on tasks:
1. **Task 1 (`routes/`, `controllers/`, `utils/`, `middleware/`)**: Clean separation of concerns across `routes/userRoutes.js`, `controllers/userController.js`, `utils/logger.js`, and `middleware/errorHandler.js`.
2. **Task 2 (`.env` & `server.js`)**: Uses `dotenv` to load `PORT=4000` and `APP_NAME=ExpressTraining` from `.env`.
3. **Task 3 (`routes/userRoutes.js`)**: Dynamic parameter endpoint `GET /api/users/:id/:section` (e.g., `http://localhost:4000/api/users/5/profile`) plus multi-parameter order route `GET /api/users/:userId/orders/:orderId`.

## Setup & Run
```bash
npm install
npm start
# Or with auto-reload:
npm run dev
```

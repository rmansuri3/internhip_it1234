require("dotenv").config();
const express = require("express");
const userRoutes = require("./routes/userRoutes");
const logger = require("./utils/logger");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Body Parser
app.use(express.json());

// Task 1: Custom Logger Utility
app.use(logger);

// Root Health Check
app.get("/", (req, res) => {
  res.status(200).json({
    app: process.env.APP_NAME || "ExpressTraining",
    status: "Running",
  });
});

// Task 1 & 3: Modular User Routes
app.use("/api/users", userRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

// Error Handling Middleware
app.use(errorHandler);

// Task 2: Port from .env
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`${process.env.APP_NAME || "Server"} running on port ${PORT}`);
});

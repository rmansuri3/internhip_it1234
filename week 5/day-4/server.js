const express = require("express");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const userRoutes = require("./routes/userRoutes");

const app = express();

// Built-in Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Task 2: Custom Logger Middleware
app.use(logger);

// Root Health Check Route
app.get("/", (req, res) => {
  res.status(200).json({ message: "Users REST API is running..." });
});

// Task 1: CRUD User Routes
app.use("/users", userRoutes);

// Test route to demonstrate Error Handling Middleware
app.get("/error-test", (req, res, next) => {
  const err = new Error("Simulated server crash for testing error middleware");
  next(err);
});

// 404 Handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Task 3: Error Handling Middleware (4 parameters - placed last)
app.use(errorHandler);

// Start Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

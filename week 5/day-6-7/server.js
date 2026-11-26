const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// Built-in JSON body parser middleware
app.use(express.json());

// Root Health Check
app.get("/", (req, res) => {
  res.status(200).json({ message: "Product Management API is running..." });
});

// Product Routes
app.use("/api/products", require("./routes/productRoutes"));

// 404 Handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({ message: "Internal Server Error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

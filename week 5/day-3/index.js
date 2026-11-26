const express = require("express");
const app = express();

// Enable JSON parsing
app.use(express.json());

// Task 1: Express Server with Test Routes
app.get("/", (req, res) => {
  res.send("Express API is working...");
});

app.get("/about", (req, res) => {
  res.send("This is the About page!");
});

app.post("/contact", (req, res) => {
  res.send("Contact form submitted!");
});

// Task 2: Return User Data in JSON Format
app.get("/api/user", (req, res) => {
  res.json({
    id: 1,
    name: "Ananya",
    role: "Intern",
    skills: ["Node.js", "Express.js", "Git"],
  });
});

// Route Parameters Example (from Task 3 & Notes)
app.get("/users/:id", (req, res) => {
  const userId = req.params.id;
  res.send(`User ID is: ${userId}`);
});

// Query Strings Example (from Task 3 & Notes)
app.get("/search", (req, res) => {
  const query = req.query;
  res.json(query);
});

// Start server on port 5000
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

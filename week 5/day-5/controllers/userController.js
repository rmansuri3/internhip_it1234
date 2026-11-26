let users = [
  { id: 1, name: "Aman", age: 22 },
  { id: 2, name: "Sara", age: 25 },
];

// GET /api/users
exports.getAllUsers = (req, res) => {
  res.status(200).json(users);
};

// GET /api/users/:id
exports.getUserById = (req, res) => {
  const user = users.find((u) => u.id == req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.status(200).json(user);
};

// POST /api/users
exports.createUser = (req, res) => {
  const { name, age } = req.body;
  if (!name || !age) {
    return res.status(400).json({ error: "Name and age required" });
  }

  const newUser = {
    id: users.length + 1,
    name,
    age,
  };

  users.push(newUser);
  res.status(201).json(newUser);
};

// Task 3: GET /api/users/:id/:section
exports.getUserSection = (req, res) => {
  const { id, section } = req.params;
  res.status(200).json({
    userId: id,
    section: section,
  });
};

// Multi-parameter & query example: GET /api/users/:userId/orders/:orderId
exports.getUserOrder = (req, res) => {
  const { userId, orderId } = req.params;
  res.status(200).json({
    message: "Order details",
    userId,
    orderId,
    query: req.query,
  });
};

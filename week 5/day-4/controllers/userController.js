// Dummy In-Memory Data
let users = [
  { id: 1, name: "Aman", age: 22 },
  { id: 2, name: "Sara", age: 25 },
];

// GET all users
exports.getUsers = (req, res) => {
  res.status(200).json(users);
};

// GET single user by ID
exports.getUserById = (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  res.status(200).json(user);
};

// POST create new user
exports.createUser = (req, res) => {
  const { name, age } = req.body;
  if (!name || age === undefined) {
    return res.status(400).json({ error: "Name and age are required" });
  }

  const nextId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
  const newUser = {
    id: nextId,
    name,
    age: Number(age),
  };

  users.push(newUser);
  res.status(201).json(newUser);
};

// PUT update existing user
exports.updateUser = (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  user.name = req.body.name || user.name;
  user.age = req.body.age !== undefined ? Number(req.body.age) : user.age;

  res.status(200).json(user);
};

// DELETE user
exports.deleteUser = (req, res) => {
  const userExists = users.some((u) => u.id === Number(req.params.id));
  if (!userExists) {
    return res.status(404).json({ error: "User not found" });
  }

  users = users.filter((u) => u.id !== Number(req.params.id));
  res.status(200).json({ message: "User deleted" });
};

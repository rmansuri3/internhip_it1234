const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

// Task 3: Dynamic Parameter Endpoints (placed before /:id so multi-segment paths match first)
router.get("/:id/:section", userController.getUserSection);
router.get("/:userId/orders/:orderId", userController.getUserOrder);

// Task 1: Standard User CRUD Endpoints
router.get("/", userController.getAllUsers);
router.get("/:id", userController.getUserById);
router.post("/", userController.createUser);

module.exports = router;

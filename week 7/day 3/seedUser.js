// Run this file once to create a sample user for Postman testing.
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function createTestUser() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = "test@gmail.com";
    const plainPassword = "123456";

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log("Test user already exists.");
      return;
    }

    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    await User.create({
      name: "Test User",
      email,
      password: hashedPassword,
      role: "user"
    });

    console.log("Test user created successfully.");
    console.log("Email: test@gmail.com");
    console.log("Password: 123456");
    console.log("Password is stored as a bcrypt hash, not plain text.");
  } catch (error) {
    console.error("Seed error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

createTestUser();

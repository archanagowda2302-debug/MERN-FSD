
import User from "../model/userSchema.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const registerUser = async (data) => {
  const { name, email, password, age } = data;

  // Validate required fields
  if (!name || !email || !password || age === undefined || age === null || age === "") {
    const error = new Error("All fields are required");
    error.statusCode = 400;
    throw error;
  }

  // Validate age
  if (!Number.isFinite(Number(age)) || Number(age) < 18) {
    const error = new Error("Age must be at least 18");
    error.statusCode = 400;
    throw error;
  }

  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.trim())) {
    const error = new Error("Please enter a valid email");
    error.statusCode = 400;
    throw error;
  }

  // Check existing user
  const normalizedEmail = email.toLowerCase().trim();

  const existingUser = await User.findOne({
    email: normalizedEmail
  });

  if (existingUser) {
    const error = new Error("Email already exists");
    error.statusCode = 409;
    throw error;
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const user = await User.create({
    name,
    email: normalizedEmail,
    password: hashedPassword,
    age: Number(age),
    role: "user"
  });

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    age: user.age,
    role: user.role,
    token
  };
};

const loginUser = async (email, password) => {

  if (!email || !password) {
    const error = new Error("Email and password are required");
    error.statusCode = 400;
    throw error;
  }

  const user = await User.findOne({
    email: email.toLowerCase().trim()
  });

  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // Compare password
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    age: user.age,
    role: user.role,
    token
  };
};

export { registerUser, loginUser };

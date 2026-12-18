
const User = require("../model/userSchema");

// Custom error helper
const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Register user
const registerUser = async (userData) => {
  if (!userData || typeof userData !== "object" || Array.isArray(userData)) {
    throw createError("Invalid request data", 400);
  }

  const { name, email, password, age } = userData;

  // Required field validation
  if (
    name === undefined ||
    email === undefined ||
    password === undefined ||
    age === undefined ||
    age === null
  ) {
    throw createError("All fields are required", 400);
  }

  if (typeof name !== "string" || name.trim().length < 2) {
    throw createError("Please provide a valid name", 400);
  }

  if (
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    throw createError("Please provide a valid email address", 400);
  }

  if (
    typeof password !== "string" ||
    !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/.test(password)
  ) {
    throw createError(
      "Password must be at least 8 characters and contain uppercase, lowercase, number and special character",
      400
    );
  }

  const parsedAge = Number(age);

  if (!Number.isInteger(parsedAge) || parsedAge < 18) {
    throw createError("Age must be at least 18", 400);
  }

  const normalizedEmail = email.trim().toLowerCase();

  try {
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      throw createError("User already exists", 409);
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      age: parsedAge,
      role: "USER",
    });

    return user;
  } catch (error) {
    if (error.code === 11000) {
      throw createError("User already exists", 409);
    }

    if (error.statusCode) {
      throw error;
    }

    if (
      error.name === "ValidationError" ||
      error.name === "CastError"
    ) {
      throw createError(error.message, 400);
    }

    throw error;
  }
};

// Login user
const loginUser = async (email, password) => {
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    throw createError("Email and password are required", 400);
  }

  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
  }).select("+password");

  if (!user) {
    throw createError("Invalid email or password", 401);
  }

  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) {
    throw createError("Invalid email or password", 401);
  }

  return user;
};

module.exports = {
  registerUser,
  loginUser,
};

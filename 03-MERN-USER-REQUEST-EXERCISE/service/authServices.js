const User = require("../model/userSchema");

const createAuthError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Register user
const registerUser = async (userData) => {
  const email = String(userData.email || "").trim().toLowerCase();

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw createAuthError("Email already exists", 409);
  }

  try {
    return await User.create({
      name: userData.name,
      email,
      password: userData.password,
      age: userData.age,
      role: "USER"
    });
  } catch (error) {
    // Handles duplicate registrations arriving at the same time.
    if (error.code === 11000) {
      throw createAuthError("Email already exists", 409);
    }
    throw error;
  }
};

// Login user
const loginUser = async (email, password) => {
  const normalizedEmail = String(email || "").trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail
  }).select("+password");

  if (!user) {
    throw createAuthError("Email not found", 404);
  }

  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) {
    throw createAuthError("Incorrect password", 401);
  }

  return user;
};

module.exports = {
  registerUser,
  loginUser
};

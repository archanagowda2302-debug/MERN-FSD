
const User = require("../model/userSchema");

// Register user
const registerUser = async (userData) => {
  const user = await User.create({
    name: userData.name,
    email: userData.email,
    password: userData.password,
    age: userData.age,
    role: "USER",
  });

  return user;
};

// Login user
const loginUser = async (email, password) => {
  const user = await User.findOne({
    email: email.toLowerCase().trim(),
  }).select("+password");

  // Unknown email
  if (!user) {
    const error = new Error("User not found with this email");
    error.statusCode = 404;
    throw error;
  }

  // Incorrect password
  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) {
    const error = new Error("Incorrect password");
    error.statusCode = 401;
    throw error;
  }

  return user;
};

module.exports = {
  registerUser,
  loginUser,
};

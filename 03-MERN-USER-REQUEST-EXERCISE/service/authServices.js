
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

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  return user;
};

module.exports = {
  registerUser,
  loginUser,
};

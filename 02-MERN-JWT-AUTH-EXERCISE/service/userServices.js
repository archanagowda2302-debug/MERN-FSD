
const User = require("../model/userSchema");

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Get all users
const getAllUsers = async () => {
  return await User.find().select("-password");
};

// Get user by ID
const getUserById = async (id) => {
  const user = await User.findById(id).select("-password");

  if (!user) {
    throw createError("User not found", 404);
  }

  return user;
};

// Update user
const updateUser = async (id, updateData) => {
  const user = await User.findById(id).select("+password");

  if (!user) {
    throw createError("User not found", 404);
  }

  if (updateData.name !== undefined) {
    user.name = updateData.name;
  }

  if (updateData.email !== undefined) {
    user.email = updateData.email;
  }

  if (updateData.age !== undefined) {
    user.age = updateData.age;
  }

  if (updateData.password !== undefined) {
    user.password = updateData.password;
  }

  if (updateData.role !== undefined) {
    user.role = updateData.role;
  }

  try {
    await user.save();
  } catch (error) {
    if (error.code === 11000) {
      throw createError("Email already exists", 409);
    }

    if (error.name === "ValidationError") {
      throw createError(
        Object.values(error.errors)
          .map((item) => item.message)
          .join(", "),
        400
      );
    }

    throw error;
  }

  const updatedUser = user.toObject();
  delete updatedUser.password;

  return updatedUser;
};

// Delete user
const deleteUser = async (id) => {
  const user = await User.findByIdAndDelete(id);

  if (!user) {
    throw createError("User not found", 404);
  }

  return user;
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};

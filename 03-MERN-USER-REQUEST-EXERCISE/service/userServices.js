
const User = require("../model/userSchema");
const Request = require("../model/requestSchema");

const getAllUsers = () => User.find().select("-password");

const getUserById = (id) =>
  User.findById(id).select("-password");

const deleteUser = async (id) => {
  const deleted = await Request.deleteMany({ user: id });

  await User.findByIdAndDelete(id);

  return deleted.deletedCount;
};

const getUserRequests = (id) =>
  Request.find({ user: id })
    .populate("user", "name email role")
    .populate("reviewedBy", "name email");

module.exports = {
  getAllUsers,
  getUserById,
  deleteUser,
  getUserRequests
};

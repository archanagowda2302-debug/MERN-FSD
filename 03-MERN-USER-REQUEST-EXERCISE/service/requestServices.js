
const Request = require("../model/requestSchema");

const createRequest = (data) => Request.create(data);

const getMyRequests = (userId) =>
  Request.find({ user: userId }).sort({ createdAt: -1 });

const getAllRequests = () =>
  Request.find()
    .populate("user", "name email role")
    .populate("reviewedBy", "name email")
    .sort({ createdAt: -1 });

const getRequestById = (id) =>
  Request.findById(id)
    .populate("user", "name email role")
    .populate("reviewedBy", "name email");

const saveRequest = (request) => request.save();

const getRequestsByUser = (userId) =>
  Request.find({ user: userId }).sort({ createdAt: -1 });

const deleteUserRequests = (userId) =>
  Request.deleteMany({ user: userId });

module.exports = {
  createRequest,
  getMyRequests,
  getAllRequests,
  getRequestById,
  saveRequest,
  getRequestsByUser,
  deleteUserRequests
};


import Request from "../model/requestSchema.js";

const validateRequestData = ({ loanType, amount, duration, purpose }) => {
  if (!loanType || !amount || !duration || !purpose?.trim()) {
    const error = new Error("All loan request fields are required");
    error.statusCode = 400;
    throw error;
  }

  if (Number(amount) <= 0 || Number(duration) <= 0) {
    const error = new Error("Amount and duration must be greater than zero");
    error.statusCode = 400;
    throw error;
  }
};

export const createRequest = async (data, userId) => {
  validateRequestData(data);

  const status = data.status === "PENDING" ? "PENDING" : "DRAFT";

  return await Request.create({
    loanType: data.loanType,
    amount: Number(data.amount),
    duration: Number(data.duration),
    purpose: data.purpose.trim(),
    status,
    user: userId,
  });
};

export const getMyRequests = async (userId) => {
  return await Request.find({ user: userId }).sort({ createdAt: -1 });
};

export const getAllRequests = async () => {
  return await Request.find()
    .populate("user", "name email")
    .sort({ createdAt: -1 });
};

export const getRequestById = async (requestId, userId, role) => {
  const request = await Request.findById(requestId)
    .populate("user", "name email");

  if (!request) {
    const error = new Error("Request not found");
    error.statusCode = 404;
    throw error;
  }

  if (
    role !== "admin" &&
    request.user._id.toString() !== userId.toString()
  ) {
    const error = new Error("Not authorized to view this request");
    error.statusCode = 403;
    throw error;
  }

  return request;
};

export const updateRequest = async (requestId, data, userId) => {
  const request = await Request.findOne({
    _id: requestId,
    user: userId,
  });

  if (!request) {
    const error = new Error("Request not found");
    error.statusCode = 404;
    throw error;
  }

  if (request.status !== "DRAFT") {
    const error = new Error("Only draft requests can be edited");
    error.statusCode = 400;
    throw error;
  }

  validateRequestData({
    loanType: data.loanType ?? request.loanType,
    amount: data.amount ?? request.amount,
    duration: data.duration ?? request.duration,
    purpose: data.purpose ?? request.purpose,
  });

  request.loanType = data.loanType ?? request.loanType;
  request.amount = Number(data.amount ?? request.amount);
  request.duration = Number(data.duration ?? request.duration);
  request.purpose = (data.purpose ?? request.purpose).trim();

  return await request.save();
};

export const submitRequest = async (requestId, userId) => {
  const request = await Request.findOne({
    _id: requestId,
    user: userId,
  });

  if (!request) {
    const error = new Error("Request not found");
    error.statusCode = 404;
    throw error;
  }

  if (request.status !== "DRAFT") {
    const error = new Error("Only draft requests can be submitted");
    error.statusCode = 400;
    throw error;
  }

  request.status = "PENDING";
  return await request.save();
};

export const updateRequestStatus = async (requestId, data) => {
  const { status, adminComment } = data;

  if (!["APPROVED", "REJECTED"].includes(status)) {
    const error = new Error("Invalid request status");
    error.statusCode = 400;
    throw error;
  }

  const request = await Request.findById(requestId);

  if (!request) {
    const error = new Error("Request not found");
    error.statusCode = 404;
    throw error;
  }

  if (request.status !== "PENDING") {
    const error = new Error("Only pending requests can be reviewed");
    error.statusCode = 400;
    throw error;
  }

  if (status === "REJECTED" && !adminComment?.trim()) {
    const error = new Error("A rejection reason is required");
    error.statusCode = 400;
    throw error;
  }

  request.status = status;
  request.adminComment = adminComment?.trim() || "";

  return await request.save();
};

export const deleteRequest = async (requestId, userId) => {
  const request = await Request.findById(requestId);

  if (!request) {
    const error = new Error("Request not found");
    error.statusCode = 404;
    throw error;
  }

  if (request.user.toString() !== userId.toString()) {
    const error = new Error("Not authorized to delete this request");
    error.statusCode = 403;
    throw error;
  }

  if (!["DRAFT", "PENDING"].includes(request.status)) {
    const error = new Error("Only draft or pending requests can be deleted");
    error.statusCode = 400;
    throw error;
  }

  await request.deleteOne();

  return { message: "Request deleted successfully" };
};

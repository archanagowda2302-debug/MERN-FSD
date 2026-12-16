
import Request from "../model/requestSchema.js";

// CREATE REQUEST
export const createRequest = async (data, userId) => {
  const { title, description, category } = data;

  if (!title || !description || !category) {
    const error = new Error("All fields are required");
    error.statusCode = 400;
    throw error;
  }

  const request = await Request.create({
    title,
    description,
    category,
    user: userId
  });

  return request;
};

// GET LOGGED-IN USER REQUESTS
export const getMyRequests = async (userId) => {
  return await Request.find({ user: userId })
    .sort({ createdAt: -1 });
};

// GET ALL REQUESTS (ADMIN)
export const getAllRequests = async () => {
  return await Request.find()
    .populate("user", "name email")
    .sort({ createdAt: -1 });
};

// GET SINGLE REQUEST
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

// UPDATE REQUEST STATUS (ADMIN)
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

  request.status = status;
  request.adminComment = adminComment || "";

  return await request.save();
};

// DELETE REQUEST (OWNER, PENDING ONLY)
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

  if (request.status !== "PENDING") {
    const error = new Error("Only pending requests can be deleted");
    error.statusCode = 400;
    throw error;
  }

  await request.deleteOne();

  return { message: "Request deleted successfully" };
};

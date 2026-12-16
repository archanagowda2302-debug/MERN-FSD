
const mongoose = require("mongoose");
const Request = require("../model/requestSchema");

const {
  createRequest,
  getMyRequests,
  getAllRequests,
  getRequestById,
  saveRequest
} = require("../service/requestServices");

const editableFields = [
  "loanType",
  "amount",
  "tenureMonths",
  "purpose"
];

const validateId = (id) => mongoose.Types.ObjectId.isValid(id);

const handleValidation = (res, error) => {
  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: Object.values(error.errors).map((e) => e.message)
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error"
  });
};

// CREATE REQUEST - USER
exports.createRequest = async (req, res) => {
  try {
    const { loanType, amount, tenureMonths, purpose } = req.body;

    const request = await createRequest({
      user: req.user._id,
      loanType,
      amount,
      tenureMonths,
      purpose
    });

    res.status(201).json({
      success: true,
      message: "Request created successfully",
      data: request
    });
  } catch (error) {
    handleValidation(res, error);
  }
};

// GET MY REQUESTS - USER
exports.getMyRequests = async (req, res) => {
  try {
    const requests = await getMyRequests(req.user._id);

    res.status(200).json({
      success: true,
      message: "Requests fetched successfully",
      count: requests.length,
      data: requests
    });
  } catch (error) {
    handleValidation(res, error);
  }
};

// GET ALL REQUESTS - ADMIN
exports.getAllRequests = async (req, res) => {
  try {
    const requests = await getAllRequests();

    res.status(200).json({
      success: true,
      message: "Requests fetched successfully",
      count: requests.length,
      data: requests
    });
  } catch (error) {
    handleValidation(res, error);
  }
};

// GET ONE REQUEST - OWNER OR ADMIN
exports.getRequest = async (req, res) => {
  try {
    const { id } = req.params;

    if (!validateId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request id"
      });
    }

    const request = await getRequestById(id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found"
      });
    }

    if (
      req.user.role !== "ADMIN" &&
      !request.user._id.equals(req.user._id)
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied: you can only access your own requests"
      });
    }

    res.status(200).json({
      success: true,
      message: "Request fetched successfully",
      data: request
    });
  } catch (error) {
    handleValidation(res, error);
  }
};

// EDIT REQUEST - OWNER ONLY
exports.updateRequest = async (req, res) => {
  try {
    const { id } = req.params;

    if (!validateId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request id"
      });
    }

    const request = await Request.findById(id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found"
      });
    }

    if (!request.user.equals(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: "Access denied: only the owner can edit or cancel this request"
      });
    }

    if (request.status !== "PENDING") {
      return res.status(409).json({
        success: false,
        message: `Request is already ${request.status} and cannot be changed`
      });
    }

    const keys = Object.keys(req.body);

    if (keys.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No fields provided to update"
      });
    }

    if (keys.some((key) => !editableFields.includes(key))) {
      return res.status(400).json({
        success: false,
        message: "Only loanType, amount, tenureMonths and purpose can be edited"
      });
    }

    keys.forEach((key) => {
      request[key] = req.body[key];
    });

    await request.save();

    res.status(200).json({
      success: true,
      message: "Request updated successfully",
      data: request
    });
  } catch (error) {
    handleValidation(res, error);
  }
};

// CANCEL REQUEST - OWNER ONLY
exports.cancelRequest = async (req, res) => {
  try {
    const { id } = req.params;

    if (!validateId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request id"
      });
    }

    const request = await Request.findById(id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found"
      });
    }

    if (!request.user.equals(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: "Access denied: only the owner can edit or cancel this request"
      });
    }

    if (request.status !== "PENDING") {
      return res.status(409).json({
        success: false,
        message: `Request is already ${request.status} and cannot be changed`
      });
    }

    request.status = "CANCELLED";
    await request.save();

    res.status(200).json({
      success: true,
      message: "Request cancelled successfully",
      data: request
    });
  } catch (error) {
    handleValidation(res, error);
  }
};

// APPROVE OR REJECT - ADMIN ONLY
exports.updateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, remarks } = req.body;

    if (!validateId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request id"
      });
    }

    const request = await Request.findById(id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found"
      });
    }

    if (request.status !== "PENDING") {
      return res.status(409).json({
        success: false,
        message: `Request is already ${request.status} and cannot be changed`
      });
    }

    if (!["APPROVED", "REJECTED"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be APPROVED or REJECTED"
      });
    }

    if (status === "REJECTED" && !remarks?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Remarks are required when rejecting a request"
      });
    }

    if (remarks && remarks.length > 300) {
      return res.status(400).json({
        success: false,
        message: "Remarks cannot exceed 300 characters"
      });
    }

    request.status = status;
    request.remarks = remarks?.trim() || "";
    request.reviewedBy = req.user._id;
    request.reviewedAt = new Date();

    await request.save();

    res.status(200).json({
      success: true,
      message:
        status === "APPROVED"
          ? "Request approved successfully"
          : "Request rejected successfully",
      data: request
    });
  } catch (error) {
    handleValidation(res, error);
  }
};

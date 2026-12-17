
import {
  createRequest,
  getMyRequests,
  getAllRequests,
  getRequestById,
  updateRequest,
  submitRequest,
  updateRequestStatus,
  deleteRequest,
} from "../service/requestServices.js";

export const create = async (req, res, next) => {
  try {
    const request = await createRequest(req.body, req.user._id);

    res.status(201).json({
      success: true,
      message: "Request created successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

export const getMine = async (req, res, next) => {
  try {
    const requests = await getMyRequests(req.user._id);

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};

export const getAll = async (req, res, next) => {
  try {
    const requests = await getAllRequests();

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req, res, next) => {
  try {
    const request = await getRequestById(
      req.params.id,
      req.user._id,
      req.user.role
    );

    res.status(200).json({
      success: true,
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const request = await updateRequest(
      req.params.id,
      req.body,
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Draft updated successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

export const submit = async (req, res, next) => {
  try {
    const request = await submitRequest(req.params.id, req.user._id);

    res.status(200).json({
      success: true,
      message: "Request submitted successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

export const updateStatus = async (req, res, next) => {
  try {
    const request = await updateRequestStatus(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: "Request status updated successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

export const remove = async (req, res, next) => {
  try {
    const result = await deleteRequest(req.params.id, req.user._id);

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

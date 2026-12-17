
import express from "express";

import {
  create,
  getMine,
  getAll,
  getOne,
  update,
  submit,
  updateStatus,
  remove,
} from "../controller/requestController.js";

import {
  protect,
  adminOnly,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, create);

router.get("/my", protect, getMine);

router.get("/", protect, adminOnly, getAll);

router.get("/:id", protect, getOne);

router.patch("/:id", protect, update);

router.post("/:id/submit", protect, submit);

router.patch("/:id/status", protect, adminOnly, updateStatus);

router.delete("/:id", protect, remove);

export default router;

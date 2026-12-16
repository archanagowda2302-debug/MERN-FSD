
import express from "express";

import {
  create,
  getMine,
  getAll,
  getOne,
  updateStatus,
  remove
} from "../controller/requestController.js";

import {
  protect,
  adminOnly
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, create);
router.get("/my", protect, getMine);
router.get("/:id", protect, getOne);
router.delete("/:id", protect, remove);

router.get("/", protect, adminOnly, getAll);
router.patch("/:id/status", protect, adminOnly, updateStatus);

export default router;

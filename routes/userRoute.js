
const express = require("express");
const router = express.Router();

const {
  getUsers,
  getUser,
  editUser,
  removeUser,
} = require("../controller/userController");

const {
  protect,
  authorizeRoles,
  ownProfileOrAdmin,
} = require("../middleware/authMiddleware");

router.get("/", protect, authorizeRoles("ADMIN"), getUsers);
router.get("/:id", protect, ownProfileOrAdmin, getUser);
router.patch("/:id", protect, ownProfileOrAdmin, editUser);
router.delete("/:id", protect, authorizeRoles("ADMIN"), removeUser);

module.exports = router;


const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  getUserById,
  getUserRequests,
  deleteUser
} = require("../controller/userController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

router.use(protect, authorizeRoles("ADMIN"));

router.get("/", getAllUsers);

// Keep this route before /:id
router.get("/:id/requests", getUserRequests);

router.get("/:id", getUserById);

router.delete("/:id", deleteUser);

module.exports = router;

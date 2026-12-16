
const express = require("express");
const router = express.Router();

const requestController = require("../controller/requestController");
const authMiddleware = require("../middleware/authMiddleware");

console.log("Controller:", Object.keys(requestController));
console.log("Auth middleware:", Object.keys(authMiddleware));

// Protect all request routes
router.use(authMiddleware.protect);

// USER routes
router.post(
  "/",
  authMiddleware.authorizeRoles("USER"),
  requestController.createRequest
);

router.get(
  "/my",
  authMiddleware.authorizeRoles("USER"),
  requestController.getMyRequests
);

// ADMIN route
router.get(
  "/",
  authMiddleware.authorizeRoles("ADMIN"),
  requestController.getAllRequests
);

// Owner or ADMIN
router.get("/:id", requestController.getRequest);

// Owner only
router.patch("/:id", requestController.updateRequest);
router.patch("/:id/cancel", requestController.cancelRequest);

// ADMIN only
router.patch(
  "/:id/status",
  authMiddleware.authorizeRoles("ADMIN"),
  requestController.updateRequestStatus
);

module.exports = router;


const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");

// Verify JWT and authenticate user
const protect = async (req, res, next) => {
  try {
    let token = req.cookies?.token;

    // Also support Authorization: Bearer <token>
    if (!token && req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized. Please login.",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found. Please login again.",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

// Check user roles
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to perform this action.",
      });
    }

    next();
  };
};

// Allow users to access their own profile or admins to access any profile
const ownProfileOrAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Not authorized.",
    });
  }

  const isAdmin = req.user.role === "ADMIN";
  const isOwner = req.user._id.toString() === req.params.id;

  if (!isAdmin && !isOwner) {
    return res.status(403).json({
      success: false,
      message: "You can only access your own profile.",
    });
  }

  next();
};

module.exports = {
  protect,
  authorizeRoles,
  ownProfileOrAdmin,
};


const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");

// Protect routes using JWT
const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token;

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
        message: "User not found.",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

// Authorize users based on roles
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to access this resource.",
      });
    }

    next();
  };
};

// Allow users to access their own profile or ADMIN to access any profile
const ownProfileOrAdmin = (req, res, next) => {
  if (
    req.user.role === "ADMIN" ||
    req.user._id.toString() === req.params.id
  ) {
    return next();
  }

  return res.status(403).json({
    success: false,
    message: "You can only access your own profile.",
  });
};

module.exports = {
  protect,
  authorizeRoles,
  ownProfileOrAdmin,
};

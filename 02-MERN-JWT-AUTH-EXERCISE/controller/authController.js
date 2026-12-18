
const {
  registerUser,
  loginUser,
} = require("../service/authServices");

const generateToken = require("../utils/generateToken");

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 24 * 60 * 60 * 1000,
  path: "/",
};

// Register user
const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.body);

    const userData = user.toObject();
    delete userData.password;

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: userData,
    });
  } catch (error) {
    next(error);
  }
};

// Login user
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await loginUser(email, password);
    const token = generateToken(user._id);

    res.cookie("token", token, cookieOptions);

    const userData = user.toObject();
    delete userData.password;

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: userData,
    });
  } catch (error) {
    next(error);
  }
};

// Logout user
const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};

// Get current user
const getMe = (req, res) => {
  const userData = req.user.toObject();
  delete userData.password;

  res.status(200).json({
    success: true,
    user: userData,
  });
};

module.exports = {
  register,
  login,
  logout,
  getMe,
};

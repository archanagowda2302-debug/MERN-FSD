
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoute from "./routes/authRoute.js";
import requestRoute from "./routes/requestRoute.js";

import errorMiddleware from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();

// GLOBAL MIDDLEWARE
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
  ],
  credentials: true,
}));
app.use(express.json());

// HOME ROUTE
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "MERN Request Workflow API is running"
  });
});

// API ROUTES
app.use("/api/auth", authRoute);
app.use("/api/requests", requestRoute);

// 404 ROUTE
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// GLOBAL ERROR HANDLER
app.use(errorMiddleware);

// SERVER START
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();

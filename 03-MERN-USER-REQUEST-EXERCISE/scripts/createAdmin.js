require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../model/userSchema");

const createAdmin = async () => {
  try {
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_AGE } = process.env;

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD || !ADMIN_AGE) {
      throw new Error("Please configure all ADMIN variables in .env");
    }

    await connectDB();

    let admin = await User.findOne({
      email: ADMIN_EMAIL.toLowerCase().trim()
    });

    if (admin) {
      admin.role = "ADMIN";
      await admin.save();
      console.log("Existing user promoted to ADMIN successfully");
    } else {
      admin = await User.create({
        name: ADMIN_NAME,
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        age: Number(ADMIN_AGE),
        role: "ADMIN"
      });

      console.log("Admin created successfully");
    }

    console.log("Admin email:", admin.email);
  } catch (error) {
    console.error("Admin creation failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();

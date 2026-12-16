
import mongoose from "mongoose";

const requestSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Request title is required"],
      trim: true
    },

    description: {
      type: String,
      required: [true, "Request description is required"],
      trim: true
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true
    },

    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED"],
      default: "PENDING"
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    adminComment: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Request = mongoose.model("Request", requestSchema);

export default Request;

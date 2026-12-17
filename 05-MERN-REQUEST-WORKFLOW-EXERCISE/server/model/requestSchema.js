
import mongoose from "mongoose";

const requestSchema = new mongoose.Schema(
  {
    loanType: {
      type: String,
      required: [true, "Loan type is required"],
      trim: true,
    },

    amount: {
      type: Number,
      required: [true, "Loan amount is required"],
      min: [1, "Amount must be greater than zero"],
    },

    duration: {
      type: Number,
      required: [true, "Duration is required"],
      min: [1, "Duration must be at least one month"],
    },

    purpose: {
      type: String,
      required: [true, "Purpose is required"],
      trim: true,
    },

    status: {
      type: String,
      enum: ["DRAFT", "PENDING", "APPROVED", "REJECTED"],
      default: "DRAFT",
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    adminComment: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Request = mongoose.model("Request", requestSchema);

export default Request;

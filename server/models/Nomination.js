
const mongoose = require("mongoose");

const nominationSchema = new mongoose.Schema(
  {
    nominationId: {
      type: String,
      required: true,
      unique: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    nomineeType: {
      type: String,
      enum: ["Self", "Someone"],
      required: true,
    },

    nomineeName: {
      type: String,
      required: true,
      trim: true,
    },

    award: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Award",
      required: true,
    },

    ageGroup: {
      type: String,
      required: true,
    },

    mobile: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
    },

    socialProfileUrl: {
      type: String,
      required: true,
    },

    biography: {
      type: String,
      required: true,
    },

    guardianInfo: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["Pending", "Accepted", "Rejected"],
      default: "Pending",
    },

    adminRemarks: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Nomination", nominationSchema);

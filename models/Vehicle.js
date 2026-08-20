const mongoose = require("mongoose");
const VEHICLE_TYPES = require("../constants/vehicleTypes");

const vehicleSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    vehicleType: {
      type: String,
      required: true,
      enum: VEHICLE_TYPES,
    },

    vehicleNumber: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    brand: {
      type: String,
      required: true,
    },

    model: {
      type: String,
      required: true,
    },

    capacity: {
      type: Number,
      required: true,
    },

    baseFare: {
      type: Number,
      required: true,
    },

    perKmCharge: {
      type: Number,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    // Path to the uploaded vehicle image, served via /uploads/vehicles/<filename>
    vehicleImage: {
      type: String,
      default: "",
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },

    // Doubles as the admin-approval flag: a vehicle only shows up in the
    // public "available vehicles" listing once an admin has verified it.
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Vehicle", vehicleSchema);
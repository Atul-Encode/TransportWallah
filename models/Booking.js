const mongoose = require("mongoose");
const VEHICLE_TYPES = require("../constants/vehicleTypes");

const bookingSchema = new mongoose.Schema(
  {
    customer: {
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

    goodsType: {
      type: String,
      required: true,
    },

    weight: {
      type: Number,
      required: true,
    },

    pickupAddress: {
      type: String,
      required: true,
    },

    dropAddress: {
      type: String,
      required: true,
    },

    distance: {
      type: Number,
      required: true,
    },

    estimatedFare: {
      type: Number,
      required: true,
    },

    // Transparent breakdown of how estimatedFare was calculated.
    // estimatedFare above always equals fareBreakdown.total — kept as a
    // separate top-level field too since existing code/frontend already
    // reads booking.estimatedFare directly.
    fareBreakdown: {
      baseFare: Number,
      distanceCharge: Number,
      loadingCharge: Number,
      platformFee: Number,
      total: Number,
    },

    finalFare: {
      type: Number,
      default: 0,
    },

    bookingStatus: {
      type: String,
      enum: [
        "Pending",
        "Accepted",
        "Driver Assigned",
        "Pickup",
        "In Transit",
        "Delivered",
        "Cancelled",
      ],
      default: "Pending",
    },

    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed"],
      default: "Pending",
    },

    scheduledDate: {
      type: Date,
      required: true,
    },

    notes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Booking", bookingSchema);
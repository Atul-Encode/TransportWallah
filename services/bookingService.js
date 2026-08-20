const Booking = require("../models/Booking");
const calculateFareBreakdown = require("../utils/calculateFareBreakdown");

// Standalone fare preview — used by the "show breakdown before booking"
// endpoint. No booking is created here.
const estimateFare = ({ vehicleType, distance, weight, goodsType }) => {
  return calculateFareBreakdown({ vehicleType, distance, weight, goodsType });
};

const createBooking = async (bookingData, customerId) => {
  const fareBreakdown = calculateFareBreakdown({
    vehicleType: bookingData.vehicleType,
    distance: bookingData.distance,
    weight: bookingData.weight,
    goodsType: bookingData.goodsType,
  });

  const booking = await Booking.create({
    customer: customerId,
    vehicleType: bookingData.vehicleType,
    goodsType: bookingData.goodsType,
    weight: bookingData.weight,
    pickupAddress: bookingData.pickupAddress,
    dropAddress: bookingData.dropAddress,
    distance: bookingData.distance,
    estimatedFare: fareBreakdown.total,
    fareBreakdown,
    scheduledDate: bookingData.scheduledDate,
    notes: bookingData.notes,
  });

  return booking;
};

const getMyBookings = async (customerId) => {
  return await Booking.find({ customer: customerId })
    .populate("customer", "fullName email phone")
    .populate("driver", "fullName phone")
    .sort({ createdAt: -1 });
};

const getBookingById = async (id) => {
  return await Booking.findById(id)
    .populate("customer", "fullName email phone")
    .populate("driver", "fullName phone");
};

const cancelBooking = async (id, customerId) => {
  const booking = await Booking.findOne({
    _id: id,
    customer: customerId,
  });

  if (!booking) {
    throw new Error("Booking not found");
  }

  booking.bookingStatus = "Cancelled";

  await booking.save();

  return booking;
};

const updateBooking = async (id, customerId, bookingData) => {
  const booking = await Booking.findOne({
    _id: id,
    customer: customerId,
  });

  if (!booking) {
    throw new Error("Booking not found");
  }

  Object.assign(booking, bookingData);

  await booking.save();

  return booking;
};
module.exports = {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  updateBooking,
};
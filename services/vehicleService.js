const Vehicle = require("../models/Vehicle");
const calculateFare = require("../utils/calculateFare");
const { recommendVehicle, REFERENCE_CAPACITY } = require("../utils/recommendVehicle");

// ---------------- DRIVER ----------------

const createVehicle = async (vehicleData, driverId, imagePath) => {
  const vehicle = await Vehicle.create({
    owner: driverId,
    driver: driverId, // the driver adding the vehicle is the assigned driver
    vehicleType: vehicleData.vehicleType,
    vehicleNumber: vehicleData.vehicleNumber,
    brand: vehicleData.brand,
    model: vehicleData.model,
    capacity: vehicleData.capacity,
    baseFare: vehicleData.baseFare,
    perKmCharge: vehicleData.perKmCharge,
    description: vehicleData.description || "",
    vehicleImage: imagePath || "",
  });

  return vehicle;
};

const getMyVehicles = async (driverId) => {
  return await Vehicle.find({ owner: driverId }).sort({ createdAt: -1 });
};

const getVehicleById = async (id) => {
  const vehicle = await Vehicle.findById(id).populate(
    "owner",
    "fullName phone"
  );

  if (!vehicle) {
    const error = new Error("Vehicle not found");
    error.statusCode = 404;
    throw error;
  }

  return vehicle;
};

// requester = { id, role } of the logged-in user making the request
const updateVehicle = async (id, requester, updateData) => {
  const vehicle = await Vehicle.findById(id);

  if (!vehicle) {
    const error = new Error("Vehicle not found");
    error.statusCode = 404;
    throw error;
  }

  const isOwner = vehicle.owner.toString() === requester.id.toString();
  const isAdmin = requester.role === "admin";

  if (!isOwner && !isAdmin) {
    const error = new Error("You are not authorized to update this vehicle");
    error.statusCode = 403;
    throw error;
  }

  const editableFields = [
    "vehicleType",
    "vehicleNumber",
    "brand",
    "model",
    "capacity",
    "baseFare",
    "perKmCharge",
    "description",
  ];

  editableFields.forEach((field) => {
    if (updateData[field] !== undefined) {
      vehicle[field] = updateData[field];
    }
  });

  // If a driver (not admin) edits core details, the vehicle needs to be
  // re-approved by an admin before it shows up publicly again.
  if (!isAdmin) {
    vehicle.isVerified = false;
  }

  await vehicle.save();
  return vehicle;
};

const setAvailability = async (id, requester, isAvailable) => {
  const vehicle = await Vehicle.findById(id);

  if (!vehicle) {
    const error = new Error("Vehicle not found");
    error.statusCode = 404;
    throw error;
  }

  const isOwner = vehicle.owner.toString() === requester.id.toString();
  const isAdmin = requester.role === "admin";

  if (!isOwner && !isAdmin) {
    const error = new Error(
      "You are not authorized to change this vehicle's availability"
    );
    error.statusCode = 403;
    throw error;
  }

  vehicle.isAvailable = isAvailable;
  await vehicle.save();
  return vehicle;
};

// ---------------- USER ----------------

const getAvailableVehicles = async () => {
  return await Vehicle.find({ isAvailable: true, isVerified: true }).select(
    "vehicleType brand model capacity baseFare perKmCharge description vehicleImage"
  );
};

// Smart Vehicle Recommendation.
// Pure rule-based logic (goods type keywords + weight tiers) decides
// WHICH vehicle type fits. We then look for a real, available & approved
// vehicle of that type to quote its actual capacity/fare; if none is
// onboarded yet, we fall back to reference figures so the feature still
// works on an empty/demo database.
const getRecommendation = async (goodsType, weight, distance) => {
  const { vehicleType, reason } = recommendVehicle(goodsType, weight);

  const matchingVehicle = await Vehicle.findOne({
    vehicleType,
    isAvailable: true,
    isVerified: true,
  }).sort({ perKmCharge: 1 }); // cheapest option first

  const capacity = matchingVehicle
    ? matchingVehicle.capacity
    : REFERENCE_CAPACITY[vehicleType];

  const baseFare = matchingVehicle ? matchingVehicle.baseFare : undefined;
  const perKmCharge = matchingVehicle ? matchingVehicle.perKmCharge : undefined;

  // Reuse the same fare formula the Booking module uses, so the estimate
  // shown here matches what the booking will actually charge.
  const estimatedFare = calculateFare(vehicleType, distance, weight);

  return {
    recommendedVehicle: vehicleType,
    capacity,
    reason,
    estimatedFare: {
      baseFare: baseFare !== undefined ? baseFare : undefined,
      perKmCharge: perKmCharge !== undefined ? perKmCharge : undefined,
      distance,
      total: estimatedFare,
      note: matchingVehicle
        ? "Based on a currently available vehicle's pricing."
        : "No matching vehicle is onboarded yet — showing a reference estimate.",
    },
  };
};

// ---------------- ADMIN ----------------

const getAllVehicles = async () => {
  return await Vehicle.find()
    .populate("owner", "fullName email phone")
    .sort({ createdAt: -1 });
};

const setApproval = async (id, approve) => {
  const vehicle = await Vehicle.findById(id);

  if (!vehicle) {
    const error = new Error("Vehicle not found");
    error.statusCode = 404;
    throw error;
  }

  vehicle.isVerified = !!approve;
  await vehicle.save();
  return vehicle;
};

const deleteVehicle = async (id) => {
  const vehicle = await Vehicle.findById(id);

  if (!vehicle) {
    const error = new Error("Vehicle not found");
    error.statusCode = 404;
    throw error;
  }

  await vehicle.deleteOne();
  return vehicle;
};

module.exports = {
  createVehicle,
  getMyVehicles,
  getVehicleById,
  updateVehicle,
  setAvailability,
  getAvailableVehicles,
  getRecommendation,
  getAllVehicles,
  setApproval,
  deleteVehicle,
};

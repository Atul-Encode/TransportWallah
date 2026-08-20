const vehicleService = require("../services/vehicleService");

// Small helper so every controller doesn't repeat the same catch logic.
// Services throw plain Errors, optionally with a .statusCode attached
// (404 for not found, 403 for not authorized). Falls back to 500.
const handleError = (res, error) => {
  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message,
  });
};

// ---------------- DRIVER ----------------

const createVehicle = async (req, res) => {
  try {
    const imagePath = req.file
      ? `/uploads/vehicles/${req.file.filename}`
      : "";

    const vehicle = await vehicleService.createVehicle(
      req.body,
      req.user._id,
      imagePath
    );

    res.status(201).json({
      success: true,
      message: "Vehicle Added Successfully. Pending admin approval.",
      vehicle,
    });
  } catch (error) {
    handleError(res, error);
  }
};

const getMyVehicles = async (req, res) => {
  try {
    const vehicles = await vehicleService.getMyVehicles(req.user._id);

    res.status(200).json({
      success: true,
      count: vehicles.length,
      vehicles,
    });
  } catch (error) {
    handleError(res, error);
  }
};

const updateVehicle = async (req, res) => {
  try {
    const vehicle = await vehicleService.updateVehicle(
      req.params.id,
      { id: req.user._id, role: req.user.role },
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Vehicle Updated Successfully",
      vehicle,
    });
  } catch (error) {
    handleError(res, error);
  }
};

const setAvailability = async (req, res) => {
  try {
    const { isAvailable } = req.body;

    const vehicle = await vehicleService.setAvailability(
      req.params.id,
      { id: req.user._id, role: req.user.role },
      isAvailable
    );

    res.status(200).json({
      success: true,
      message: `Vehicle marked as ${isAvailable ? "Available" : "Unavailable"}`,
      vehicle,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// ---------------- SHARED (any logged-in role) ----------------

const getVehicleById = async (req, res) => {
  try {
    const vehicle = await vehicleService.getVehicleById(req.params.id);

    res.status(200).json({
      success: true,
      vehicle,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// ---------------- USER ----------------

const getAvailableVehicles = async (req, res) => {
  try {
    const vehicles = await vehicleService.getAvailableVehicles();

    res.status(200).json({
      success: true,
      count: vehicles.length,
      vehicles,
    });
  } catch (error) {
    handleError(res, error);
  }
};

const getRecommendation = async (req, res) => {
  try {
    const { goodsType, weight, distance } = req.body;

    const recommendation = await vehicleService.getRecommendation(
      goodsType,
      Number(weight),
      Number(distance)
    );

    res.status(200).json({
      success: true,
      ...recommendation,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// ---------------- ADMIN ----------------

const getAllVehicles = async (req, res) => {
  try {
    const vehicles = await vehicleService.getAllVehicles();

    res.status(200).json({
      success: true,
      count: vehicles.length,
      vehicles,
    });
  } catch (error) {
    handleError(res, error);
  }
};

const setApproval = async (req, res) => {
  try {
    const { approve } = req.body;

    const vehicle = await vehicleService.setApproval(req.params.id, approve);

    res.status(200).json({
      success: true,
      message: approve ? "Vehicle Approved" : "Vehicle Rejected",
      vehicle,
    });
  } catch (error) {
    handleError(res, error);
  }
};

const deleteVehicle = async (req, res) => {
  try {
    await vehicleService.deleteVehicle(req.params.id);

    res.status(200).json({
      success: true,
      message: "Vehicle Deleted Successfully",
    });
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = {
  createVehicle,
  getMyVehicles,
  updateVehicle,
  setAvailability,
  getVehicleById,
  getAvailableVehicles,
  getRecommendation,
  getAllVehicles,
  setApproval,
  deleteVehicle,
};

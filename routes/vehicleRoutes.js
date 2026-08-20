const express = require("express");

const router = express.Router();

const {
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
} = require("../controllers/vehicleController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const validate = require("../middleware/validationMiddleware");
const { uploadVehicleImage } = require("../middleware/uploadMiddleware");

const {
  createVehicleValidation,
  updateVehicleValidation,
  setAvailabilityValidation,
  setApprovalValidation,
  recommendationValidation,
} = require("../validators/vehicleValidator");

// ---------------- DRIVER ----------------

// Add vehicle (driver only). vehicleImage is an optional file field.
router.post(
  "/",
  protect,
  authorize("driver"),
  uploadVehicleImage.single("vehicleImage"),
  createVehicleValidation,
  validate,
  createVehicle
);

// View own vehicles (driver only)
router.get("/my", protect, authorize("driver"), getMyVehicles);

// ---------------- USER ----------------

// Browse available + approved vehicles (user only)
router.get("/available", protect, authorize("user"), getAvailableVehicles);

// Smart vehicle recommendation — user enters goods type, weight,
// pickup/drop location, distance; backend decides the vehicle (user only)
router.post(
  "/recommend",
  protect,
  authorize("user"),
  recommendationValidation,
  validate,
  getRecommendation
);

// ---------------- ADMIN ----------------

// View all vehicles regardless of status (admin only)
router.get("/", protect, authorize("admin"), getAllVehicles);

// Approve/reject a vehicle (admin only)
router.patch(
  "/:id/approve",
  protect,
  authorize("admin"),
  setApprovalValidation,
  validate,
  setApproval
);

// Delete a vehicle (admin only)
router.delete("/:id", protect, authorize("admin"), deleteVehicle);

// ---------------- SHARED ----------------

// Mark available/unavailable (owning driver or admin)
router.patch(
  "/:id/availability",
  protect,
  authorize("driver", "admin"),
  setAvailabilityValidation,
  validate,
  setAvailability
);

// Update vehicle (owning driver or admin — ownership itself is checked
// inside the service since "owning driver" can't be expressed by role alone)
router.put(
  "/:id",
  protect,
  authorize("driver", "admin"),
  updateVehicleValidation,
  validate,
  updateVehicle
);

// View a single vehicle's full details/status (any logged-in role)
router.get("/:id", protect, getVehicleById);

module.exports = router;

const { body } = require("express-validator");
const VEHICLE_TYPES = require("../constants/vehicleTypes");

exports.createVehicleValidation = [
  body("vehicleType")
    .notEmpty()
    .withMessage("Vehicle Type is required")
    .isIn(VEHICLE_TYPES)
    .withMessage(`Vehicle Type must be one of: ${VEHICLE_TYPES.join(", ")}`),

  body("vehicleNumber")
    .notEmpty()
    .withMessage("Vehicle Number is required"),

  body("brand")
    .notEmpty()
    .withMessage("Brand is required"),

  body("model")
    .notEmpty()
    .withMessage("Model is required"),

  body("capacity")
    .isNumeric()
    .withMessage("Capacity must be numeric")
    .custom((value) => value > 0)
    .withMessage("Capacity must be greater than 0"),

  body("baseFare")
    .isNumeric()
    .withMessage("Base Fare must be numeric")
    .custom((value) => value >= 0)
    .withMessage("Base Fare cannot be negative"),

  body("perKmCharge")
    .isNumeric()
    .withMessage("Per Km Charge must be numeric")
    .custom((value) => value >= 0)
    .withMessage("Per Km Charge cannot be negative"),

  body("description")
    .optional()
    .isString(),
];

exports.updateVehicleValidation = [
  body("vehicleType")
    .optional()
    .isIn(VEHICLE_TYPES)
    .withMessage(`Vehicle Type must be one of: ${VEHICLE_TYPES.join(", ")}`),

  body("capacity")
    .optional()
    .isNumeric()
    .withMessage("Capacity must be numeric")
    .custom((value) => value > 0)
    .withMessage("Capacity must be greater than 0"),

  body("baseFare")
    .optional()
    .isNumeric()
    .withMessage("Base Fare must be numeric")
    .custom((value) => value >= 0)
    .withMessage("Base Fare cannot be negative"),

  body("perKmCharge")
    .optional()
    .isNumeric()
    .withMessage("Per Km Charge must be numeric")
    .custom((value) => value >= 0)
    .withMessage("Per Km Charge cannot be negative"),
];

exports.setAvailabilityValidation = [
  body("isAvailable")
    .isBoolean()
    .withMessage("isAvailable must be true or false"),
];

exports.setApprovalValidation = [
  body("approve")
    .isBoolean()
    .withMessage("approve must be true or false"),
];

exports.recommendationValidation = [
  body("goodsType")
    .trim()
    .notEmpty()
    .withMessage("Goods Type is required"),

  body("weight")
    .isNumeric()
    .withMessage("Weight must be numeric")
    .custom((value) => value > 0)
    .withMessage("Weight must be greater than 0"),

  body("pickupLocation")
    .trim()
    .notEmpty()
    .withMessage("Pickup Location is required"),

  body("dropLocation")
    .trim()
    .notEmpty()
    .withMessage("Drop Location is required"),

  body("distance")
    .isNumeric()
    .withMessage("Distance must be numeric")
    .custom((value) => value > 0)
    .withMessage("Distance must be greater than 0"),
];

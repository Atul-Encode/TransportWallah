const { body } = require("express-validator");

exports.createBookingValidation = [
  body("vehicleType").notEmpty().withMessage("Vehicle Type is required"),

  body("goodsType").notEmpty().withMessage("Goods Type is required"),

  body("weight")
    .isNumeric()
    .withMessage("Weight must be numeric")
    .custom((value) => value > 0)
    .withMessage("Weight must be greater than 0"),

  body("pickupAddress")
    .notEmpty()
    .withMessage("Pickup Address is required"),

  body("dropAddress")
    .notEmpty()
    .withMessage("Drop Address is required"),

  body("distance")
    .isNumeric()
    .withMessage("Distance must be numeric")
    .custom((value) => value > 0)
    .withMessage("Distance must be greater than 0"),

  body("scheduledDate")
    .notEmpty()
    .withMessage("Scheduled Date is required"),
];

exports.estimateFareValidation = [
  body("vehicleType").notEmpty().withMessage("Vehicle Type is required"),

  body("weight")
    .isNumeric()
    .withMessage("Weight must be numeric")
    .custom((value) => value > 0)
    .withMessage("Weight must be greater than 0"),

  body("distance")
    .isNumeric()
    .withMessage("Distance must be numeric")
    .custom((value) => value > 0)
    .withMessage("Distance must be greater than 0"),

  body("goodsType").optional().isString(),
];

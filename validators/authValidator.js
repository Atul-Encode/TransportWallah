const { body } = require("express-validator");

exports.registerValidation = [
  body("fullName")
    .trim()
    .notEmpty()
    .withMessage("Full Name is required"),

  body("email")
    .isEmail()
    .withMessage("Valid Email is required"),

  body("phone")
    .isLength({ min: 10, max: 10 })
    .withMessage("Phone must be 10 digits"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),

  body("role")
    .optional()
    .isIn(["user", "driver"])
    .withMessage("Role must be either 'user' or 'driver'"),
];

exports.loginValidation = [
  body("email")
    .isEmail()
    .withMessage("Valid Email is required"),

  body("password")
    .notEmpty()
    .withMessage("Password is required"),
];

exports.updateProfileValidation = [
  body("fullName")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Full Name cannot be empty"),

  body("pincode")
    .optional()
    .isLength({ min: 6, max: 6 })
    .withMessage("Pincode must be 6 digits"),

  body("isAvailable")
    .optional()
    .isBoolean()
    .withMessage("isAvailable must be true or false"),
];
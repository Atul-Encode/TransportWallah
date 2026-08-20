const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
  logoutUser,
  getProfile,
  updateProfile,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

const validate = require("../middleware/validationMiddleware");

const {
  registerValidation,
  loginValidation,
  updateProfileValidation,
} = require("../validators/authValidator");

// "/register" is the primary endpoint (works for role: "user" or "driver").
// "/signup" is kept as an alias so nothing that already used it breaks.
router.post(
  "/register",
  registerValidation,
  validate,
  registerUser
);

router.post(
  "/signup",
  registerValidation,
  validate,
  registerUser
);

router.post(
  "/login",
  loginValidation,
  validate,
  loginUser
);

router.post("/logout", protect, logoutUser);

// "/me" is the primary endpoint, "/profile" (GET) kept as an alias.
router.get("/me", protect, getProfile);
router.get("/profile", protect, getProfile);

router.put(
  "/profile",
  protect,
  updateProfileValidation,
  validate,
  updateProfile
);

module.exports = router;
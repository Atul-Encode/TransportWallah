const express = require("express");

const router = express.Router();

const {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  updateBooking,
  estimateFare,
} = require("../controllers/bookingController");

const { protect } = require("../middleware/authMiddleware");

const validate = require("../middleware/validationMiddleware");

const {
  createBookingValidation,
  estimateFareValidation,
} = require("../validators/bookingValidator");

// Fare preview — shows the transparent breakdown before the user confirms
// a booking. Placed before "/:id" so it isn't captured as an id param.
router.post(
  "/estimate-fare",
  protect,
  estimateFareValidation,
  validate,
  estimateFare
);

router.post(
  "/",
  protect,
  createBookingValidation,
  validate,
  createBooking
);

router.get("/my", protect, getMyBookings);

router.get("/:id", protect, getBookingById);

router.delete("/:id", protect, cancelBooking);

router.put("/:id", protect, updateBooking);

module.exports = router;

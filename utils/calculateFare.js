const calculateFareBreakdown = require("./calculateFareBreakdown");

// Kept for backward compatibility with code that only needs the final
// number (e.g. the vehicle recommendation feature). Internally it now
// uses the same transparent breakdown logic as everything else, so the
// number returned here always matches the breakdown's "total".
const calculateFare = (vehicleType, distance, weight) => {
  return calculateFareBreakdown({ vehicleType, distance, weight }).total;
};

module.exports = calculateFare;

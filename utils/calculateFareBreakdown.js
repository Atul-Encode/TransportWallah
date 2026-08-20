const {
  VEHICLE_RATES,
  DEFAULT_RATE,
  LOADING_CHARGE_PER_KG,
  MIN_LOADING_CHARGE,
  FRAGILE_HANDLING_SURCHARGE,
  FRAGILE_KEYWORDS,
  PLATFORM_FEE_PERCENT,
  MIN_PLATFORM_FEE,
  MAX_PLATFORM_FEE,
} = require("../config/pricingConfig");

// vehicleRate lets the caller pass a specific vehicle's own baseFare/perKmCharge
// (e.g. from an actual Vehicle document) instead of the generic type-based table.
const calculateFareBreakdown = ({
  vehicleType,
  distance,
  weight,
  goodsType = "",
  vehicleRate = null,
}) => {
  if (typeof distance !== "number" || Number.isNaN(distance) || distance < 0) {
    throw new Error("Distance must be a valid non-negative number");
  }

  if (typeof weight !== "number" || Number.isNaN(weight) || weight < 0) {
    throw new Error("Weight must be a valid non-negative number");
  }

  const rate =
    vehicleRate && vehicleRate.baseFare != null && vehicleRate.perKm != null
      ? vehicleRate
      : VEHICLE_RATES[vehicleType] || DEFAULT_RATE;

  // ---- Base Fare ----
  const baseFare = Math.round(rate.baseFare);

  // ---- Distance Charge ----
  const distanceCharge = Math.round(distance * rate.perKm);

  // ---- Loading Charge (weight-based, + goods-type handling surcharge) ----
  let loadingCharge = Math.max(
    MIN_LOADING_CHARGE,
    Math.round(weight * LOADING_CHARGE_PER_KG)
  );

  const isFragile = FRAGILE_KEYWORDS.some((keyword) =>
    (goodsType || "").toLowerCase().includes(keyword)
  );

  if (isFragile) {
    loadingCharge += FRAGILE_HANDLING_SURCHARGE;
  }

  // ---- Platform Fee (% of Base + Distance, bounded) ----
  let platformFee = Math.round(
    (baseFare + distanceCharge) * (PLATFORM_FEE_PERCENT / 100)
  );
  platformFee = Math.min(MAX_PLATFORM_FEE, Math.max(MIN_PLATFORM_FEE, platformFee));

  const total = baseFare + distanceCharge + loadingCharge + platformFee;

  return {
    baseFare,
    distanceCharge,
    loadingCharge,
    platformFee,
    total,
  };
};

module.exports = calculateFareBreakdown;

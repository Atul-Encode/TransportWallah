// ============================================================
// Central pricing configuration.
// Every number that affects fare calculation lives here so it
// can be tuned without touching any calculation logic.
// ============================================================

// Base fare + per-KM rate per vehicle type.
// (Used as the fallback/reference rate — if a booking is later linked
// to a specific driver's Vehicle document, that vehicle's own baseFare/
// perKmCharge should be preferred over this table.)
const VEHICLE_RATES = {
  Bike: { baseFare: 40, perKm: 8 },
  Auto: { baseFare: 50, perKm: 9 },
  "Tata Ace": { baseFare: 150, perKm: 18 },
  Pickup: { baseFare: 250, perKm: 22 },
  "Mini Truck": { baseFare: 400, perKm: 30 },
  "Large Truck": { baseFare: 800, perKm: 50 },
};

const DEFAULT_RATE = { baseFare: 100, perKm: 15 };

// Loading Charge: scales with goods weight (more weight = more loading effort).
const LOADING_CHARGE_PER_KG = 0.5; // ₹0.5 per KG
const MIN_LOADING_CHARGE = 20; // every booking has at least this much loading effort

// Certain goods types need extra careful handling while loading —
// small flat surcharge added on top of the weight-based loading charge.
const FRAGILE_HANDLING_SURCHARGE = 30;
const FRAGILE_KEYWORDS = ["fragile", "glass", "furniture", "electronics"];

// Platform Fee: a percentage of (Base Fare + Distance Charge), bounded
// between a minimum and maximum so it never becomes negligible or excessive.
const PLATFORM_FEE_PERCENT = 5; // 5%
const MIN_PLATFORM_FEE = 10;
const MAX_PLATFORM_FEE = 100;

module.exports = {
  VEHICLE_RATES,
  DEFAULT_RATE,
  LOADING_CHARGE_PER_KG,
  MIN_LOADING_CHARGE,
  FRAGILE_HANDLING_SURCHARGE,
  FRAGILE_KEYWORDS,
  PLATFORM_FEE_PERCENT,
  MIN_PLATFORM_FEE,
  MAX_PLATFORM_FEE,
};

// Reference (typical) capacity per vehicle type, in KG.
// Used as a fallback when no matching vehicle exists yet in the DB,
// and also to sanity-check goods-type special cases against weight.
const REFERENCE_CAPACITY = {
  Bike: 20,
  Auto: 50,
  "Tata Ace": 750,
  Pickup: 1500,
  "Mini Truck": 3000,
  "Large Truck": 10000,
};

// Weight-based tiers — the general fallback rule when the goods type
// doesn't match any special case below.
const recommendByWeight = (weight) => {
  if (weight <= 750) {
    return {
      vehicleType: "Tata Ace",
      reason: `A load of ${weight} KG fits comfortably within a Tata Ace's capacity.`,
    };
  }

  if (weight <= 1500) {
    return {
      vehicleType: "Pickup",
      reason: `A load of ${weight} KG needs more space than a Tata Ace offers, a Pickup is the right fit.`,
    };
  }

  if (weight <= 3000) {
    return {
      vehicleType: "Mini Truck",
      reason: `A load of ${weight} KG requires a Mini Truck for safe transport.`,
    };
  }

  return {
    vehicleType: "Large Truck",
    reason: `A load of ${weight} KG is heavy and needs a Large Truck.`,
  };
};

// goodsType is free text (e.g. "documents", "furniture", "electronics").
// We match it against known keywords first (goods-type based rules);
// if nothing matches, or the weight doesn't realistically fit that
// vehicle's capacity, we fall back to the general weight-based tiers.
const recommendVehicle = (goodsType, weight) => {
  const type = (goodsType || "").toLowerCase();

  const isDocumentOrParcel =
    type.includes("document") ||
    type.includes("parcel") ||
    type.includes("envelope");

  const isFurniture = type.includes("furniture");

  const isSmallGoods =
    type.includes("small goods") ||
    type.includes("small item") ||
    type.includes("small good");

  if (isDocumentOrParcel && weight <= REFERENCE_CAPACITY.Bike) {
    return {
      vehicleType: "Bike",
      reason: `Documents/small parcels of ${weight} KG are light and best suited for quick delivery by Bike.`,
    };
  }

  if (isSmallGoods && weight <= REFERENCE_CAPACITY.Auto) {
    const vehicleType = weight <= REFERENCE_CAPACITY.Bike ? "Bike" : "Auto";
    return {
      vehicleType,
      reason: `Small goods weighing ${weight} KG can be delivered quickly on a ${vehicleType}.`,
    };
  }

  if (isFurniture && weight <= REFERENCE_CAPACITY["Tata Ace"]) {
    return {
      vehicleType: "Tata Ace",
      reason: `Suitable for your furniture load of ${weight} KG.`,
    };
  }

  // Fallback: weight didn't fit the special-case vehicle's capacity
  // (e.g. "furniture" weighing 900 KG), or the goods type is unrecognized —
  // either way, the general weight-based tiers decide.
  return recommendByWeight(weight);
};

module.exports = { recommendVehicle, REFERENCE_CAPACITY };

// Unit conversion utility for MakerCost costing engine
// Supports mass, volume, and count categories. Returns value in base units.
// Base units: grams (g) for mass, milliliters (ml) for volume, pieces for count.

export const unitCategories = {
  mass: new Set(["mg", "g", "kg", "oz", "lb"]),
  volume: new Set(["ml", "L", "fl oz"]),
  count: new Set(["pieces", "units"]),
};

// conversion factors to base unit
const massFactors = {
  mg: 0.001, // mg -> g
  g: 1,
  kg: 1000,
  oz: 28.3495, // 1 oz = 28.3495 g
  lb: 453.592, // 1 lb = 453.592 g
};

const volumeFactors = {
  ml: 1,
  L: 1000,
  "fl oz": 29.5735, // US fluid ounce -> ml
};

const countFactors = {
  pieces: 1,
  units: 1,
};

function getCategory(unit) {
  if (unitCategories.mass.has(unit)) return "mass";
  if (unitCategories.volume.has(unit)) return "volume";
  if (unitCategories.count.has(unit)) return "count";
  return null;
}

export function convert(value, fromUnit, toUnit) {
  if (value == null) throw new Error("Value to convert is required");
  const fromCat = getCategory(fromUnit);
  const toCat = getCategory(toUnit);
  if (!fromCat || !toCat) throw new Error(`Unsupported unit(s): ${fromUnit}, ${toUnit}`);
  if (fromCat !== toCat) throw new Error(`Incompatible unit conversion: ${fromUnit} → ${toUnit}`);
  let factorMap;
  if (fromCat === "mass") factorMap = massFactors;
  else if (fromCat === "volume") factorMap = volumeFactors;
  else factorMap = countFactors;
  const base = value * factorMap[fromUnit];
  return base / factorMap[toUnit];
}

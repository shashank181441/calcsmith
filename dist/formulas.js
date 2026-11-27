(function () {
"use strict";
// Unit conversion utility for MakerCost costing engine
// Supports mass, volume, and count categories. Returns value in base units.
// Base units: grams (g) for mass, milliliters (ml) for volume, pieces for count.

const unitCategories = {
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

function convert(value, fromUnit, toUnit) {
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

// MakerCost costing engine – pure JavaScript
// Input schema (plain object, no TypeScript):
// {
//   productName, batchName, producedQty, defectiveQty, currency,
//   materials: [{ name, purchaseQty, purchaseUnit, purchasePrice, consumedQty, consumedUnit, wastagePct? }],
//   packaging: [{ name, purchaseQty, purchaseUnit, purchasePrice, consumedQty, consumedUnit }],
//   labor: [{ name, hours, rate }],
//   overhead, utilities, misc, // numbers (currency amount)
//   pricing: { mode: "markup"|"margin"|"manual", markupPct?, marginPct?, manualPrice? }
// }


function validatePositiveNumber(value, name) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    throw new Error(`${name} must be a non‑negative number`);
  }
}

function ensureCategory(unit) {
  const cat = Object.keys(unitCategories).find(c => unitCategories[c].has(unit));
  if (!cat) throw new Error(`Unsupported unit: ${unit}`);
  return cat;
}

function materialCost(mat) {
  // Validate required fields
  validatePositiveNumber(mat.purchaseQty, `${mat.name} purchaseQty`);
  if (mat.purchaseQty <= 0) throw new Error(`${mat.name} purchaseQty must be greater than zero`);
  validatePositiveNumber(mat.purchasePrice, `${mat.name} purchasePrice`);
  validatePositiveNumber(mat.consumedQty, `${mat.name} consumedQty`);
  // Units conversion
  const cat = ensureCategory(mat.purchaseUnit);
  if (ensureCategory(mat.consumedUnit) !== cat) {
    throw new Error(`Incompatible units for material ${mat.name}`);
  }
  const purchaseQtyBase = convert(mat.purchaseQty, mat.purchaseUnit, cat === "mass" ? "g" : cat === "volume" ? "ml" : "pieces");
  const consumedQtyBase = convert(mat.consumedQty, mat.consumedUnit, cat === "mass" ? "g" : cat === "volume" ? "ml" : "pieces");
  return (consumedQtyBase / purchaseQtyBase) * mat.purchasePrice;
}

function packagingCost(pack) {
  validatePositiveNumber(pack.purchaseQty, `${pack.name} purchaseQty`);
  if (pack.purchaseQty <= 0) throw new Error(`${pack.name} purchaseQty must be greater than zero`);
  validatePositiveNumber(pack.purchasePrice, `${pack.name} purchasePrice`);
  validatePositiveNumber(pack.consumedQty, `${pack.name} consumedQty`);
  const cat = ensureCategory(pack.purchaseUnit);
  if (ensureCategory(pack.consumedUnit) !== cat) {
    throw new Error(`Incompatible units for packaging ${pack.name}`);
  }
  const purchaseQtyBase = convert(pack.purchaseQty, pack.purchaseUnit, cat === "mass" ? "g" : cat === "volume" ? "ml" : "pieces");
  const consumedQtyBase = convert(pack.consumedQty, pack.consumedUnit, cat === "mass" ? "g" : cat === "volume" ? "ml" : "pieces");
  return (consumedQtyBase / purchaseQtyBase) * pack.purchasePrice;
}

function laborCost(lab) {
  validatePositiveNumber(lab.hours, `${lab.name} hours`);
  validatePositiveNumber(lab.rate, `${lab.name} rate`);
  return lab.hours * lab.rate;
}

function calculateBatch(input) {
  // Core validations
  validatePositiveNumber(input.producedQty, "producedQty");
  validatePositiveNumber(input.defectiveQty, "defectiveQty");
  if (input.defectiveQty > input.producedQty) {
    throw new Error("defectiveQty cannot exceed producedQty");
  }
  const sellableQty = input.producedQty - input.defectiveQty;
  if (sellableQty <= 0) throw new Error("sellable quantity must be > 0");

  // Materials
  const materialDetails = (input.materials || []).map(m => {
    const cost = materialCost(m);
    return { name: m.name, cost };
  });
  const totalMaterialCost = materialDetails.reduce((s, d) => s + d.cost, 0);

  // Packaging
  const packagingDetails = (input.packaging || []).map(p => {
    const cost = packagingCost(p);
    return { name: p.name, cost };
  });
  const totalPackagingCost = packagingDetails.reduce((s, d) => s + d.cost, 0);

  // Labor
  const laborDetails = (input.labor || []).map(l => {
    const cost = laborCost(l);
    return { name: l.name, cost };
  });
  const totalLaborCost = laborDetails.reduce((s, d) => s + d.cost, 0);

  // Other expenses (optional numbers, default 0)
  const overhead = input.overhead ?? 0;
  const utilities = input.utilities ?? 0;
  const misc = input.misc ?? 0;
  [overhead, utilities, misc].forEach(v => validatePositiveNumber(v, "expense"));

  const totalBatchCost = totalMaterialCost + totalPackagingCost + totalLaborCost + overhead + utilities + misc;
  if (totalBatchCost <= 0) throw new Error("Add at least one positive production cost before calculating a selling price");
  const unitCost = totalBatchCost / sellableQty;

  // Pricing
  const pricing = input.pricing || { mode: "markup", markupPct: 0 };
  let sellingPrice = 0;
  let markupPct = null;
  let marginPct = null;
  if (pricing.mode === "markup") {
    const pct = pricing.markupPct ?? 0;
    validatePositiveNumber(pct, "markupPct");
    sellingPrice = unitCost * (1 + pct / 100);
    markupPct = pct;
  } else if (pricing.mode === "margin") {
    const pct = pricing.marginPct ?? 0;
    validatePositiveNumber(pct, "marginPct");
    if (pct >= 100) throw new Error("marginPct must be in [0,100)");
    sellingPrice = unitCost / (1 - pct / 100);
    marginPct = pct;
    markupPct = (sellingPrice / unitCost - 1) * 100;
  } else if (pricing.mode === "manual") {
    const price = pricing.manualPrice;
    if (typeof price !== "number" || price <= 0) throw new Error("manualPrice must be a positive number");
    sellingPrice = price;
    markupPct = (sellingPrice / unitCost - 1) * 100;
    marginPct = (sellingPrice - unitCost) / sellingPrice * 100;
  } else {
    throw new Error(`Unsupported pricing mode: ${pricing.mode}`);
  }

  const revenuePerUnit = sellingPrice;
  const revenueBatch = revenuePerUnit * sellableQty;
  const profitPerUnit = revenuePerUnit - unitCost;
  const profitBatch = profitPerUnit * sellableQty;
  const profitMargin = (profitPerUnit / revenuePerUnit) * 100;

  return {
    breakdown: {
      materials: materialDetails,
      packaging: packagingDetails,
      labor: laborDetails,
      overhead,
      utilities,
      misc,
    },
    totals: {
      totalMaterialCost,
      totalPackagingCost,
      totalLaborCost,
      totalBatchCost,
    },
    quantities: {
      producedQty: input.producedQty,
      defectiveQty: input.defectiveQty,
      sellableQty,
    },
    unitCost,
    pricing: {
      mode: pricing.mode,
      sellingPrice,
      markupPct,
      marginPct,
    },
    revenue: {
      perUnit: revenuePerUnit,
      batch: revenueBatch,
    },
    profit: {
      perUnit: profitPerUnit,
      batch: profitBatch,
      marginPct: profitMargin,
    },
    currency: input.currency ?? "USD",
  };
}

window.CalcSmith = window.CalcSmith || {};
window.CalcSmith.calculateBatch = calculateBatch;
window.CalcSmith.formulas = {
  "candle-cost": function (v) {
    try {
      // v already contains arrays for repeatable fields (materials, packaging, labor)
      const input = {
        producedQty: v.producedQty,
        defectiveQty: v.defectiveQty,
        currency: v.currency,
        materials: v.materials,
        packaging: v.packaging,
        labor: v.labor,
        overhead: v.overhead,
        utilities: v.utilities,
        misc: v.misc,
        pricing: {
          mode: v.pricingMode,
          markupPct: v.markupPct,
          marginPct: v.marginPct,
          manualPrice: v.manualPrice,
        },
      };
      const result = calculateBatch(input);
      const rows = [];
      // Cost summary
      rows.push({ label: "Total material cost", value: result.totals.totalMaterialCost, format: "currency" });
      rows.push({ label: "Total packaging cost", value: result.totals.totalPackagingCost, format: "currency" });
      rows.push({ label: "Total labor cost", value: result.totals.totalLaborCost, format: "currency" });
      rows.push({ label: "Overhead", value: result.breakdown.overhead, format: "currency" });
      rows.push({ label: "Utilities", value: result.breakdown.utilities, format: "currency" });
      rows.push({ label: "Miscellaneous", value: result.breakdown.misc, format: "currency" });
      rows.push({ label: "Total batch cost", value: result.totals.totalBatchCost, format: "currency" });
      // Production summary
      rows.push({ label: "Sellable units", value: result.quantities.sellableQty, format: "integer" });
      rows.push({ label: "Cost per sellable unit", value: result.unitCost, format: "currency" });
      // Pricing summary
      rows.push({ label: "Selling price per unit", value: result.pricing.sellingPrice, format: "currency" });
      rows.push({ label: "Total potential revenue", value: result.revenue.batch, format: "currency" });
      rows.push({ label: "Total profit", value: result.profit.batch, format: "currency" });
      rows.push({ label: "Profit per unit", value: result.profit.perUnit, format: "currency" });
      rows.push({ label: "Profit margin", value: result.profit.marginPct / 100, format: "percent" });
      rows.push({ label: "Markup percentage", value: result.pricing.markupPct, format: "percent" });
      if (result.pricing.marginPct != null) {
        rows.push({ label: "Target margin percentage", value: result.pricing.marginPct / 100, format: "percent" });
      }
      return rows;
    } catch (e) {
      return [{ label: "Error", value: e.message }];
    }
  },
  "compound-interest-calculator": function (v) {
    if (v.principal == null || v.rate == null || v.years == null) return [];
    const n = parseFloat(v.freq);
    const final = v.principal * Math.pow(1 + v.rate / 100 / n, n * v.years);
    const interest = final - v.principal;
    return [
      { label: "Final balance", value: final, format: "currency" },
      { label: "Total interest earned", value: interest, format: "currency" },
      { label: "Growth multiple", value: v.principal > 0 ? final / v.principal : 0, hint: "How many times your starting amount you end up with." },
    ];
  },
  "handmade-product-cost": function (v) {
    try {
      const input = {
        producedQty: v.producedQty,
        defectiveQty: v.defectiveQty,
        currency: v.currency,
        materials: v.materials,
        packaging: v.packaging,
        labor: v.labor,
        overhead: v.overhead,
        utilities: v.utilities,
        misc: v.misc,
        pricing: {
          mode: v.pricingMode,
          markupPct: v.markupPct,
          marginPct: v.marginPct,
          manualPrice: v.manualPrice,
        },
      };
      const result = calculateBatch(input);
      const rows = [];
      rows.push({ label: "Total material cost", value: result.totals.totalMaterialCost, format: "currency" });
      rows.push({ label: "Total packaging cost", value: result.totals.totalPackagingCost, format: "currency" });
      rows.push({ label: "Total labor cost", value: result.totals.totalLaborCost, format: "currency" });
      rows.push({ label: "Overhead", value: result.breakdown.overhead, format: "currency" });
      rows.push({ label: "Utilities", value: result.breakdown.utilities, format: "currency" });
      rows.push({ label: "Miscellaneous", value: result.breakdown.misc, format: "currency" });
      rows.push({ label: "Total batch cost", value: result.totals.totalBatchCost, format: "currency" });
      rows.push({ label: "Sellable units", value: result.quantities.sellableQty, format: "integer" });
      rows.push({ label: "Cost per sellable unit", value: result.unitCost, format: "currency" });
      rows.push({ label: "Selling price per unit", value: result.pricing.sellingPrice, format: "currency" });
      rows.push({ label: "Total potential revenue", value: result.revenue.batch, format: "currency" });
      rows.push({ label: "Total profit", value: result.profit.batch, format: "currency" });
      rows.push({ label: "Profit per unit", value: result.profit.perUnit, format: "currency" });
      rows.push({ label: "Profit margin", value: result.profit.marginPct / 100, format: "percent" });
      rows.push({ label: "Markup percentage", value: result.pricing.markupPct, format: "percent" });
      if (result.pricing.marginPct != null) {
        rows.push({ label: "Target margin percentage", value: result.pricing.marginPct / 100, format: "percent" });
      }
      return rows;
    } catch (e) {
      return [{ label: "Error", value: e.message }];
    }
  },
  "jewellery-cost": function (v) {
    try {
      const input = {
        producedQty: v.producedQty,
        defectiveQty: v.defectiveQty,
        currency: v.currency,
        materials: v.materials,
        packaging: v.packaging,
        labor: v.labor,
        overhead: v.overhead,
        utilities: v.utilities,
        misc: v.misc,
        pricing: {
          mode: v.pricingMode,
          markupPct: v.markupPct,
          marginPct: v.marginPct,
          manualPrice: v.manualPrice
        }
      };
      const result = calculateBatch(input);
      const rows = [];
      rows.push({ label: "Total material cost", value: result.totals.totalMaterialCost, format: "currency" });
      rows.push({ label: "Total packaging cost", value: result.totals.totalPackagingCost, format: "currency" });
      rows.push({ label: "Total labor cost", value: result.totals.totalLaborCost, format: "currency" });
      rows.push({ label: "Overhead", value: result.breakdown.overhead, format: "currency" });
      rows.push({ label: "Utilities", value: result.breakdown.utilities, format: "currency" });
      rows.push({ label: "Miscellaneous", value: result.breakdown.misc, format: "currency" });
      rows.push({ label: "Total batch cost", value: result.totals.totalBatchCost, format: "currency" });
      rows.push({ label: "Sellable units", value: result.quantities.sellableQty, format: "integer" });
      rows.push({ label: "Cost per sellable unit", value: result.unitCost, format: "currency" });
      rows.push({ label: "Selling price per unit", value: result.pricing.sellingPrice, format: "currency" });
      rows.push({ label: "Total potential revenue", value: result.revenue.batch, format: "currency" });
      rows.push({ label: "Total profit", value: result.profit.batch, format: "currency" });
      rows.push({ label: "Profit per unit", value: result.profit.perUnit, format: "currency" });
      rows.push({ label: "Profit margin", value: result.profit.marginPct / 100, format: "percent" });
      rows.push({ label: "Markup percentage", value: result.pricing.markupPct, format: "percent" });
      if (result.pricing.marginPct != null) {
        rows.push({ label: "Target margin percentage", value: result.pricing.marginPct / 100, format: "percent" });
      }
      return rows;
    } catch (e) {
      return [{ label: "Error", value: e.message }];
    }
  },
  "percentage-calculator": function (v) {
    if (v.x == null || v.y == null) return [];
    if (v.mode === "of") {
      return [
        { label: `${v.x}% of ${v.y}`, value: v.x / 100 * v.y },
        { label: "Formula", value: `${v.x} ÷ 100 × ${v.y}` },
      ];
    }
    if (v.mode === "is") {
      if (v.y === 0) return [{ label: "Result", value: "Y can't be zero" }];
      return [
        { label: `${v.x} as a percent of ${v.y}`, value: v.x / v.y, format: "percent" },
        { label: "Formula", value: `${v.x} ÷ ${v.y} × 100` },
      ];
    }
    if (v.x === 0) return [{ label: "Result", value: "X can't be zero for percentage change" }];
    const change = (v.y - v.x) / Math.abs(v.x);
    return [
      { label: `Change from ${v.x} to ${v.y}`, value: change, format: "percent" },
      { label: "Absolute change", value: v.y - v.x },
    ];
  },
  "soap-cost": function (v) {
    try {
      const input = {
        producedQty: v.producedQty,
        defectiveQty: v.defectiveQty,
        currency: v.currency,
        materials: v.materials,
        packaging: v.packaging,
        labor: v.labor,
        overhead: v.overhead,
        utilities: v.utilities,
        misc: v.misc,
        pricing: {
          mode: v.pricingMode,
          markupPct: v.markupPct,
          marginPct: v.marginPct,
          manualPrice: v.manualPrice,
        },
      };
      const result = calculateBatch(input);
      const rows = [];
      rows.push({ label: "Total material cost", value: result.totals.totalMaterialCost, format: "currency" });
      rows.push({ label: "Total packaging cost", value: result.totals.totalPackagingCost, format: "currency" });
      rows.push({ label: "Total labor cost", value: result.totals.totalLaborCost, format: "currency" });
      rows.push({ label: "Overhead", value: result.breakdown.overhead, format: "currency" });
      rows.push({ label: "Utilities", value: result.breakdown.utilities, format: "currency" });
      rows.push({ label: "Miscellaneous", value: result.breakdown.misc, format: "currency" });
      rows.push({ label: "Total batch cost", value: result.totals.totalBatchCost, format: "currency" });
      rows.push({ label: "Sellable units", value: result.quantities.sellableQty, format: "integer" });
      rows.push({ label: "Cost per sellable unit", value: result.unitCost, format: "currency" });
      rows.push({ label: "Selling price per unit", value: result.pricing.sellingPrice, format: "currency" });
      rows.push({ label: "Total potential revenue", value: result.revenue.batch, format: "currency" });
      rows.push({ label: "Total profit", value: result.profit.batch, format: "currency" });
      rows.push({ label: "Profit per unit", value: result.profit.perUnit, format: "currency" });
      rows.push({ label: "Profit margin", value: result.profit.marginPct / 100, format: "percent" });
      rows.push({ label: "Markup percentage", value: result.pricing.markupPct, format: "percent" });
      if (result.pricing.marginPct != null) {
        rows.push({ label: "Target margin percentage", value: result.pricing.marginPct / 100, format: "percent" });
      }
      return rows;
    } catch (e) {
      return [{ label: "Error", value: e.message }];
    }
  },
  "tip-calculator": function (v) {
    if (v.bill == null || v.pct == null || v.people == null || v.people < 1) return [];
    const tip = v.bill * v.pct / 100;
    const total = v.bill + tip;
    const rows = [
      { label: "Tip", value: tip, format: "currency" },
      { label: "Total with tip", value: total, format: "currency" },
    ];
    if (v.people > 1) rows.push({ label: `Each of ${Math.floor(v.people)} people pays`, value: total / Math.floor(v.people), format: "currency" });
    return rows;
  }
};
})();

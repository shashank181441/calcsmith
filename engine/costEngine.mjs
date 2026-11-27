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

import { convert, unitCategories } from "./unitConversion.mjs";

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

export function calculateBatch(input) {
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

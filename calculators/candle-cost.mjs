// Candle Cost Calculator – uses repeatable fields for materials, packaging, and labor.
import { calculateBatch } from "../engine/costEngine.mjs";

export default {
  slug: "candle-cost",
  category: "tools",
  title: "Candle Cost Calculator — Batch Cost & Pricing",
  h1: "Candle Cost Calculator",
  description: "Calculate material, packaging, labor, and pricing for a batch of candles. Supports repeatable components and automatic unit conversion.",
  intro: "Enter candle batch details, list materials, packaging, labor, and choose a pricing method to see costs and suggested selling price.",
  fields: [
    { id: "productName", label: "Product name", type: "text", placeholder: "Soy Candle", default: "Soy Candle" },
    { id: "candleType", label: "Candle type", type: "select", default: "container", options: [
        { value: "container", label: "Container" },
        { value: "pillar", label: "Pillar" },
        { value: "votive", label: "Votive" },
        { value: "wax-melt", label: "Wax‑melt" },
        { value: "other", label: "Other" },
      ] },
    { id: "producedQty", label: "Total candles produced", type: "number", min: 0, placeholder: "100", default: 100, step: "any" },
    { id: "defectiveQty", label: "Defective candles", type: "number", min: 0, placeholder: "0", default: 0, step: "any" },
    { id: "currency", label: "Currency (ISO code)", type: "text", placeholder: "USD", default: "USD" },
    {
      id: "materials",
      label: "Materials",
      type: "repeatable",
      subFields: [
        { id: "name", label: "Material name", type: "text", placeholder: "Wax", default: "Wax" },
        { id: "purchaseQty", label: "Purchase quantity", type: "number", min: 0, placeholder: "1000", step: "any" },
        { id: "purchaseUnit", label: "Purchase unit", type: "select", default: "g", options: [
            { value: "mg", label: "mg" }, { value: "g", label: "g" }, { value: "kg", label: "kg" }, { value: "oz", label: "oz" }, { value: "lb", label: "lb" }
          ] },
        { id: "purchasePrice", label: "Purchase price (per purchaseQty)", type: "number", min: 0, placeholder: "12", step: "any" },
        { id: "consumedQty", label: "Consumed quantity", type: "number", min: 0, placeholder: "600", step: "any" },
        { id: "consumedUnit", label: "Consumed unit", type: "select", default: "g", options: [
            { value: "mg", label: "mg" }, { value: "g", label: "g" }, { value: "kg", label: "kg" }, { value: "oz", label: "oz" }, { value: "lb", label: "lb" }
          ] },
      ]
    },
    {
      id: "packaging",
      label: "Packaging",
      type: "repeatable",
      subFields: [
        { id: "name", label: "Packaging name", type: "text", placeholder: "Container" },
        { id: "purchaseQty", label: "Purchase quantity", type: "number", min: 0, placeholder: "200", step: "any" },
        { id: "purchaseUnit", label: "Purchase unit", type: "select", default: "pieces", options: [
            { value: "pieces", label: "pieces" }, { value: "units", label: "units" }
          ] },
        { id: "purchasePrice", label: "Purchase price (per purchaseQty)", type: "number", min: 0, placeholder: "5", step: "any" },
        { id: "consumedQty", label: "Consumed quantity", type: "number", min: 0, placeholder: "150", step: "any" },
        { id: "consumedUnit", label: "Consumed unit", type: "select", default: "pieces", options: [
            { value: "pieces", label: "pieces" }, { value: "units", label: "units" }
          ] },
      ]
    },
    {
      id: "labor",
      label: "Labor",
      type: "repeatable",
      subFields: [
        { id: "name", label: "Task", type: "text", placeholder: "Mix wax" },
        { id: "hours", label: "Hours", type: "number", min: 0, placeholder: "2", step: "any" },
        { id: "rate", label: "Hourly rate", type: "number", min: 0, placeholder: "15", step: "any" },
      ]
    },
    { id: "overhead", label: "Overhead (flat amount)", type: "number", min: 0, placeholder: "0", default: 0, step: "any" },
    { id: "utilities", label: "Utilities (flat amount)", type: "number", min: 0, placeholder: "0", default: 0, step: "any" },
    { id: "misc", label: "Miscellaneous expenses", type: "number", min: 0, placeholder: "0", default: 0, step: "any" },
    { id: "pricingMode", label: "Pricing method", type: "select", default: "markup", options: [
        { value: "markup", label: "Markup %" },
        { value: "margin", label: "Target profit margin %" },
        { value: "manual", label: "Manual selling price" },
      ] },
    { id: "markupPct", label: "Markup percentage", type: "number", min: 0, placeholder: "20", default: 20, step: "any" },
    { id: "marginPct", label: "Target margin percentage", type: "number", min: 0, max: 99, placeholder: "25", default: 25, step: "any" },
    { id: "manualPrice", label: "Manual selling price per unit", type: "number", min: 0, placeholder: "10", default: 10, step: "any" },
  ],
  compute(v) {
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
  explanation: [
    "This calculator gathers candle batch details, material, packaging, and labor information, then uses the MakerCost costing engine to compute total costs, unit cost, and suggested selling price based on the selected pricing method.",
    "Materials, packaging, and labor rows accept repeatable entries. Compatible units are converted automatically, and the result includes a detailed cost breakdown.",
    "Start with the exact purchase pack and its price, then enter only the amount used for the batch. For example, if a 1 kg bag costs $20 and a batch uses 250 g, the material cost is $5. The calculator converts compatible mass, volume, or count units; purchase and consumed units must stay within the same unit category. Add separate rows for different materials instead of blending their prices.",
    "Count only packaging actually used, include every paid production task, and allocate a fair share of overhead such as studio rent or tool wear to the batch. Enter batch utilities and other expenses once to avoid double counting. Defective units reduce sellable quantity, so they increase the cost allocated to each remaining unit. Review the cost breakdown before choosing a markup or target margin; the suggested price is a starting point, not a guarantee of demand.",
    "For candles, list wax by mass, fragrance oil by volume, and wicks, jars, lids, warning labels, and boxes by count. Include test pours or expected rejects in production yield and allocate their material use to the batch. Consider dye, embeds, vessel breakage, and cleanup time. Cure time is not automatically a labor charge unless you assign labor or overhead for it."
  ],
  faqs: [
    { q: "Can I add multiple material rows?", a: "Yes. Use Add in Materials to create a row for each component; enter its purchase amount, price, and consumed amount." },
    { q: "Which units can I use?", a: "Use matching categories: mass (mg, g, kg, oz, lb), volume (ml, L, fl oz), or count (pieces, units)." },
    { q: "How is the selling price calculated?", a: "Markup adds a percentage to unit cost; target margin calculates the price for a profit share of revenue; manual pricing uses the price you enter." }
  ],
};

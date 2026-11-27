# MakerCost Costing Engine Formulas

## Input Schema
```js
{
  producedQty: number,          // total units produced (including defective)
  defectiveQty?: number,       // units that are defective (default 0)
  currency?: string,            // e.g. "USD"
  materials?: [
    {
      name: string,
      purchaseQty: number,     // quantity purchased
      purchaseUnit: string,    // unit of purchase (g, kg, oz, lb, ml, L, pieces, ...)
      purchasePrice: number,   // total price paid for purchaseQty
      consumedQty: number,     // quantity used in the batch
      consumedUnit: string,    // unit of consumption (must be compatible)
    },
    ...
  ],
  packaging?: [
    {
      name: string,
      purchaseQty: number,
      purchaseUnit: string,
      purchasePrice: number,
      consumedQty: number,
      consumedUnit: string,
    },
    ...
  ],
  labor?: [
    { name: string, hours: number, rate: number },
    ...
  ],
  overhead?: number,   // additional flat cost for the batch
  utilities?: number,  // flat cost for utilities
  misc?: number,       // any other flat cost
  pricing?: {
    mode: "markup" | "margin" | "manual",
    markupPct?: number,   // used when mode === "markup"
    marginPct?: number,   // used when mode === "margin"
    manualPrice?: number, // used when mode === "manual"
  }
}
```

## Conversion Rules
- Conversions are only allowed within the **same category** (mass, volume, count).
- Mass: `mg`, `g`, `kg`, `oz`, `lb`
- Volume: `ml`, `L`, `fl oz`
- Count: `pieces`, `units`
- The `convert(value, from, to)` function in `unitConversion.mjs` throws an `Error` if the units are not compatible.

## Material Cost
```
materialCost = Σ ( (consumedQty / conversionFactor) * (purchasePrice / purchaseQty) )
```
- `consumedQty` is first converted to the same unit as `purchaseUnit`.
- The per‑unit price is `purchasePrice / purchaseQty`.

## Packaging Cost
Same formula as material cost, applied to each packaging item.

## Labor Cost
```
laborCost = Σ (hours * rate)
```

## Overheads, Utilities, Miscellaneous
These are flat numbers added directly to the batch cost.

## Total Batch Cost
```
totalBatchCost = materialCost + packagingCost + laborCost + overhead + utilities + misc
```

## Sellable Units
```
sellableUnits = producedQty - defectiveQty
```

## Unit Cost (cost per sellable unit)
```
unitCost = totalBatchCost / sellableUnits
```

## Pricing Modes
- **Markup**: `sellingPrice = unitCost * (1 + markupPct/100)`
- **Margin**: `sellingPrice = unitCost / (1 - marginPct/100)`
- **Manual**: `sellingPrice = manualPrice`

Both markup and margin store the percentage used for reference.

## Profit per Unit
```
profitPerUnit = sellingPrice - unitCost
```

## Overall Result Structure (returned by `calculateBatch`)
```js
{
  totals: {
    totalMaterialCost: number,
    totalPackagingCost: number,
    totalLaborCost: number,
    totalBatchCost: number,
  },
  unitCost: number,
  sellableUnits: number,
  pricing: {
    mode: string,
    markupPct?: number,
    marginPct?: number,
    manualPrice?: number,
    sellingPrice: number,
  },
  profit: {
    perUnit: number,
    marginPct: number,
  }
}
```

These formulas are deliberately simple, avoiding density‑based conversions or currency conversion. They can be extended later if needed.

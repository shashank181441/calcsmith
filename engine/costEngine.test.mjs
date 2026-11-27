import { describe, it } from 'node:test';
import assert from 'node:assert';
import { calculateBatch } from './costEngine.mjs';

function round(num) { return Math.round(num * 1000) / 1000; }

describe('MakerCost costing engine', () => {
  it('calculates material cost with simple unit', () => {
    const input = {
      producedQty: 100,
      defectiveQty: 0,
      currency: 'USD',
      materials: [
        {
          name: 'Wax',
          purchaseQty: 1000,
          purchaseUnit: 'g',
          purchasePrice: 12,
          consumedQty: 600,
          consumedUnit: 'g'
        }
      ]
    };
    const result = calculateBatch(input);
    assert.strictEqual(round(result.totals.totalMaterialCost), 7.2);
    assert.strictEqual(round(result.unitCost), round(result.totals.totalBatchCost / 100));
  });

  it('handles multiple materials with conversions', () => {
    const input = {
      producedQty: 50,
      defectiveQty: 0,
      materials: [
        { name: 'Wax', purchaseQty: 1, purchaseUnit: 'kg', purchasePrice: 20, consumedQty: 600, consumedUnit: 'g' },
        { name: 'Fragrance', purchaseQty: 2, purchaseUnit: 'oz', purchasePrice: 8, consumedQty: 1, consumedUnit: 'oz' }
      ]
    };
    const result = calculateBatch(input);
    // Wax cost: (600g / 1000g) * 20 = 12
    // Fragrance cost: (1oz / 2oz) * 8 = 4
    assert.strictEqual(round(result.totals.totalMaterialCost), 16);
  });

  it('rejects incompatible unit conversion', () => {
    const input = {
      producedQty: 10,
      defectiveQty: 0,
      materials: [
        { name: 'Wax', purchaseQty: 1, purchaseUnit: 'kg', purchasePrice: 10, consumedQty: 500, consumedUnit: 'ml' }
      ]
    };
    assert.throws(() => calculateBatch(input), /Incompatible units/);
  });

  it('calculates packaging cost', () => {
    const input = {
      producedQty: 20,
      defectiveQty: 0,
      packaging: [
        { name: 'Box', purchaseQty: 100, purchaseUnit: 'pieces', purchasePrice: 5, consumedQty: 20, consumedUnit: 'pieces' }
      ]
    };
    const result = calculateBatch(input);
    // (20/100)*5 = 1
    assert.strictEqual(round(result.totals.totalPackagingCost), 1);
  });

  it('calculates labor cost with multiple entries', () => {
    const input = {
      producedQty: 30,
      defectiveQty: 0,
      labor: [
        { name: 'Mix', hours: 2, rate: 15 },
        { name: 'Pour', hours: 1, rate: 20 }
      ]
    };
    const result = calculateBatch(input);
    // 2*15 + 1*20 = 50
    assert.strictEqual(round(result.totals.totalLaborCost), 50);
  });

  it('computes total batch cost and unit cost with all components', () => {
    const input = {
      producedQty: 100,
      defectiveQty: 5,
      materials: [
        { name: 'Wax', purchaseQty: 1000, purchaseUnit: 'g', purchasePrice: 12, consumedQty: 600, consumedUnit: 'g' }
      ],
      packaging: [
        { name: 'Box', purchaseQty: 200, purchaseUnit: 'pieces', purchasePrice: 10, consumedQty: 100, consumedUnit: 'pieces' }
      ],
      labor: [
        { name: 'Mix', hours: 3, rate: 15 }
      ],
      overhead: 5,
      utilities: 2,
      misc: 1
    };
    const result = calculateBatch(input);
    // material 7.2, packaging (100/200)*10=5, labor 45, other 8 => total 65.2
    assert.strictEqual(round(result.totals.totalBatchCost), 65.2);
    // sellable = 95, unitCost = 65.2/95 ≈ 0.686315
    assert.strictEqual(round(result.unitCost), round(65.2 / 95));
  });

  it('applies markup pricing correctly', () => {
    const input = {
      producedQty: 10,
      defectiveQty: 0,
      materials: [{ name: 'Wax', purchaseQty: 10, purchaseUnit: 'g', purchasePrice: 10, consumedQty: 5, consumedUnit: 'g' }],
      pricing: { mode: 'markup', markupPct: 20 }
    };
    const result = calculateBatch(input);
    const expectedUnitCost = result.unitCost; // (5/10)*10 = 5
    assert.strictEqual(round(result.pricing.sellingPrice), round(expectedUnitCost * 1.2));
    assert.strictEqual(result.pricing.markupPct, 20);
  });

  it('applies target margin pricing correctly', () => {
    const input = {
      producedQty: 10,
      defectiveQty: 0,
      materials: [{ name: 'Wax', purchaseQty: 10, purchaseUnit: 'g', purchasePrice: 10, consumedQty: 5, consumedUnit: 'g' }],
      pricing: { mode: 'margin', marginPct: 25 }
    };
    const result = calculateBatch(input);
    const unitCost = result.unitCost;
    const expectedPrice = unitCost / (1 - 0.25);
    assert.strictEqual(round(result.pricing.sellingPrice), round(expectedPrice));
    assert.strictEqual(round(result.pricing.marginPct), 25);
  });

  it('handles manual pricing and profit calculations', () => {
    const input = {
      producedQty: 10,
      defectiveQty: 0,
      materials: [{ name: 'Wax', purchaseQty: 10, purchaseUnit: 'g', purchasePrice: 10, consumedQty: 5, consumedUnit: 'g' }],
      pricing: { mode: 'manual', manualPrice: 8 }
    };
    const result = calculateBatch(input);
    const unitCost = result.unitCost;
    assert.strictEqual(round(result.pricing.sellingPrice), 8);
    assert.strictEqual(round(result.profit.perUnit), round(8 - unitCost));
    assert.ok(result.profit.marginPct > 0);
  });

  it('rejects negative values and invalid quantities', () => {
    const badInput = {
      producedQty: -5,
      defectiveQty: 0,
      materials: []
    };
    assert.throws(() => calculateBatch(badInput), /producedQty/);
    const badDef = { producedQty: 5, defectiveQty: 6, materials: [] };
    assert.throws(() => calculateBatch(badDef), /defectiveQty cannot exceed/);
  });
  it('rejects zero purchase quantity and non-finite values', () => {
    assert.throws(() => calculateBatch({
      producedQty: 1, defectiveQty: 0,
      materials: [{ name: 'Wax', purchaseQty: 0, purchaseUnit: 'g', purchasePrice: 10, consumedQty: 1, consumedUnit: 'g' }]
    }), /purchaseQty must be greater than zero/);
    assert.throws(() => calculateBatch({ producedQty: Infinity, defectiveQty: 0 }), /producedQty/);
  });

  it('rejects a zero-cost batch instead of returning invalid margin values', () => {
    assert.throws(() => calculateBatch({
      producedQty: 10, defectiveQty: 0, materials: [], packaging: [], labor: [],
      pricing: { mode: 'markup', markupPct: 20 }
    }), /positive production cost/);
  });

  it('rejects invalid target margin values', () => {
    assert.throws(() => calculateBatch({
      producedQty: 10, defectiveQty: 0,
      materials: [{ name: 'Wax', purchaseQty: 10, purchaseUnit: 'g', purchasePrice: 10, consumedQty: 5, consumedUnit: 'g' }],
      pricing: { mode: 'margin', marginPct: NaN }
    }), /marginPct/);
  });

});

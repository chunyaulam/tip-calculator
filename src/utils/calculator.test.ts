import { describe, expect, it } from 'vitest';
import { calculateBill, calculateComparison } from './calculator';

describe('calculateBill', () => {
  it('calculates tip and grand total accurately', () => {
    const res = calculateBill({
      billAmount: 100,
      tipPercent: 18,
      peopleCount: 1,
    });

    expect(res.billAmount).toBe(100);
    expect(res.tipAmount).toBe(18);
    expect(res.grandTotal).toBe(118);
    expect(res.perPersonTotal).toBe(118);
  });

  it('splits bill and tip among multiple people', () => {
    const res = calculateBill({
      billAmount: 120,
      tipPercent: 20,
      peopleCount: 4,
    });

    expect(res.tipAmount).toBe(24);
    expect(res.grandTotal).toBe(144);
    expect(res.perPersonTotal).toBe(36);
    expect(res.perPersonBill).toBe(30);
    expect(res.perPersonTip).toBe(6);
  });

  it('supports rounding grand total up or to nearest dollar', () => {
    const up = calculateBill({
      billAmount: 52.3,
      tipPercent: 18,
      peopleCount: 1,
      rounding: 'up',
    });
    // 52.30 + 9.41 = 61.71 -> ceil 62, tip = 9.70
    expect(up.grandTotal).toBe(62);
    expect(up.tipAmount).toBe(9.7);

    const nearest = calculateBill({
      billAmount: 52.3,
      tipPercent: 18,
      peopleCount: 1,
      rounding: 'nearest',
    });
    // 61.71 -> round 62
    expect(nearest.grandTotal).toBe(62);
    expect(nearest.tipAmount).toBe(9.7);
  });

  it('handles zero or negative inputs gracefully', () => {
    const res = calculateBill({
      billAmount: -20,
      tipPercent: 15,
      peopleCount: 0,
    });

    expect(res.billAmount).toBe(0);
    expect(res.grandTotal).toBe(0);
    expect(res.perPersonTotal).toBe(0);
  });
});

describe('calculateComparison', () => {
  it('returns comparison rows for all preset percentages', () => {
    const rows = calculateComparison(100, [10, 15, 18, 20, 25], 2);
    expect(rows).toHaveLength(5);
    expect(rows[0].tipPercent).toBe(10);
    expect(rows[0].result.tipAmount).toBe(10);
    expect(rows[0].result.perPersonTotal).toBe(55);
    expect(rows[4].tipPercent).toBe(25);
    expect(rows[4].result.grandTotal).toBe(125);
    expect(rows[4].result.perPersonTotal).toBe(62.5);
  });
});

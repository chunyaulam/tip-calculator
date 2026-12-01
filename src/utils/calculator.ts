export type RoundingMode = 'none' | 'nearest' | 'up';

export interface CalculationInput {
  billAmount: number;
  tipPercent: number;
  peopleCount: number;
  rounding?: RoundingMode;
}

export interface CalculationResult {
  billAmount: number;
  tipAmount: number;
  grandTotal: number;
  perPersonTotal: number;
  perPersonBill: number;
  perPersonTip: number;
}

export interface TipComparisonRow {
  tipPercent: number;
  result: CalculationResult;
}

/** Round a monetary value to 2 decimal places safely. */
export function roundCents(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Calculate tip, grand total, and per-person split for a restaurant bill.
 */
export function calculateBill(input: CalculationInput): CalculationResult {
  const billAmount = Math.max(
    0,
    Number.isFinite(input.billAmount) ? input.billAmount : 0,
  );
  const tipPercent = Math.max(
    0,
    Number.isFinite(input.tipPercent) ? input.tipPercent : 0,
  );
  const peopleCount = Math.max(1, Math.floor(input.peopleCount || 1));
  const rounding: RoundingMode = input.rounding ?? 'none';

  let tipAmount = roundCents(billAmount * (tipPercent / 100));
  let grandTotal = roundCents(billAmount + tipAmount);

  if (rounding === 'nearest' && grandTotal > 0) {
    grandTotal = Math.round(grandTotal);
    tipAmount = roundCents(Math.max(0, grandTotal - billAmount));
  } else if (rounding === 'up' && grandTotal > 0) {
    grandTotal = Math.ceil(grandTotal);
    tipAmount = roundCents(Math.max(0, grandTotal - billAmount));
  }

  return {
    billAmount: roundCents(billAmount),
    tipAmount,
    grandTotal,
    perPersonTotal: roundCents(grandTotal / peopleCount),
    perPersonBill: roundCents(billAmount / peopleCount),
    perPersonTip: roundCents(tipAmount / peopleCount),
  };
}

/**
 * Compute side-by-side comparison rows for multiple tip percentages.
 */
export function calculateComparison(
  billAmount: number,
  tipPercentages: number[],
  peopleCount: number,
  rounding: RoundingMode = 'none',
): TipComparisonRow[] {
  return tipPercentages.map((tipPercent) => ({
    tipPercent,
    result: calculateBill({
      billAmount,
      tipPercent,
      peopleCount,
      rounding,
    }),
  }));
}

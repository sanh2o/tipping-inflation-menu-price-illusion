export function mealBill(base = 100, inflPct = 25, tipPct = 22, taxPct = 8) {
  const sub = base * (1 + inflPct / 100);
  const tax = sub * (taxPct / 100);
  const tip = sub * (tipPct / 100);
  return { sub, tax, tip, total: sub + tax + tip };
}

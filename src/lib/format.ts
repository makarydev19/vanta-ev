const priceFmt = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

/** €2,424,000 */
export function formatPrice(n: number): string {
  return priceFmt.format(n);
}

const amountFmt = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });

/** 2,424,000 (no currency symbol — for display type where the € is set separately) */
export function formatAmount(n: number): string {
  return amountFmt.format(n);
}

/** "+ €24,000" or "included" */
export function formatOptionPrice(n: number): string {
  return n === 0 ? "Included" : `+ ${formatPrice(n)}`;
}

export function formatNumber(n: number, decimals = 0): string {
  return new Intl.NumberFormat("en-GB", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n);
}

export function pad(n: number, size: number): string {
  return String(Math.round(n)).padStart(size, "0");
}

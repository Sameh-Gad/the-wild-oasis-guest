const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatCount(
  count: number,
  singular: string,
  plural = `${singular}s`,
): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

export function formatPrice(amount: number): string {
  return priceFormatter.format(amount);
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

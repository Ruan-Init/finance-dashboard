export function formatCurrency(
  value: number,
  compact = false,
  locale = "en-US",
): string {
  if (compact && Math.abs(value) >= 1000) {
    const suffixes = ["", "K", "M", "B"];
    const tier = Math.floor(Math.log10(Math.abs(value)) / 3);
    const scaled = value / Math.pow(1000, tier);
    return `$${scaled.toFixed(1)}${suffixes[tier]}`;
  }
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercent(value: number, withSign = true): string {
  const sign = withSign && value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function formatNumber(
  value: number,
  decimals = 2,
  locale = "en-US",
): string {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function getChangeColor(value: number): string {
  if (value > 0) return "text-neon-cyan";
  if (value < 0) return "text-neon-pink";
  return "text-gray-400";
}

export function getChangeIcon(value: number): "↑" | "↓" | "→" {
  if (value > 0) return "↑";
  if (value < 0) return "↓";
  return "→";
}

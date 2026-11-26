// Number formatting helpers shared by every StatNusa view.

// Group thousands with commas: 50759000 -> "50,759,000".
export function groupThousands(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Millions with two decimals: 284.44 -> "284.44".
export function millions(n, digits = 2) {
  return n.toFixed(digits);
}

// A percentage with a fixed number of decimals and a % sign.
export function percent(n, digits = 2) {
  return `${n.toFixed(digits)}%`;
}

// A signed percentage for growth figures: 5.11 -> "+5.11%", -2.1 -> "-2.10%".
export function signedPercent(n, digits = 2) {
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(digits)}%`;
}

// Share of a total as a percentage string: sharePercent(50, 200) -> "25.0%".
export function sharePercent(part, total, digits = 1) {
  if (!total) return "0%";
  return `${((part / total) * 100).toFixed(digits)}%`;
}

// Compact population for dense labels: 50759000 -> "50.8M", 549700 -> "0.5M".
export function compactPopulation(n) {
  return `${(n / 1e6).toFixed(1)}M`;
}

// Escape text that lands inside HTML built from strings.
export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

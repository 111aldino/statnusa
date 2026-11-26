// Hand-built SVG charts for StatNusa. No chart library: each function takes
// plain data and returns an SVG string the views drop into the page. All
// charts scale to their container through viewBox.

// A line chart over years. Points are {year, value}; the x axis is spaced by
// real year so uneven gaps (2020, 2023, 2024, 2025) stay honest.
export function lineChart(points, opts = {}) {
  const width = opts.width ?? 960;
  const height = opts.height ?? 300;
  const color = opts.color ?? "#C8102E";
  const formatValue = opts.formatValue ?? ((v) => String(v));
  const padL = 46, padR = 14, padT = 22, padB = 26;
  const years = points.map((p) => p.year);
  const values = points.map((p) => p.value);
  const minYear = Math.min(...years), maxYear = Math.max(...years);
  let minV = Math.min(...values), maxV = Math.max(...values);
  const span = (maxV - minV) || 1;
  minV -= span * 0.18;
  maxV += span * 0.22;
  const x = (year) => padL + ((year - minYear) / ((maxYear - minYear) || 1)) * (width - padL - padR);
  const y = (v) => padT + (1 - (v - minV) / (maxV - minV)) * (height - padT - padB);

  const grid = [0, 0.5, 1].map((f) => {
    const gv = minV + f * (maxV - minV);
    const gy = y(gv);
    return `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" class="chart-grid"/><text x="${padL - 6}" y="${gy + 3}" class="chart-axis" text-anchor="end">${formatValue(gv)}</text>`;
  }).join("");

  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(p.year).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const area = `${path} L${x(maxYear).toFixed(1)},${(height - padB).toFixed(1)} L${x(minYear).toFixed(1)},${(height - padB).toFixed(1)} Z`;
  const dots = points.map((p) =>
    `<circle cx="${x(p.year).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="3.5" fill="${color}"/>` +
    `<text x="${x(p.year).toFixed(1)}" y="${(y(p.value) - 9).toFixed(1)}" class="chart-value" text-anchor="middle">${formatValue(p.value)}</text>` +
    `<text x="${x(p.year).toFixed(1)}" y="${height - 8}" class="chart-axis" text-anchor="middle">${p.year}</text>`
  ).join("");

  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="${opts.ariaLabel ?? "line chart"}">` +
    `${grid}<path d="${area}" fill="${color}" opacity="0.08"/><path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>${dots}</svg>`;
}

// A bar chart with a zero baseline, so negative values (the 2020 contraction)
// draw below the axis in red. `highlight` names one bar to emphasise, and
// `target` draws a dashed reference line with a label.
export function barChart(bars, opts = {}) {
  const width = opts.width ?? 960;
  const height = opts.height ?? 300;
  const color = opts.color ?? "#14213D";
  const negativeColor = opts.negativeColor ?? "#C8102E";
  const highlightColor = opts.highlightColor ?? "#E9A426";
  const formatValue = opts.formatValue ?? ((v) => String(v));
  const padL = 40, padR = 12, padT = 24, padB = 26;
  const values = bars.map((b) => b.value);
  let minV = Math.min(0, ...values);
  let maxV = Math.max(0, ...values);
  if (opts.target != null) maxV = Math.max(maxV, opts.target);
  const span = (maxV - minV) || 1;
  minV -= span * 0.08;
  maxV += span * 0.16;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const y = (v) => padT + (1 - (v - minV) / (maxV - minV)) * plotH;
  const zeroY = y(0);
  const slot = plotW / bars.length;
  const barW = Math.min(56, slot * 0.62);

  const shapes = bars.map((b, i) => {
    const cx = padL + slot * i + slot / 2;
    const top = y(Math.max(b.value, 0));
    const bottom = y(Math.min(b.value, 0));
    const fill = opts.highlight === b.label ? highlightColor : (b.value < 0 ? negativeColor : color);
    const labelY = b.value < 0 ? bottom + 14 : top - 6;
    return `<rect x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1, bottom - top).toFixed(1)}" rx="3" fill="${fill}"/>` +
      `<text x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" class="chart-value" text-anchor="middle">${formatValue(b.value)}</text>` +
      `<text x="${cx.toFixed(1)}" y="${height - 8}" class="chart-axis" text-anchor="middle">${b.label}</text>`;
  }).join("");

  const targetLine = opts.target == null ? "" :
    `<line x1="${padL}" y1="${y(opts.target).toFixed(1)}" x2="${width - padR}" y2="${y(opts.target).toFixed(1)}" class="chart-target"/>` +
    `<text x="${width - padR}" y="${(y(opts.target) - 5).toFixed(1)}" class="chart-target-label" text-anchor="end">${opts.targetLabel ?? ""}</text>`;

  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="${opts.ariaLabel ?? "bar chart"}">` +
    `<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${width - padR}" y2="${zeroY.toFixed(1)}" class="chart-zero"/>${shapes}${targetLine}</svg>`;
}

// A donut chart. Slices are {label, value, color}; the centre shows the total
// through `centerLabel` (already formatted by the caller).
export function donutChart(slices, opts = {}) {
  const size = opts.size ?? 240;
  const cx = size / 2, cy = size / 2;
  const outer = size / 2 - 6;
  const inner = outer * 0.62;
  const total = slices.reduce((sum, s) => sum + s.value, 0) || 1;
  let angle = -Math.PI / 2;
  const arcs = slices.map((s) => {
    const sweep = (s.value / total) * Math.PI * 2;
    const a0 = angle;
    const a1 = angle + sweep;
    angle = a1;
    const large = sweep > Math.PI ? 1 : 0;
    const p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
    return `<path d="M${p(outer, a0)} A${outer},${outer} 0 ${large} 1 ${p(outer, a1)} L${p(inner, a1)} A${inner},${inner} 0 ${large} 0 ${p(inner, a0)} Z" fill="${s.color}"/>`;
  }).join("");
  const center = opts.centerLabel
    ? `<text x="${cx}" y="${cy - 2}" class="chart-center" text-anchor="middle">${opts.centerLabel}</text>` +
      `<text x="${cx}" y="${cy + 16}" class="chart-center-sub" text-anchor="middle">${opts.centerSub ?? ""}</text>`
    : "";
  return `<svg viewBox="0 0 ${size} ${size}" class="chart donut" role="img" aria-label="${opts.ariaLabel ?? "donut chart"}">${arcs}${center}</svg>`;
}

// A population pyramid: male cohorts grow left from the centre, female right,
// youngest at the bottom. Groups are {label, male, female} in percent.
export function pyramidChart(groups, opts = {}) {
  const width = opts.width ?? 880;
  const rowH = 16;
  const height = groups.length * rowH + 34;
  const maleColor = opts.maleColor ?? "#14213D";
  const femaleColor = opts.femaleColor ?? "#C8102E";
  const labelW = 52;
  const sideW = (width - labelW) / 2 - 8;
  const maxV = Math.max(...groups.flatMap((g) => [g.male, g.female])) * 1.12;
  const ordered = [...groups].reverse(); // oldest at the top
  const rows = ordered.map((g, i) => {
    const top = 6 + i * rowH;
    const mw = (g.male / maxV) * sideW;
    const fw = (g.female / maxV) * sideW;
    const midL = width / 2 - labelW / 2;
    const midR = width / 2 + labelW / 2;
    return `<rect x="${(midL - mw).toFixed(1)}" y="${top}" width="${mw.toFixed(1)}" height="${rowH - 4}" rx="2" fill="${maleColor}"/>` +
      `<rect x="${midR.toFixed(1)}" y="${top}" width="${fw.toFixed(1)}" height="${rowH - 4}" rx="2" fill="${femaleColor}"/>` +
      `<text x="${width / 2}" y="${top + rowH - 8}" class="chart-axis" text-anchor="middle">${g.label}</text>` +
      `<text x="${(midL - mw - 4).toFixed(1)}" y="${top + rowH - 8}" class="chart-axis" text-anchor="end">${g.male.toFixed(1)}</text>` +
      `<text x="${(midR + fw + 4).toFixed(1)}" y="${top + rowH - 8}" class="chart-axis">${g.female.toFixed(1)}</text>`;
  }).join("");
  const legendY = height - 10;
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="${opts.ariaLabel ?? "population pyramid"}">${rows}` +
    `<rect x="${width / 2 - labelW / 2 - 92}" y="${legendY - 9}" width="10" height="10" fill="${maleColor}"/><text x="${width / 2 - labelW / 2 - 78}" y="${legendY}" class="chart-axis">Male</text>` +
    `<rect x="${width / 2 + labelW / 2 + 30}" y="${legendY - 9}" width="10" height="10" fill="${femaleColor}"/><text x="${width / 2 + labelW / 2 + 44}" y="${legendY}" class="chart-axis">Female</text></svg>`;
}

// Horizontal comparison bars for a handful of labelled values (e.g. HDI
// extremes). Rows are {label, value, color}; values print at the bar end.
export function hbarChart(rows, opts = {}) {
  const width = opts.width ?? 540;
  const rowH = 34;
  const height = rows.length * rowH + 8;
  const labelW = opts.labelW ?? 150;
  const maxV = (opts.max ?? Math.max(...rows.map((r) => r.value))) * 1.05;
  const barArea = width - labelW - 56;
  const shapes = rows.map((r, i) => {
    const top = 6 + i * rowH;
    const w = (r.value / maxV) * barArea;
    return `<text x="${labelW - 8}" y="${top + 16}" class="chart-axis" text-anchor="end">${r.label}</text>` +
      `<rect x="${labelW}" y="${top}" width="${w.toFixed(1)}" height="20" rx="3" fill="${r.color ?? "#14213D"}"/>` +
      `<text x="${(labelW + w + 6).toFixed(1)}" y="${top + 15}" class="chart-value">${r.display ?? r.value}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="${opts.ariaLabel ?? "comparison bars"}">${shapes}</svg>`;
}

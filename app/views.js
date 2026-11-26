// StatNusa views: one renderer per route. Each view returns HTML built from
// data.js, and a mount function that wires its controls (tabs, year buttons,
// search, sorting) after the HTML lands in the page.

import {
  HEADLINE, POPULATION_SERIES, GDP_GROWTH, INFLATION, STUNTING,
  AGE_GROUPS, PROVINCES, REGIONS, REGION_COLORS, ECONOMY_INDICATORS,
} from "./data.js";
import { lineChart, barChart, donutChart, pyramidChart, hbarChart } from "./charts.js";
import { groupThousands, percent, signedPercent, sharePercent, compactPopulation, escapeHtml } from "./format.js";

// --- Shared pieces -----------------------------------------------------------

function statCard(value, label, source, year) {
  return `<div class="stat-card"><div class="stat-value">${value}</div>` +
    `<div class="stat-label">${label}</div>` +
    `<div class="stat-source">${source} · ${year}</div></div>`;
}

function pageHead(kicker, title, lede) {
  return `<div class="page-head"><div class="kicker">${kicker}</div><h1>${title}</h1><p class="lede">${lede}</p></div>`;
}

function sourceNote(text) {
  return `<p class="source-note">${text}</p>`;
}

const NATIONAL_TOTAL = PROVINCES.reduce((sum, p) => sum + p.population, 0);
const LOCAL_GOVERNMENTS = PROVINCES.reduce((sum, p) => sum + p.cities + p.regencies, 0);

function regionTotals() {
  return REGIONS.map((region) => ({
    label: region,
    value: PROVINCES.filter((p) => p.region === region).reduce((sum, p) => sum + p.population, 0),
    color: REGION_COLORS[region],
  })).sort((a, b) => b.value - a.value);
}

function regionDonut() {
  const totals = regionTotals();
  const chart = donutChart(totals, {
    size: 230,
    centerLabel: "284.44M",
    centerSub: "people, 2025",
    ariaLabel: "Population share by geographical unit",
  });
  const legend = totals.map((t) =>
    `<li><span class="dot" style="background:${t.color}"></span><span class="legend-name">${t.label}</span>` +
    `<span class="legend-value">${compactPopulation(t.value)} · ${sharePercent(t.value, NATIONAL_TOTAL)}</span></li>`
  ).join("");
  return `<div class="donut-wrap">${chart}<ul class="legend">${legend}</ul></div>`;
}

// --- Overview ------------------------------------------------------------------

function homeChart(tab) {
  if (tab === "growth") {
    return barChart(GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.value })), {
      formatValue: (v) => signedPercent(v, 1),
      highlight: "2025",
      ariaLabel: "Real GDP growth by year",
    }) + sourceNote("Real GDP growth, % year on year. The 2020 bar is the pandemic contraction. Source: BPS.");
  }
  if (tab === "regions") {
    return regionDonut() + sourceNote("Population by geographical unit, BPS mid-2025 estimates. Java holds more than half the country.");
  }
  return lineChart(POPULATION_SERIES, {
    color: "#C8102E",
    formatValue: (v) => v.toFixed(1),
    ariaLabel: "Population trend 2020 to 2025",
  }) + sourceNote("Population in millions. 2020 is the census count; later years are BPS mid-year estimates.");
}

function renderOverview(state) {
  const h = HEADLINE;
  const tabButton = (id, label) =>
    `<button type="button" class="tab${state.homeTab === id ? " active" : ""}" data-home-tab="${id}">${label}</button>`;
  return `
  <section class="hero">
    <div class="kicker">StatNusa · Indonesia in Numbers</div>
    <h1>The archipelago, counted.</h1>
    <p class="lede">Indonesia is home to <strong>284.44 million people</strong> across <strong>38 provinces</strong> and
    <strong>${LOCAL_GOVERNMENTS} regencies and cities</strong> — the world's fourth most populous country.
    StatNusa gathers its headline figures on people, the economy, regions, and health, each with its source and year.</p>
    <div class="stat-grid">
      ${statCard("284.44M", "Population", h.population2025.source, h.population2025.year)}
      ${statCard("+5.11%", "Real GDP growth", "BPS", 2025)}
      ${statCard("US$ 5,060", "GDP per capita", h.gdpPerCapita.source, h.gdpPerCapita.year)}
      ${statCard("74.47 yrs", "Life expectancy", h.lifeExpectancy.source, h.lifeExpectancy.year)}
    </div>
  </section>
  <section class="panel">
    <div class="panel-head">
      <h2>Indonesia at a glance</h2>
      <div class="tabs">${tabButton("population", "Population")}${tabButton("growth", "Growth")}${tabButton("regions", "Regions")}</div>
    </div>
    <div id="home-chart">${homeChart(state.homeTab)}</div>
  </section>
  <section class="explore">
    <h2>Explore the data</h2>
    <div class="explore-grid">
      <a class="explore-card" href="#/economy"><span class="explore-title">Economy</span><span class="explore-teaser">Growth, inflation, jobs and prices — GDP reached Rp 23,821.1 trillion in 2025.</span><span class="explore-link">Open the economy →</span></a>
      <a class="explore-card" href="#/people"><span class="explore-title">People</span><span class="explore-teaser">Who Indonesians are: a young country, median age 30.4, 69.03% of working age.</span><span class="explore-link">Meet the people →</span></a>
      <a class="explore-card" href="#/regions"><span class="explore-title">Regions</span><span class="explore-teaser">All 38 provinces ranked and searchable, from West Java's 50.8 million to South Papua's 0.5 million.</span><span class="explore-link">Browse the provinces →</span></a>
      <a class="explore-card" href="#/health"><span class="explore-title">Health &amp; Education</span><span class="explore-teaser">Life expectancy 74.47 years, stunting down to 19.8%, and a wide development gap to close.</span><span class="explore-link">See health &amp; education →</span></a>
    </div>
  </section>
  <section class="facts-strip">
    <div><strong>38</strong><span>provinces</span></div>
    <div><strong>${LOCAL_GOVERNMENTS}</strong><span>regencies &amp; cities</span></div>
    <div><strong>69.03%</strong><span>of working age (15-64)</span></div>
    <div><strong>59.4%</strong><span>live in cities</span></div>
    <div><strong>+1.08%</strong><span>population growth / year</span></div>
  </section>`;
}

function mountOverview(root, state) {
  root.querySelectorAll("[data-home-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.homeTab = btn.dataset.homeTab;
      root.querySelectorAll("[data-home-tab]").forEach((b) => b.classList.toggle("active", b === btn));
      root.querySelector("#home-chart").innerHTML = homeChart(state.homeTab);
    });
  });
}

// --- Economy -------------------------------------------------------------------

function economyChart(state) {
  if (state.econMetric === "inflation") {
    const bars = INFLATION.map((d) => ({ label: String(d.year), value: d.value }));
    return barChart(bars, {
      color: "#0E7C7B",
      formatValue: (v) => percent(v, 1),
      highlight: String(state.econYear),
      ariaLabel: "Average annual inflation by year",
    });
  }
  const bars = GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.value }));
  return barChart(bars, {
    formatValue: (v) => signedPercent(v, 1),
    highlight: String(state.econYear),
    ariaLabel: "Real GDP growth by year",
  });
}

function economyReadout(state) {
  if (state.econMetric === "inflation") {
    const row = INFLATION.find((d) => d.year === state.econYear) ?? INFLATION[INFLATION.length - 1];
    return `<strong>${row.year}:</strong> consumer prices rose <strong>${percent(row.value)}</strong> on average (BPS).` +
      (row.year === 2022 ? " The post-pandemic price surge peaked here; inflation has cooled every year since." : "");
  }
  const row = GDP_GROWTH.find((d) => d.year === state.econYear) ?? GDP_GROWTH[GDP_GROWTH.length - 1];
  const verb = row.value < 0 ? "contracted" : "grew";
  const extra = row.year === 2020 ? " The pandemic year — Indonesia's first contraction since 1998."
    : row.year === 2022 ? " The fastest growth in the series, as the economy reopened."
    : "";
  return `<strong>${row.year}:</strong> real GDP ${verb} <strong>${signedPercent(row.value)}</strong> year on year (BPS).${extra}`;
}

function economyYears(state) {
  return (state.econMetric === "inflation" ? INFLATION : GDP_GROWTH).map((d) => d.year);
}

function renderEconomy(state) {
  const h = HEADLINE;
  const metricButton = (id, label) =>
    `<button type="button" class="tab${state.econMetric === id ? " active" : ""}" data-econ-metric="${id}">${label}</button>`;
  const yearButtons = economyYears(state).map((year) =>
    `<button type="button" class="year-btn${state.econYear === year ? " active" : ""}" data-econ-year="${year}">${year}</button>`
  ).join("");
  const rows = ECONOMY_INDICATORS.map((r) =>
    `<tr><td>${r.label}</td><td class="num">${r.value}</td><td>${r.source}</td><td class="num">${r.year}</td></tr>`
  ).join("");
  return `
  ${pageHead("Economy", "A US$1.45 trillion economy, still growing at 5%", "Indonesia's economy expanded through the pandemic shock and has grown around 5% a year since. Prices have cooled, unemployment sits below 5%, and poverty is under 9% — the headline numbers behind the world's largest archipelago economy.")}
  <div class="stat-grid">
    ${statCard("Rp 23,821.1T", "GDP, nominal (~US$1.45T)", h.gdpNominal.source, h.gdpNominal.year)}
    ${statCard("US$ 5,060", "GDP per capita", h.gdpPerCapita.source, h.gdpPerCapita.year)}
    ${statCard("4.85%", "Unemployment, Aug", h.unemploymentAug2025.source, h.unemploymentAug2025.year)}
    ${statCard("8.47%", "Poverty rate, Mar", h.povertyMar2025.source, h.povertyMar2025.year)}
  </div>
  <section class="panel">
    <div class="panel-head">
      <h2>Growth and prices</h2>
      <div class="tabs">${metricButton("growth", "GDP growth")}${metricButton("inflation", "Inflation")}</div>
    </div>
    <div id="econ-chart">${economyChart(state)}</div>
    <div class="year-row" id="econ-years">${yearButtons}</div>
    <p class="readout" id="econ-readout">${economyReadout(state)}</p>
  </section>
  <section class="panel">
    <h2>Key indicators</h2>
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Indicator</th><th class="num">Value</th><th>Source</th><th class="num">Year</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    ${sourceNote("GDP per capita at purchasing power parity (PPP) is US$ 17,660 (World Bank, 2025) — about 3.5 times the market-exchange-rate figure, because everyday services are cheaper in Indonesia.")}
  </section>`;
}

function mountEconomy(root, state) {
  const refresh = () => {
    root.querySelector("#econ-chart").innerHTML = economyChart(state);
    root.querySelector("#econ-readout").innerHTML = economyReadout(state);
    root.querySelectorAll("[data-econ-year]").forEach((b) =>
      b.classList.toggle("active", Number(b.dataset.econYear) === state.econYear));
  };
  root.querySelectorAll("[data-econ-metric]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.econMetric = btn.dataset.econMetric;
      const years = economyYears(state);
      if (!years.includes(state.econYear)) state.econYear = years[years.length - 1];
      root.querySelectorAll("[data-econ-metric]").forEach((b) => b.classList.toggle("active", b === btn));
      root.querySelector("#econ-years").innerHTML = years.map((year) =>
        `<button type="button" class="year-btn${state.econYear === year ? " active" : ""}" data-econ-year="${year}">${year}</button>`
      ).join("");
      wireYears();
      refresh();
    });
  });
  const wireYears = () => {
    root.querySelectorAll("[data-econ-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.econYear = Number(btn.dataset.econYear);
        refresh();
      });
    });
  };
  wireYears();
}

// --- People ----------------------------------------------------------------------

function renderPeople() {
  const h = HEADLINE;
  return `
  ${pageHead("People", "284 million people, most of them young", "Indonesia is the world's fourth most populous country. Its people are young — median age 30.4 — and increasingly urban, with nearly seven in ten of working age. The pyramid below is the country's demographic dividend in one picture.")}
  <div class="stat-grid">
    ${statCard("284.44M", "Population", h.population2025.source, h.population2025.year)}
    ${statCard("69.03%", "Of working age (15-64)", h.workingAgeShare.source, h.workingAgeShare.year)}
    ${statCard("30.4 yrs", "Median age", h.medianAge.source, h.medianAge.year)}
    ${statCard("59.4%", "Live in urban areas", h.urbanShare.source, h.urbanShare.year)}
  </div>
  <section class="panel">
    <h2>The population pyramid</h2>
    ${pyramidChart(AGE_GROUPS, { ariaLabel: "Population pyramid by five-year age group" })}
    ${sourceNote("Five-year cohorts as a share of the total population, modelled on the BPS SUPAS 2025 age structure. The wide middle — ages 15 to 64 — is 69.03% of all Indonesians.")}
  </section>
  <div class="two-col">
    <section class="panel">
      <h2>Still growing, more slowly</h2>
      ${lineChart(POPULATION_SERIES, { color: "#0E7C7B", formatValue: (v) => v.toFixed(1), ariaLabel: "Population trend" })}
      ${sourceNote("Population in millions (BPS). Growth runs at about 1.08% a year, and fertility has fallen to ~2.10 children per woman — near replacement level.")}
    </section>
    <section class="panel">
      <h2>Where people live</h2>
      ${regionDonut()}
      ${sourceNote("Java, with 55.6% of the population on about 7% of the land, is one of the most densely settled large islands on Earth. BPS mid-2025 estimates.")}
    </section>
  </div>`;
}

// --- Regions -----------------------------------------------------------------------

function provinceRows(state) {
  const query = state.regionQuery.trim().toLowerCase();
  const filtered = PROVINCES.filter((p) =>
    (state.regionFilter === "All" || p.region === state.regionFilter) &&
    (query === "" || p.name.toLowerCase().includes(query) || p.capital.toLowerCase().includes(query))
  );
  const { key, dir } = state.regionSort;
  const value = (p) => key === "density" ? p.population / p.area : key === "share" ? p.population : p[key];
  const sorted = [...filtered].sort((a, b) => {
    const va = value(a), vb = value(b);
    const cmp = typeof va === "string" ? va.localeCompare(vb) : va - vb;
    return cmp * dir;
  });
  return { rows: sorted, count: filtered.length };
}

function provinceTableBody(state) {
  const { rows } = provinceRows(state);
  if (rows.length === 0) {
    return `<tr><td colspan="8" class="empty-row">No province matches that search. Try a different name or capital.</td></tr>`;
  }
  return rows.map((p) => `<tr>
    <td class="prov-name">${escapeHtml(p.name)}</td>
    <td>${escapeHtml(p.capital)}</td>
    <td class="num">${groupThousands(p.population)}</td>
    <td class="num">${sharePercent(p.population, NATIONAL_TOTAL)}</td>
    <td class="num">${groupThousands(p.area)}</td>
    <td class="num">${groupThousands(p.population / p.area)}</td>
    <td class="num">${p.cities}</td>
    <td class="num">${p.regencies}</td>
  </tr>`).join("");
}

function renderRegions(state) {
  const sortHead = (key, label, numeric) => {
    const active = state.regionSort.key === key;
    const arrow = active ? (state.regionSort.dir === 1 ? " ↑" : " ↓") : "";
    return `<th class="${numeric ? "num " : ""}sortable${active ? " sorted" : ""}" data-sort="${key}" title="Sort by ${label}">${label}${arrow}</th>`;
  };
  const regionOptions = ["All", ...REGIONS].map((r) =>
    `<option value="${r}"${state.regionFilter === r ? " selected" : ""}>${r === "All" ? "All regions" : r}</option>`
  ).join("");
  const { count } = provinceRows(state);
  return `
  ${pageHead("Regions", "38 provinces, from 50.8 million to 0.5 million", "Indonesia's provinces span five orders of magnitude: West Java alone holds more people than most countries, while the newest Papuan provinces count barely half a million each. Search, filter by island group, or sort any column.")}
  <section class="panel">
    <div class="controls">
      <label class="control">Search
        <input type="search" id="region-search" placeholder="Province or capital…" value="${escapeHtml(state.regionQuery)}">
      </label>
      <label class="control">Island group
        <select id="region-filter">${regionOptions}</select>
      </label>
      <span class="result-count" id="region-count">Showing ${count} of 38 provinces</span>
    </div>
    <div class="table-wrap"><table class="data-table" id="province-table">
      <thead><tr>
        ${sortHead("name", "Province", false)}
        ${sortHead("capital", "Capital", false)}
        ${sortHead("population", "Population", true)}
        ${sortHead("share", "Share", true)}
        ${sortHead("area", "Area (km²)", true)}
        ${sortHead("density", "Density (/km²)", true)}
        ${sortHead("cities", "Cities", true)}
        ${sortHead("regencies", "Regencies", true)}
      </tr></thead>
      <tbody id="province-body">${provinceTableBody(state)}</tbody>
      <tfoot><tr>
        <td class="prov-name">Indonesia</td><td>Jakarta</td>
        <td class="num">${groupThousands(NATIONAL_TOTAL)}</td>
        <td class="num">100.0%</td>
        <td class="num">${groupThousands(PROVINCES.reduce((s, p) => s + p.area, 0))}</td>
        <td class="num">${groupThousands(NATIONAL_TOTAL / PROVINCES.reduce((s, p) => s + p.area, 0))}</td>
        <td class="num">${PROVINCES.reduce((s, p) => s + p.cities, 0)}</td>
        <td class="num">${PROVINCES.reduce((s, p) => s + p.regencies, 0)}</td>
      </tr></tfoot>
    </table></div>
    ${sourceNote("Populations are BPS mid-2025 estimates. Dukcapil's civil registry (DKB Semester II 2025) counts higher — West Java at 52.2 million — because a registry counts everyone registered, while BPS projects forward from the census. Both are official; they answer slightly different questions.")}
  </section>`;
}

function mountRegions(root, state) {
  const body = root.querySelector("#province-body");
  const count = root.querySelector("#region-count");
  const refresh = () => {
    body.innerHTML = provinceTableBody(state);
    count.textContent = `Showing ${provinceRows(state).count} of 38 provinces`;
  };
  root.querySelector("#region-search").addEventListener("input", (e) => {
    state.regionQuery = e.target.value;
    refresh();
  });
  root.querySelector("#region-filter").addEventListener("change", (e) => {
    state.regionFilter = e.target.value;
    refresh();
  });
  root.querySelectorAll("[data-sort]").forEach((th) => {
    th.addEventListener("click", () => {
      const key = th.dataset.sort;
      if (state.regionSort.key === key) state.regionSort.dir *= -1;
      else state.regionSort = { key, dir: key === "name" || key === "capital" ? 1 : -1 };
      root.querySelectorAll("[data-sort]").forEach((h) => {
        const active = h.dataset.sort === state.regionSort.key;
        h.classList.toggle("sorted", active);
        h.textContent = h.textContent.replace(/ [↑↓]$/, "") + (active ? (state.regionSort.dir === 1 ? " ↑" : " ↓") : "");
      });
      refresh();
    });
  });
}

// --- Health & Education --------------------------------------------------------------

function renderHealth() {
  const h = HEADLINE;
  const stuntingBars = STUNTING.map((d) => ({ label: String(d.year), value: d.value }));
  return `
  ${pageHead("Health & Education", "Living longer, growing taller, closing the gap", "Indonesians now live to 74.47 years on average, and child stunting — long the country's quiet emergency — fell below 20% for the first time in 2024. The harder story is geography: development in Jakarta and Highland Papua are worlds apart.")}
  <div class="stat-grid">
    ${statCard("74.47 yrs", "Life expectancy", h.lifeExpectancy.source, h.lifeExpectancy.year)}
    ${statCard("19.8%", "Child stunting (under 5)", "Kemenkes SSGI", 2024)}
    ${statCard("8.47%", "Poverty rate, Mar", h.povertyMar2025.source, h.povertyMar2025.year)}
    ${statCard("54.43-84.15", "HDI range across provinces", "BPS", 2024)}
  </div>
  <div class="two-col">
    <section class="panel">
      <h2>Stunting is falling</h2>
      ${barChart(stuntingBars, {
        width: 540,
        height: 260,
        color: "#0E7C7B",
        formatValue: (v) => percent(v, 1),
        target: h.stuntingTarget.value,
        targetLabel: "National target 14%",
        ariaLabel: "Stunting prevalence 2023 and 2024 against the 14 percent target",
      })}
      ${sourceNote("Share of children under five who are stunted (too short for their age). Source: Kemenkes SSGI 2023-2024. The 14% line is the national target.")}
    </section>
    <section class="panel">
      <h2>One country, two development levels</h2>
      ${hbarChart([
        { label: "Jakarta (highest)", value: h.hdiHighest.value, display: "84.15", color: "#0E7C7B" },
        { label: "Highland Papua (lowest)", value: h.hdiLowest.value, display: "54.43", color: "#C8102E" },
      ], { max: 100, labelW: 170, ariaLabel: "Human Development Index, highest and lowest provinces" })}
      ${sourceNote("Human Development Index (IPM), BPS 2024. The index combines health, education, and living standards into one 0-100 score.")}
    </section>
  </div>
  <section class="panel prose">
    <h2>What the numbers say</h2>
    <h3>Living longer</h3>
    <p>Life expectancy reached <strong>74.47 years in 2025</strong> (BPS) — the average Indonesian newborn can expect to live well into their seventies. Longer lives are a success story with a bill attached: with 6.6% of the population already over 64 and fertility near replacement level, Indonesia's old-age dependency will climb through the 2030s.</p>
    <h3>Child nutrition</h3>
    <p>Stunting fell from <strong>21.5% in 2023 to 19.8% in 2024</strong> (Kemenkes SSGI), the first reading below one in five. The national target is 14%. Because stunting in the first thousand days of life is largely irreversible, each point of decline is worth more than the last — and the remaining cases concentrate in the east of the archipelago.</p>
    <h3>The development gap</h3>
    <p>The Human Development Index ranges from <strong>84.15 in Jakarta to 54.43 in Highland Papua</strong> (BPS, 2024) — a thirty-point spread inside one country. The index blends life expectancy, schooling, and income, so the gap is not one problem but three: clinics, classrooms, and cash all thin out with distance from Java. Closing it is the stated purpose of the new eastern provinces and the Nusantara capital project.</p>
  </section>`;
}

// --- View registry ---------------------------------------------------------------------

export const VIEWS = {
  overview: { title: "Overview", render: renderOverview, mount: mountOverview },
  economy: { title: "Economy", render: renderEconomy, mount: mountEconomy },
  people: { title: "People", render: renderPeople, mount: () => {} },
  regions: { title: "Regions", render: renderRegions, mount: mountRegions },
  health: { title: "Health & Education", render: renderHealth, mount: () => {} },
};

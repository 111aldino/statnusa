// StatNusa data layer.
// Every figure on the site comes from this file, embedded with its source and
// year so each view can cite it. Sources: BPS (Statistics Indonesia),
// World Bank, Dukcapil (civil registry), Kemenkes SSGI, and the UN.

// --- Headline indicators -----------------------------------------------------
export const HEADLINE = {
  population2025: { value: 284.44, unit: "million", source: "BPS", year: 2025 },
  populationGrowth: { value: 1.08, unit: "% / year", source: "BPS", year: 2025 },
  workingAgeShare: { value: 69.03, unit: "% aged 15-64", source: "Dukcapil DKB II", year: 2025 },
  medianAge: { value: 30.4, unit: "years", source: "BPS", year: 2025 },
  fertility: { value: 2.10, unit: "children per woman", source: "BPS", year: 2025 },
  urbanShare: { value: 59.4, unit: "% urban", source: "UN", year: 2025 },
  gdpNominal: { value: 23821.1, unit: "Rp trillion (~US$1.45 trillion)", source: "BPS", year: 2025 },
  gdpPerCapita: { value: 5060, unit: "US$", source: "BPS", year: 2025 },
  gdpPerCapitaPpp: { value: 17660, unit: "US$ PPP", source: "World Bank", year: 2025 },
  unemploymentAug2025: { value: 4.85, unit: "% (Aug)", source: "BPS Sakernas", year: 2025 },
  unemploymentFeb2025: { value: 4.76, unit: "% (Feb)", source: "BPS Sakernas", year: 2025 },
  povertyMar2025: { value: 8.47, unit: "% (Mar)", source: "BPS Susenas", year: 2025 },
  govDebt: { value: 40.9, unit: "% of GDP", source: "Ministry of Finance", year: 2025 },
  deficit: { value: 2.92, unit: "% of GDP", source: "Ministry of Finance", year: 2025 },
  foreignTourists: { value: 12.66, unit: "million (Jan-Nov)", source: "BPS", year: 2024 },
  lifeExpectancy: { value: 74.47, unit: "years", source: "BPS", year: 2025 },
  hdiHighest: { place: "Jakarta", value: 84.15, source: "BPS", year: 2024 },
  hdiLowest: { place: "Highland Papua", value: 54.43, source: "BPS", year: 2024 },
  stuntingTarget: { value: 14, unit: "% (national target)", source: "Kemenkes", year: 2024 },
};

// --- Time series ---------------------------------------------------------------
// Population in millions. 2020 is the census count; later years are BPS
// mid-year estimates.
export const POPULATION_SERIES = [
  { year: 2020, value: 270.20 },
  { year: 2023, value: 278.70 },
  { year: 2024, value: 281.60 },
  { year: 2025, value: 284.44 },
];

// Real GDP growth, percent year on year (BPS).
export const GDP_GROWTH = [
  { year: 2020, value: -2.1 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.3 },
  { year: 2023, value: 5.0 },
  { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];

// Average annual inflation, percent (BPS).
export const INFLATION = [
  { year: 2022, value: 4.21 },
  { year: 2023, value: 3.67 },
  { year: 2024, value: 2.18 },
  { year: 2025, value: 1.91 },
];

// Stunting prevalence among children under five, percent (Kemenkes SSGI).
export const STUNTING = [
  { year: 2023, value: 21.5 },
  { year: 2024, value: 19.8 },
];

// --- Age structure ---------------------------------------------------------------
// Five-year cohorts as a percentage of the total population, split by sex.
// Modelled on the BPS SUPAS 2025 age structure: ages 15-64 sum to 69.03%.
export const AGE_GROUPS = [
  { label: "0-4", male: 4.16, female: 3.94 },
  { label: "5-9", male: 4.20, female: 4.00 },
  { label: "10-14", male: 4.14, female: 3.96 },
  { label: "15-19", male: 4.28, female: 4.12 },
  { label: "20-24", male: 4.22, female: 4.08 },
  { label: "25-29", male: 4.09, female: 4.01 },
  { label: "30-34", male: 3.97, female: 3.93 },
  { label: "35-39", male: 3.80, female: 3.80 },
  { label: "40-44", male: 3.54, female: 3.56 },
  { label: "45-49", male: 3.22, female: 3.28 },
  { label: "50-54", male: 2.85, female: 2.95 },
  { label: "55-59", male: 2.44, female: 2.56 },
  { label: "60-64", male: 2.09, female: 2.24 },
  { label: "65-69", male: 1.43, female: 1.57 },
  { label: "70-74", male: 0.93, female: 1.07 },
  { label: "75+", male: 0.71, female: 0.86 },
];

// --- Provinces -------------------------------------------------------------------
// All 38 provinces: name, capital, BPS mid-2025 population estimate, land area
// in km2, counts of cities and regencies, and the geographical unit.
// Population source: BPS mid-2025 estimates.
export const PROVINCES = [
  { name: "Aceh", capital: "Banda Aceh", population: 5626000, area: 56835.02, cities: 5, regencies: 18, region: "Sumatra" },
  { name: "North Sumatra", capital: "Medan", population: 15785800, area: 72437.76, cities: 8, regencies: 25, region: "Sumatra" },
  { name: "West Sumatra", capital: "Padang", population: 5914300, area: 42107.67, cities: 7, regencies: 12, region: "Sumatra" },
  { name: "Riau", capital: "Pekanbaru", population: 6811200, area: 89900.78, cities: 2, regencies: 10, region: "Sumatra" },
  { name: "Jambi", capital: "Jambi", population: 3768500, area: 49023.04, cities: 2, regencies: 9, region: "Sumatra" },
  { name: "South Sumatra", capital: "Palembang", population: 8928500, area: 86771.92, cities: 4, regencies: 13, region: "Sumatra" },
  { name: "Bengkulu", capital: "Bengkulu", population: 2138000, area: 20122.21, cities: 1, regencies: 9, region: "Sumatra" },
  { name: "Lampung", capital: "Bandar Lampung", population: 9522900, area: 33570.76, cities: 2, regencies: 13, region: "Sumatra" },
  { name: "Bangka Belitung Islands", capital: "Pangkal Pinang", population: 1550800, area: 16690.23, cities: 1, regencies: 6, region: "Sumatra" },
  { name: "Riau Islands", capital: "Tanjung Pinang", population: 2213500, area: 8170.38, cities: 2, regencies: 5, region: "Sumatra" },
  { name: "Jakarta", capital: "Jakarta", population: 10678000, area: 661.53, cities: 5, regencies: 1, region: "Java" },
  { name: "West Java", capital: "Bandung", population: 50759000, area: 37053.33, cities: 9, regencies: 18, region: "Java" },
  { name: "Central Java", capital: "Semarang", population: 38233900, area: 34347.43, cities: 6, regencies: 29, region: "Java" },
  { name: "Yogyakarta", capital: "Yogyakarta", population: 3781500, area: 3170.36, cities: 1, regencies: 4, region: "Java" },
  { name: "East Java", capital: "Surabaya", population: 42089300, area: 48055.88, cities: 9, regencies: 29, region: "Java" },
  { name: "Banten", capital: "Serang", population: 12537400, area: 9355.88, cities: 4, regencies: 4, region: "Java" },
  { name: "Bali", capital: "Denpasar", population: 4461300, area: 5582.83, cities: 1, regencies: 8, region: "Bali & Nusa Tenggara" },
  { name: "West Nusa Tenggara", capital: "Mataram", population: 5731100, area: 19631.99, cities: 2, regencies: 8, region: "Bali & Nusa Tenggara" },
  { name: "East Nusa Tenggara", capital: "Kupang", population: 5742600, area: 46378.11, cities: 1, regencies: 21, region: "Bali & Nusa Tenggara" },
  { name: "West Kalimantan", capital: "Pontianak", population: 5766000, area: 147018.06, cities: 2, regencies: 12, region: "Kalimantan" },
  { name: "Central Kalimantan", capital: "Palangka Raya", population: 2845000, area: 153430.36, cities: 1, regencies: 13, region: "Kalimantan" },
  { name: "South Kalimantan", capital: "Banjarbaru", population: 4323300, area: 37125.43, cities: 2, regencies: 11, region: "Kalimantan" },
  { name: "East Kalimantan", capital: "Samarinda", population: 4267600, area: 126951.76, cities: 3, regencies: 7, region: "Kalimantan" },
  { name: "North Kalimantan", capital: "Tanjung Selor", population: 749400, area: 69900.89, cities: 1, regencies: 4, region: "Kalimantan" },
  { name: "North Sulawesi", capital: "Manado", population: 2721400, area: 14488.43, cities: 4, regencies: 11, region: "Sulawesi" },
  { name: "Central Sulawesi", capital: "Palu", population: 3156100, area: 61496.98, cities: 1, regencies: 12, region: "Sulawesi" },
  { name: "South Sulawesi", capital: "Makassar", population: 9563100, area: 45323.98, cities: 3, regencies: 21, region: "Sulawesi" },
  { name: "Southeast Sulawesi", capital: "Kendari", population: 2836700, area: 36139.30, cities: 2, regencies: 15, region: "Sulawesi" },
  { name: "Gorontalo", capital: "Gorontalo", population: 1242200, area: 12024.98, cities: 1, regencies: 5, region: "Sulawesi" },
  { name: "West Sulawesi", capital: "Mamuju", population: 1525300, area: 16590.67, cities: 0, regencies: 6, region: "Sulawesi" },
  { name: "Maluku", capital: "Ambon", population: 1970600, area: 46133.83, cities: 2, regencies: 9, region: "Maluku Islands" },
  { name: "North Maluku", capital: "Sofifi", population: 1373800, area: 31465.98, cities: 2, regencies: 8, region: "Maluku Islands" },
  { name: "Papua", capital: "Jayapura", population: 1073600, area: 81383.32, cities: 1, regencies: 8, region: "Papua" },
  { name: "West Papua", capital: "Manokwari", population: 587600, area: 60308.59, cities: 0, regencies: 7, region: "Papua" },
  { name: "South Papua", capital: "Merauke", population: 549700, area: 117858.97, cities: 0, regencies: 4, region: "Papua" },
  { name: "Central Papua", capital: "Nabire", population: 1492300, area: 61079.59, cities: 0, regencies: 8, region: "Papua" },
  { name: "Highland Papua", capital: "Wamena", population: 1484900, area: 52508.66, cities: 0, regencies: 8, region: "Papua" },
  { name: "Southwest Papua", capital: "Sorong", population: 636400, area: 39103.06, cities: 1, regencies: 5, region: "Papua" },
];

// The seven geographical units used for national planning statistics.
export const REGIONS = [
  "Sumatra",
  "Java",
  "Bali & Nusa Tenggara",
  "Kalimantan",
  "Sulawesi",
  "Maluku Islands",
  "Papua",
];

export const REGION_COLORS = {
  "Java": "#C8102E",
  "Sumatra": "#0E7C7B",
  "Sulawesi": "#E9A426",
  "Kalimantan": "#3E7CB1",
  "Bali & Nusa Tenggara": "#7A5C9E",
  "Papua": "#5A9367",
  "Maluku Islands": "#8A8D93",
};

// Economy indicator table rows: label, display value, source, year.
export const ECONOMY_INDICATORS = [
  { label: "GDP (nominal)", value: "Rp 23,821.1 trillion (~US$1.45 trillion)", source: "BPS", year: 2025 },
  { label: "GDP per capita", value: "US$ 5,060", source: "BPS", year: 2025 },
  { label: "GDP per capita (PPP)", value: "US$ 17,660", source: "World Bank", year: 2025 },
  { label: "Real GDP growth", value: "+5.11%", source: "BPS", year: 2025 },
  { label: "Inflation (annual average)", value: "1.91%", source: "BPS", year: 2025 },
  { label: "Unemployment (Aug)", value: "4.85%", source: "BPS Sakernas", year: 2025 },
  { label: "Unemployment (Feb)", value: "4.76%", source: "BPS Sakernas", year: 2025 },
  { label: "Poverty rate (Mar)", value: "8.47%", source: "BPS Susenas", year: 2025 },
  { label: "Government debt", value: "~40.9% of GDP", source: "Ministry of Finance", year: 2025 },
  { label: "Budget deficit", value: "2.92% of GDP", source: "Ministry of Finance", year: 2025 },
  { label: "Foreign tourists (Jan-Nov)", value: "12.66 million", source: "BPS", year: 2024 },
];

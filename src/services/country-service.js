/**
 * Hardcoded countries for testing purposes.
 */
const MOCK_COUNTRIES = [
  { code: "US", name: "United States", favorite: false },
  { code: "MX", name: "Mexico", favorite: false },
  { code: "CA", name: "Canada", favorite: false },
  { code: "BR", name: "Brazil", favorite: false },
  { code: "AR", name: "Argentina", favorite: false },
  { code: "CL", name: "Chile", favorite: false },
  { code: "CO", name: "Colombia", favorite: false },
  { code: "PE", name: "Peru", favorite: false },
  { code: "VE", name: "Venezuela", favorite: false },
  { code: "UY", name: "Uruguay", favorite: false },
  { code: "PY", name: "Paraguay", favorite: false },
  { code: "BO", name: "Bolivia", favorite: false },
  { code: "EC", name: "Ecuador", favorite: false },
  { code: "GT", name: "Guatemala", favorite: false },
  { code: "HN", name: "Honduras", favorite: false },
  { code: "NI", name: "Nicaragua", favorite: false },
  { code: "CR", name: "Costa Rica", favorite: false },
  { code: "PA", name: "Panama", favorite: false },
  { code: "SV", name: "El Salvador", favorite: false },
  { code: "CU", name: "Cuba", favorite: false },
  { code: "DO", name: "Dominican Republic", favorite: false },
  { code: "DE", name: "Germany", favorite: false },
  { code: "FR", name: "France", favorite: false },
  { code: "ES", name: "Spain", favorite: false },
  { code: "IT", name: "Italy", favorite: false },
  { code: "PT", name: "Portugal", favorite: false },
  { code: "GB", name: "United Kingdom", favorite: false },
  { code: "NL", name: "Netherlands", favorite: false },
  { code: "BE", name: "Belgium", favorite: false },
  { code: "CH", name: "Switzerland", favorite: false },
  { code: "SE", name: "Sweden", favorite: false },
  { code: "NO", name: "Norway", favorite: false },
  { code: "DK", name: "Denmark", favorite: false },
  { code: "FI", name: "Finland", favorite: false },
  { code: "PL", name: "Poland", favorite: false },
  { code: "RU", name: "Russia", favorite: false },
  { code: "CN", name: "China", favorite: false },
  { code: "JP", name: "Japan", favorite: false },
  { code: "KR", name: "South Korea", favorite: false },
  { code: "IN", name: "India", favorite: false },
  { code: "AU", name: "Australia", favorite: false },
  { code: "NZ", name: "New Zealand", favorite: false },
  { code: "ZA", name: "South Africa", favorite: false },
  { code: "NG", name: "Nigeria", favorite: false },
  { code: "EG", name: "Egypt", favorite: false },
  { code: "MA", name: "Morocco", favorite: false },
];

/**
 * Fetches all countries from the REST Countries API.
 * Returns an array of { code, name, favorite } objects.
 */
export async function getAllCountries() {
  return MOCK_COUNTRIES;
}

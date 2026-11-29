export const COUNTRIES = [
  { code: "EG", name: "Egypt", emoji: "🇪🇬" },
  { code: "SA", name: "Saudi Arabia", emoji: "🇸🇦" },
  { code: "AE", name: "United Arab Emirates", emoji: "🇦🇪" },
  { code: "QA", name: "Qatar", emoji: "🇶🇦" },
  { code: "KW", name: "Kuwait", emoji: "🇰🇼" },
  { code: "JO", name: "Jordan", emoji: "🇯🇴" },
  { code: "LB", name: "Lebanon", emoji: "🇱🇧" },
  { code: "MA", name: "Morocco", emoji: "🇲🇦" },
  { code: "TN", name: "Tunisia", emoji: "🇹🇳" },
  { code: "DZ", name: "Algeria", emoji: "🇩🇿" },
  { code: "US", name: "United States", emoji: "🇺🇸" },
  { code: "CA", name: "Canada", emoji: "🇨🇦" },
  { code: "GB", name: "United Kingdom", emoji: "🇬🇧" },
  { code: "IE", name: "Ireland", emoji: "🇮🇪" },
  { code: "FR", name: "France", emoji: "🇫🇷" },
  { code: "DE", name: "Germany", emoji: "🇩🇪" },
  { code: "IT", name: "Italy", emoji: "🇮🇹" },
  { code: "ES", name: "Spain", emoji: "🇪🇸" },
  { code: "PT", name: "Portugal", emoji: "🇵🇹" },
  { code: "NL", name: "Netherlands", emoji: "🇳🇱" },
  { code: "BE", name: "Belgium", emoji: "🇧🇪" },
  { code: "CH", name: "Switzerland", emoji: "🇨🇭" },
  { code: "AT", name: "Austria", emoji: "🇦🇹" },
  { code: "SE", name: "Sweden", emoji: "🇸🇪" },
  { code: "NO", name: "Norway", emoji: "🇳🇴" },
  { code: "DK", name: "Denmark", emoji: "🇩🇰" },
  { code: "PL", name: "Poland", emoji: "🇵🇱" },
  { code: "GR", name: "Greece", emoji: "🇬🇷" },
  { code: "TR", name: "Turkey", emoji: "🇹🇷" },
  { code: "AU", name: "Australia", emoji: "🇦🇺" },
  { code: "NZ", name: "New Zealand", emoji: "🇳🇿" },
  { code: "JP", name: "Japan", emoji: "🇯🇵" },
  { code: "KR", name: "South Korea", emoji: "🇰🇷" },
  { code: "SG", name: "Singapore", emoji: "🇸🇬" },
  { code: "IN", name: "India", emoji: "🇮🇳" },
  { code: "BR", name: "Brazil", emoji: "🇧🇷" },
  { code: "MX", name: "Mexico", emoji: "🇲🇽" },
  { code: "ZA", name: "South Africa", emoji: "🇿🇦" },
] as const;

export type Country = (typeof COUNTRIES)[number];

export function getCountryByCode(code: string): Country | undefined {
  return COUNTRIES.find((country) => country.code === code);
}

export function getCountryByName(name: string | null): Country | undefined {
  return COUNTRIES.find((country) => country.name === name);
}

// The flag URL is always built on the server from a known country code,
// never taken from the client.
export function getFlagUrl(code: Country["code"]): string {
  return `https://flagcdn.com/w420/${code.toLowerCase()}.png`;
}

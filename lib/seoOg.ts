const BASE_URL = "https://www.worldcupmatchday.com";

export const DEFAULT_OG_IMAGE = {
  url: `${BASE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: "WorldCupMatchDay — 2027 Women's World Cup Brazil & 2026 World Cup Vault",
} as const;

export const WWC2027_OG_IMAGE = {
  url: `${BASE_URL}/womens-world-cup-2027/opengraph-image`,
  width: 1200,
  height: 630,
  alt: "2027 FIFA Women's World Cup Brazil — Dec 11 Draw, Qualified Teams & 8 Stadiums",
} as const;

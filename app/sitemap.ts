import type { MetadataRoute } from "next";
import { TEAMS, slugFor, GROUP_LETTERS } from "@/lib/teams";
import { assertWorldCupData } from "@/lib/dataIntegrity";
import { letterToGroupSlug } from "@/lib/groupSlug";
import { MATCHES, matchSlug } from "@/lib/matches";
import { LOCALIZED_LANGS, WWC_SECTION_PATHS } from "@/lib/wwc2027/multilingualSeo";
import { ALL_WWC_GROUP_SLUGS } from "@/lib/wwc2027/groupScoutingGuides";

const BASE = "https://www.worldcupmatchday.com";

// Truthful closeout dates per section — explicit, category-based date registry
const SITEMAP_DATES = {
  ARCHIVE_DATA_CLOSEOUT: new Date("2026-07-20T00:00:00Z"),
  SERVER_PARITY_CLOSEOUT: new Date("2026-07-21T00:00:00Z"),
  TEAM_PAGES_DEC_2026_FIX: new Date("2026-12-26T00:00:00Z"),
  WWC2027_PHASE1_LAUNCH: new Date("2026-12-04T00:00:00Z"),
  WWC2027_TICKETS_LAUNCH: new Date("2026-12-09T00:00:00Z"),
  WWC2027_FINAL_DRAW_UPDATE: new Date("2026-12-11T00:00:00Z"),
  WWC2027_WINNERS_HISTORY_LAUNCH: new Date("2026-12-28T00:00:00Z"),
  WWC2027_DEC_2026_UPDATE: new Date("2026-12-28T00:00:00Z"),
  WWC2027_GROUP_GUIDES_LAUNCH: new Date("2026-12-30T00:00:00Z"),
  DEC_30_2026_EDITORIAL_UPDATE: new Date("2026-12-30T00:00:00Z"),
  CULTURE_GUIDE_LAUNCH: new Date("2026-12-10T00:00:00Z"),
  PRIVACY_EFFECTIVE_DATE: new Date("2026-12-28T00:00:00Z"),
  TERMS_EFFECTIVE_DATE: new Date("2026-12-10T00:00:00Z"),
} as const;

function teamLastModified(_teamKey: string): Date {
  return SITEMAP_DATES.TEAM_PAGES_DEC_2026_FIX;
}

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  assertWorldCupData();

  const matchPages: MetadataRoute.Sitemap = MATCHES.map((match) => ({
    url: `${BASE}/matches/${matchSlug(match)}`,
    lastModified: SITEMAP_DATES.ARCHIVE_DATA_CLOSEOUT,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const teamPages: MetadataRoute.Sitemap = TEAMS.map((t) => ({
    url: `${BASE}/teams/${slugFor(t.key)}`,
    lastModified: teamLastModified(t.key),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const teamQualPages: MetadataRoute.Sitemap = ["england", "turkey"].map((key) => ({
    url: `${BASE}/teams/${slugFor(key)}/qualification`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const groupPages: MetadataRoute.Sitemap = GROUP_LETTERS.map((g) => ({
    url: `${BASE}/groups/${letterToGroupSlug(g)}`,
    lastModified: SITEMAP_DATES.ARCHIVE_DATA_CLOSEOUT,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const localizedWwcPages: MetadataRoute.Sitemap = LOCALIZED_LANGS.flatMap((lang) =>
    WWC_SECTION_PATHS.map((sectionPath) => ({
      url: `${BASE}/${lang}${sectionPath}`,
      lastModified: SITEMAP_DATES.WWC2027_DEC_2026_UPDATE,
      changeFrequency: "weekly" as const,
      priority:
        sectionPath === "/womens-world-cup-2027" ||
        sectionPath === "/womens-world-cup-2027/groups" ||
        sectionPath === "/womens-world-cup-2027/schedule"
          ? 0.9
          : 0.85,
    })),
  );

  const wwcGroupGuidePages: MetadataRoute.Sitemap = ALL_WWC_GROUP_SLUGS.map((slug) => ({
    url: `${BASE}/womens-world-cup-2027/groups/${slug}`,
    lastModified: SITEMAP_DATES.WWC2027_GROUP_GUIDES_LAUNCH,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [
    // Verified PR #38 / PR #39 closeout routes + WWC 2027 Official Dec 11 Final Draw & Groups/Schedule routes
    { url: BASE,                                     lastModified: SITEMAP_DATES.WWC2027_DEC_2026_UPDATE, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${BASE}/womens-world-cup-2027`,          lastModified: SITEMAP_DATES.WWC2027_DEC_2026_UPDATE, changeFrequency: "weekly",  priority: 0.95 },
    { url: `${BASE}/womens-world-cup-2027/schedule`, lastModified: SITEMAP_DATES.WWC2027_DEC_2026_UPDATE, changeFrequency: "weekly",  priority: 0.95 },
    { url: `${BASE}/womens-world-cup-2027/groups`,   lastModified: SITEMAP_DATES.WWC2027_DEC_2026_UPDATE, changeFrequency: "weekly",  priority: 0.95 },
    ...wwcGroupGuidePages,
    { url: `${BASE}/womens-world-cup-2027/bracket`,  lastModified: SITEMAP_DATES.WWC2027_DEC_2026_UPDATE, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${BASE}/womens-world-cup-2027/draw`,     lastModified: SITEMAP_DATES.WWC2027_DEC_2026_UPDATE, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${BASE}/womens-world-cup-2027/teams`,    lastModified: SITEMAP_DATES.WWC2027_DEC_2026_UPDATE, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${BASE}/womens-world-cup-2027/playoffs`, lastModified: SITEMAP_DATES.WWC2027_GROUP_GUIDES_LAUNCH, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/womens-world-cup-2027/stadiums`, lastModified: SITEMAP_DATES.WWC2027_DEC_2026_UPDATE, changeFrequency: "weekly",  priority: 0.85 },
    { url: `${BASE}/womens-world-cup-2027/tickets`,         lastModified: SITEMAP_DATES.WWC2027_DEC_2026_UPDATE, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${BASE}/womens-world-cup-2027/how-to-watch`,    lastModified: SITEMAP_DATES.WWC2027_DEC_2026_UPDATE, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${BASE}/womens-world-cup-2027/winners-history`, lastModified: SITEMAP_DATES.WWC2027_WINNERS_HISTORY_LAUNCH, changeFrequency: "monthly", priority: 0.85 },
    ...localizedWwcPages,
    { url: `${BASE}/world-cup-2026`,                  lastModified: SITEMAP_DATES.SERVER_PARITY_CLOSEOUT, changeFrequency: "weekly",  priority: 0.95 },
    { url: `${BASE}/schedule`,                       lastModified: SITEMAP_DATES.SERVER_PARITY_CLOSEOUT, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/stats/matches`,                  lastModified: SITEMAP_DATES.SERVER_PARITY_CLOSEOUT, changeFrequency: "monthly", priority: 0.65 },
    { url: `${BASE}/world-cup-2026-data-sources`,               lastModified: SITEMAP_DATES.SERVER_PARITY_CLOSEOUT, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/faq`,                            lastModified: SITEMAP_DATES.SERVER_PARITY_CLOSEOUT, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/contact`,                        lastModified: SITEMAP_DATES.SERVER_PARITY_CLOSEOUT, changeFrequency: "monthly", priority: 0.4 },
    { url: `${BASE}/editorial-policy`,               lastModified: SITEMAP_DATES.DEC_30_2026_EDITORIAL_UPDATE, changeFrequency: "monthly", priority: 0.4 },

    // Verified final archive data routes (July 20)
    { url: `${BASE}/groups`,                         lastModified: SITEMAP_DATES.ARCHIVE_DATA_CLOSEOUT, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/stats`,                          lastModified: SITEMAP_DATES.ARCHIVE_DATA_CLOSEOUT, changeFrequency: "weekly",  priority: 0.85 },
    { url: `${BASE}/stats/top-scorers`,              lastModified: SITEMAP_DATES.ARCHIVE_DATA_CLOSEOUT, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/stats/players`,                  lastModified: SITEMAP_DATES.ARCHIVE_DATA_CLOSEOUT, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/stats/teams`,                    lastModified: SITEMAP_DATES.ARCHIVE_DATA_CLOSEOUT, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/stats/compare`,                  lastModified: SITEMAP_DATES.ARCHIVE_DATA_CLOSEOUT, changeFrequency: "monthly", priority: 0.65 },
    { url: `${BASE}/bracket`,                        lastModified: SITEMAP_DATES.ARCHIVE_DATA_CLOSEOUT, changeFrequency: "monthly", priority: 0.85 },

    // Explicit date rendered in page content
    { url: `${BASE}/privacy`,                        lastModified: SITEMAP_DATES.PRIVACY_EFFECTIVE_DATE, changeFrequency: "monthly", priority: 0.3 },
    { url: `${BASE}/terms`,                          lastModified: SITEMAP_DATES.TERMS_EFFECTIVE_DATE,   changeFrequency: "monthly", priority: 0.3 },

    // Omitted lastModified (unverified historical date)
    { url: `${BASE}/world-cup-2026/results`,          changeFrequency: "weekly",  priority: 0.9 },
    { url: `${BASE}/today`,                          changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/teams`,                          changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/world-cup-third-place-qualification`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/qualified-eliminated-teams`,    changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/world-cup-schedule-local-time`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/matchday-hub`,                   changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/about`,                          lastModified: SITEMAP_DATES.DEC_30_2026_EDITORIAL_UPDATE, changeFrequency: "monthly", priority: 0.4 },
    { url: `${BASE}/corrections-policy`,             changeFrequency: "weekly",  priority: 0.4 },

    // Evergreen / static guides (lastModified omitted)
    { url: `${BASE}/world-cup-2026-teams-by-confederation`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/world-cup-2026-prize-money`,             changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/quiz`,                                  changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/world-cup-2026-format-explained`,           changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/world-cup-2026-group-tiebreakers`,          changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/world-cup-2026-knockout-bracket-explained`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/world-cup-iconic-names-and-culture`,        lastModified: SITEMAP_DATES.CULTURE_GUIDE_LAUNCH, changeFrequency: "monthly", priority: 0.7 },

    // Cluster pages (timezone schedule clones & date-slice archives are noindex,follow and omitted)
    ...groupPages,
    ...teamPages,
    ...teamQualPages,
    ...matchPages,
  ];
}

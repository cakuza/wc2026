import type { Lang } from "@/lib/i18n";
import { WWC2027_QUALIFIED_TEAMS, WWC2027_STADIUMS, type WwcStadium } from "@/lib/wwc2027/data";
import {
  getOfficialWwcDraw,
  type SimGroupLetter,
  type SimTeam,
} from "@/lib/wwc2027/drawSimulator";
import {
  WWC2027_GROUP_FIXTURES,
  WWC2027_KNOCKOUT_FIXTURES,
  getWwcGroupsPageCopy,
  localizeBrazilCity,
  toBrazilKickoffIso,
  type KnockoutFixtureSpec,
} from "@/lib/wwc2027/groupsScheduleData";
import { wwcCountryName } from "@/lib/wwc2027/i18n";
import { getWwcInteractiveCopy } from "@/lib/wwc2027/interactiveI18n";
import { localizedWwcHref } from "@/lib/wwc2027/multilingualSeo";

export type IcsFilterSpec =
  | { type: "all" }
  | { type: "group"; group: SimGroupLetter }
  | { type: "team"; teamKey: string }
  | { type: "stadium"; stadiumSlug: string };

interface CalendarEventInput {
  matchNumber: number;
  dateIso: string;
  kickoffBrt: string;
  summary: string;
  location: string;
  description: string;
  url: string;
}

export interface TeamGroupMatchDetail {
  matchNumber: number;
  matchday: 1 | 2 | 3;
  dateIso: string;
  kickoffBrt: string;
  isHome: boolean;
  opponent: SimTeam;
  stadium: WwcStadium;
}

export interface TeamKnockoutBranch {
  r16: KnockoutFixtureSpec;
  opposingGroup: SimGroupLetter;
  opposingPositionLabel: string;
  candidateOpponents: SimTeam[];
  qf: KnockoutFixtureSpec;
}

export interface TeamTournamentPath {
  team: SimTeam;
  group: SimGroupLetter;
  slotCode: string;
  groupMatches: [TeamGroupMatchDetail, TeamGroupMatchDetail, TeamGroupMatchDetail];
  travelDistanceKm: number;
  tempRange: { minC: number; maxC: number };
  pathIfFirst: TeamKnockoutBranch;
  pathIfSecond: TeamKnockoutBranch;
}

function escapeIcsText(input: string): string {
  return input
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

function formatUtcIcsStamp(dateObj: Date): string {
  const y = dateObj.getUTCFullYear();
  const m = String(dateObj.getUTCMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getUTCDate()).padStart(2, "0");
  const hh = String(dateObj.getUTCHours()).padStart(2, "0");
  const mm = String(dateObj.getUTCMinutes()).padStart(2, "0");
  const ss = String(dateObj.getUTCSeconds()).padStart(2, "0");
  return `${y}${m}${d}T${hh}${mm}${ss}Z`;
}

function formatLocalizedTeam(team: SimTeam, lang: Lang, playoffPrefix: string): string {
  if (team.isPlaceholder) {
    return team.name.replace("Play-Off Winner", playoffPrefix);
  }
  if (team.key === "north-korea" && lang === "en") return "North Korea";
  if (team.key === "south-korea" && lang === "en") return "South Korea";
  if (team.key === "north-korea" && lang === "tr") return "Kuzey Kore";
  if (team.key === "south-korea" && lang === "tr") return "Güney Kore";
  return wwcCountryName(team.key, lang, team.name);
}

function findStadiumByCity(city: string): WwcStadium {
  const st = WWC2027_STADIUMS.find((s) => s.city === city);
  if (!st) throw new Error(`Unknown stadium city: ${city}`);
  return st;
}

function findStadiumBySlug(slug: string): WwcStadium {
  const st = WWC2027_STADIUMS.find((s) => s.slug === stadiumAliasFix(slug));
  if (!st) throw new Error(`Unknown stadium slug: ${slug}`);
  return st;
}

function stadiumAliasFix(slug: string): string {
  return slug;
}

export function haversineDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(a)));
}

export function buildWwcIcsCalendar(options: {
  filter: IcsFilterSpec;
  lang: Lang;
}): { filename: string; icsContent: string; matchCount: number } {
  const { filter, lang } = options;
  const officialDraw = getOfficialWwcDraw();
  const groupLookup = new Map(officialDraw.groups.map((g) => [g.group, g.teams]));
  const gp = getWwcGroupsPageCopy(lang);
  const ui = getWwcInteractiveCopy(lang);
  const pageUrl = `https://www.worldcupmatchday.com${localizedWwcHref("/womens-world-cup-2027/groups", lang)}`;

  const events: CalendarEventInput[] = [];
  let calName = "2027 FIFA Women's World Cup Brazil (64 Matches)";
  let filename = "wwc-2027-brazil-all-64-matches.ics";

  const targetStadium = filter.type === "stadium" ? findStadiumBySlug(filter.stadiumSlug) : null;

  if (filter.type === "group") {
    calName = `WWC 2027 · ${ui.simGroupLabel(filter.group)}`;
    filename = `wwc-2027-group-${filter.group.toLowerCase()}.ics`;
  } else if (filter.type === "team") {
    const team = officialDraw.groups
      .flatMap((g) => g.teams)
      .find((t) => t.key === filter.teamKey);
    const label = team ? formatLocalizedTeam(team, lang, ui.simPlayoffWinnerPrefix) : filter.teamKey;
    calName = `WWC 2027 · ${label}`;
    filename = `wwc-2027-${filter.teamKey}.ics`;
  } else if (targetStadium) {
    calName = `WWC 2027 · ${targetStadium.name}`;
    filename = `wwc-2027-${targetStadium.slug}.ics`;
  }

  for (const gf of WWC2027_GROUP_FIXTURES) {
    const teams = groupLookup.get(gf.group);
    if (!teams || !gf.lockedVenueCity || !gf.lockedStadium) continue;
    const home = teams[gf.homeSlot];
    const away = teams[gf.awaySlot];

    if (filter.type === "group" && gf.group !== filter.group) continue;
    if (filter.type === "team" && home.key !== filter.teamKey && away.key !== filter.teamKey) {
      continue;
    }
    if (targetStadium && gf.lockedVenueCity !== targetStadium.city) continue;

    const homeLabel = formatLocalizedTeam(home, lang, ui.simPlayoffWinnerPrefix);
    const awayLabel = formatLocalizedTeam(away, lang, ui.simPlayoffWinnerPrefix);
    const stageText = `${ui.simGroupLabel(gf.group)} · ${gp.matchdayLabel(gf.matchday)}`;
    events.push({
      matchNumber: gf.matchNumber,
      dateIso: gf.dateIso,
      kickoffBrt: gf.kickoffBrt,
      summary: `WWC 2027 #${gf.matchNumber}: ${homeLabel} vs ${awayLabel} (${ui.simGroupLabel(gf.group)})`,
      location: `${gf.lockedStadium}, ${localizeBrazilCity(gf.lockedVenueCity, lang)}, Brazil`,
      description: `${stageText} | Kickoff: ${gf.dateIso} ${gf.kickoffBrt} BRT (UTC-3) | Official FIFA Brazil 2027 schedule: ${pageUrl}`,
      url: pageUrl,
    });
  }

  if (filter.type === "all" || filter.type === "stadium") {
    for (const kf of WWC2027_KNOCKOUT_FIXTURES) {
      if (targetStadium && kf.stadiumSlug !== targetStadium.slug) continue;
      const roundLabel = gp.roundLabels[kf.round];
      events.push({
        matchNumber: kf.matchNumber,
        dateIso: kf.dateIso,
        kickoffBrt: kf.kickoffBrt,
        summary: `WWC 2027 #${kf.matchNumber} (${roundLabel}): ${kf.homeCode} vs ${kf.awayCode}`,
        location: `${kf.stadium}, ${localizeBrazilCity(kf.city, lang)}, Brazil`,
        description: `${roundLabel} | Kickoff: ${kf.dateIso} ${kf.kickoffBrt} BRT (UTC-3) | Official FIFA Brazil 2027 knockout bracket: ${pageUrl}`,
        url: pageUrl,
      });
    }
  }

  events.sort((a, b) => a.matchNumber - b.matchNumber);

  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//WorldCupMatchDay//WWC2027//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeIcsText(calName)}`,
  ];

  for (const ev of events) {
    const startMs = Date.parse(toBrazilKickoffIso(ev.dateIso, ev.kickoffBrt));
    const endMs = startMs + 2 * 60 * 60 * 1000;
    const dtStart = formatUtcIcsStamp(new Date(startMs));
    const dtEnd = formatUtcIcsStamp(new Date(endMs));

    lines.push(
      "BEGIN:VEVENT",
      `UID:wwc2027-match-${ev.matchNumber}@worldcupmatchday.com`,
      "DTSTAMP:20261216T000000Z",
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${escapeIcsText(ev.summary)}`,
      `LOCATION:${escapeIcsText(ev.location)}`,
      `DESCRIPTION:${escapeIcsText(ev.description)}`,
      `URL:${ev.url}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
    );
  }

  lines.push("END:VCALENDAR", "");
  return {
    filename,
    icsContent: lines.join("\r\n"),
    matchCount: events.length,
  };
}

function buildKnockoutBranch(
  group: SimGroupLetter,
  place: 1 | 2,
  groupLookup: Map<SimGroupLetter, SimTeam[]>,
): TeamKnockoutBranch {
  const seedCode = `${place}${group}`;
  const r16 = WWC2027_KNOCKOUT_FIXTURES.find(
    (k) => k.round === "r16" && (k.homeCode === seedCode || k.awayCode === seedCode),
  );
  if (!r16) {
    throw new Error(`No R16 fixture found for ${seedCode}`);
  }
  const opposingCode = r16.homeCode === seedCode ? r16.awayCode : r16.homeCode;
  const opposingGroup = opposingCode.slice(1) as SimGroupLetter;
  const candidateOpponents = [...(groupLookup.get(opposingGroup) ?? [])];

  const r16WinnerRef = `W${r16.matchNumber}`;
  const qf = WWC2027_KNOCKOUT_FIXTURES.find(
    (k) => k.round === "qf" && (k.homeCode === r16WinnerRef || k.awayCode === r16WinnerRef),
  );
  if (!qf) {
    throw new Error(`No QF fixture found for ${r16WinnerRef}`);
  }

  return {
    r16,
    opposingGroup,
    opposingPositionLabel: opposingCode,
    candidateOpponents,
    qf,
  };
}

export function getTeamTournamentPath(teamKey: string): TeamTournamentPath {
  const isConfirmed = WWC2027_QUALIFIED_TEAMS.some((q) => q.key === teamKey);
  if (!isConfirmed) {
    throw new Error(`Team "${teamKey}" is not in WWC2027_QUALIFIED_TEAMS`);
  }

  const officialDraw = getOfficialWwcDraw();
  const groupLookup = new Map(officialDraw.groups.map((g) => [g.group, g.teams]));

  let foundGroup: SimGroupLetter | null = null;
  let foundIndex = -1;
  let foundTeam: SimTeam | null = null;

  for (const grp of officialDraw.groups) {
    const idx = grp.teams.findIndex((t) => t.key === teamKey);
    if (idx !== -1) {
      foundGroup = grp.group;
      foundIndex = idx;
      foundTeam = grp.teams[idx];
      break;
    }
  }

  if (!foundGroup || !foundTeam || foundIndex < 0) {
    throw new Error(`Team "${teamKey}" not found in official draw`);
  }

  const grpTeams = groupLookup.get(foundGroup)!;
  const fixtures = WWC2027_GROUP_FIXTURES.filter(
    (gf) => gf.group === foundGroup && (gf.homeSlot === foundIndex || gf.awaySlot === foundIndex),
  ).sort((a, b) => `${a.dateIso}T${a.kickoffBrt}`.localeCompare(`${b.dateIso}T${b.kickoffBrt}`));

  if (fixtures.length !== 3) {
    throw new Error(`Expected 3 group fixtures for ${teamKey}, got ${fixtures.length}`);
  }

  const groupMatches = fixtures.map((gf) => {
    const isHome = gf.homeSlot === foundIndex;
    const oppSlot = isHome ? gf.awaySlot : gf.homeSlot;
    const stadium = findStadiumByCity(gf.lockedVenueCity ?? "");
    return {
      matchNumber: gf.matchNumber,
      matchday: gf.matchday,
      dateIso: gf.dateIso,
      kickoffBrt: gf.kickoffBrt,
      isHome,
      opponent: grpTeams[oppSlot],
      stadium,
    } satisfies TeamGroupMatchDetail;
  }) as [TeamGroupMatchDetail, TeamGroupMatchDetail, TeamGroupMatchDetail];

  const leg1 = haversineDistanceKm(
    groupMatches[0].stadium.lat,
    groupMatches[0].stadium.lon,
    groupMatches[1].stadium.lat,
    groupMatches[1].stadium.lon,
  );
  const leg2 = haversineDistanceKm(
    groupMatches[1].stadium.lat,
    groupMatches[1].stadium.lon,
    groupMatches[2].stadium.lat,
    groupMatches[2].stadium.lon,
  );

  const temps = groupMatches.map((m) => m.stadium.avgTempC);
  return {
    team: foundTeam,
    group: foundGroup,
    slotCode: `${foundGroup}${foundIndex + 1}`,
    groupMatches,
    travelDistanceKm: leg1 + leg2,
    tempRange: {
      minC: Math.min(...temps),
      maxC: Math.max(...temps),
    },
    pathIfFirst: buildKnockoutBranch(foundGroup, 1, groupLookup),
    pathIfSecond: buildKnockoutBranch(foundGroup, 2, groupLookup),
  };
}

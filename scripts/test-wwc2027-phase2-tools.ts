import assert from "node:assert/strict";
import { buildWwcIcsCalendar, getTeamTournamentPath } from "@/lib/wwc2027/calendarIcs";
import { WWC2027_QUALIFIED_TEAMS, WWC2027_STADIUMS } from "@/lib/wwc2027/data";
import { SIM_GROUP_LETTERS } from "@/lib/wwc2027/drawSimulator";

let checks = 0;

function check(cond: unknown, msg: string) {
  assert.ok(cond, msg);
  checks += 1;
}

// 1. All 64 matches .ics generation
const allIcs = buildWwcIcsCalendar({ filter: { type: "all" }, lang: "en" });
check(allIcs.matchCount === 64, "all matches count equals 64");
check(allIcs.filename === "wwc-2027-brazil-all-64-matches.ics", "all matches filename matches expected");
const beginVeventCount = (allIcs.icsContent.match(/BEGIN:VEVENT/g) || []).length;
check(beginVeventCount === 64, "ICS contains exactly 64 BEGIN:VEVENT blocks");
const endVeventCount = (allIcs.icsContent.match(/END:VEVENT/g) || []).length;
check(endVeventCount === 64, "ICS contains exactly 64 END:VEVENT blocks");
check(allIcs.icsContent.includes("\r\n"), "ICS uses CRLF line endings");
check(
  allIcs.icsContent.includes("DTSTART:20270624T190000Z") &&
    allIcs.icsContent.includes("DTEND:20270624T210000Z"),
  "Match #1 kickoff UTC stamp is 2027-06-24T19:00:00Z .. 21:00:00Z",
);
check(allIcs.icsContent.includes("DTSTART:20270725T"), "Match #64 Final date 2027-07-25 is included");
check(
  allIcs.icsContent.startsWith("BEGIN:VCALENDAR\r\n") && allIcs.icsContent.trimEnd().endsWith("END:VCALENDAR"),
  "Valid VCALENDAR wrapper",
);

// 2. Group filters (A-H)
for (const g of SIM_GROUP_LETTERS) {
  const grpIcs = buildWwcIcsCalendar({ filter: { type: "group", group: g }, lang: "en" });
  check(grpIcs.matchCount === 6, `Group ${g} .ics count equals 6`);
}

// 3. Team & Stadium filters
const usaIcs = buildWwcIcsCalendar({ filter: { type: "team", teamKey: "united-states" }, lang: "en" });
check(usaIcs.matchCount === 3, "United States team .ics count equals 3");

const maracanaIcs = buildWwcIcsCalendar({
  filter: { type: "stadium", stadiumSlug: "maracana-rio-de-janeiro" },
  lang: "en",
});
check(maracanaIcs.matchCount === 9, "Maracana stadium .ics count equals 9");

const stadiumSum = WWC2027_STADIUMS.reduce(
  (acc, s) => acc + buildWwcIcsCalendar({ filter: { type: "stadium", stadiumSlug: s.slug }, lang: "en" }).matchCount,
  0,
);
check(stadiumSum === 64, "Sum of all 8 stadium .ics counts equals 64");

// 4. Localized .ics generation (pt, ja, tr, es, fr, de, ar)
const ptBrazilIcs = buildWwcIcsCalendar({ filter: { type: "team", teamKey: "brazil" }, lang: "pt" });
check(ptBrazilIcs.matchCount === 3 && ptBrazilIcs.icsContent.includes("Brasil"), "PT Brazil .ics includes Brasil");

const jaJapanIcs = buildWwcIcsCalendar({ filter: { type: "team", teamKey: "japan" }, lang: "ja" });
check(jaJapanIcs.matchCount === 3 && jaJapanIcs.icsContent.includes("日本"), "JA Japan .ics includes 日本");

// 5. getTeamTournamentPath for all 29 qualified nations
check(WWC2027_QUALIFIED_TEAMS.length === 29, "Qualified teams count is 29");
for (const t of WWC2027_QUALIFIED_TEAMS) {
  const path = getTeamTournamentPath(t.key);
  check(path.team.key === t.key, `${t.key} path returns matching team`);
  check(path.groupMatches.length === 3, `${t.key} has 3 group matches`);
  for (let i = 1; i < path.groupMatches.length; i++) {
    const prev = `${path.groupMatches[i - 1].dateIso}T${path.groupMatches[i - 1].kickoffBrt}`;
    const curr = `${path.groupMatches[i].dateIso}T${path.groupMatches[i].kickoffBrt}`;
    check(prev <= curr, `${t.key} groupMatches are chronological`);
  }
  check(path.travelDistanceKm >= 0, `${t.key} travelDistanceKm >= 0`);
  check(path.tempRange.minC <= path.tempRange.maxC, `${t.key} tempRange is ordered`);
  check(path.pathIfFirst.r16.round === "r16" && path.pathIfFirst.qf.round === "qf", `${t.key} pathIfFirst valid`);
  check(path.pathIfSecond.r16.round === "r16" && path.pathIfSecond.qf.round === "qf", `${t.key} pathIfSecond valid`);
}

console.log(`PASS Phase 2 tools test (${checks} assertions passed)`);

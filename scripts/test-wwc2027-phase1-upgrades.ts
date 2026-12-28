/**
 * Deterministic verification for Phase 1 WWC 2027 upgrades (PR #91):
 * - All 64 official FIFA matches partition cleanly across the 8 Brazil stadiums
 * - Dec 15 FIFA ticketing milestones across all 8 locales
 * - Per-stadium schedule headings + 4 post-draw group storylines across all 8 locales
 * - All English & localized WWC metadata titles are <= 50 chars and globally unique
 */
import assert from "node:assert/strict";
import { WWC2027_CONFEDERATIONS, WWC2027_MILESTONES, WWC2027_STADIUMS } from "../lib/wwc2027/data";
import { WWC2027_GROUP_FIXTURES, WWC2027_KNOCKOUT_FIXTURES } from "../lib/wwc2027/groupsScheduleData";
import { getWwcCopy } from "../lib/wwc2027/i18n";
import { getWwcInteractiveCopy } from "../lib/wwc2027/interactiveI18n";
import { getLocalizedConfederation, getLocalizedMilestone } from "../lib/wwc2027/localizedData";
import { LOCALIZED_LANGS, LOCALIZED_WWC_SEO, WWC_SECTION_PATHS } from "../lib/wwc2027/multilingualSeo";
import { getWwcTicketsCopy } from "../lib/wwc2027/ticketsData";
import { LANGUAGES } from "../lib/i18n";

let passed = 0;
function check(cond: boolean, label: string) {
  assert.ok(cond, `FAILED: ${label}`);
  passed++;
}

// 1. Exact 64-match stadium partitioning
const seenMatches = new Set<number>();
const expectedCounts: Record<string, number> = {
  "arena-itaquera-sao-paulo": 10,
  "maracana-rio-de-janeiro": 9,
  "arena-castelao-fortaleza": 9,
  "mineirao-belo-horizonte": 8,
  "mane-garrincha-brasilia": 7,
  "beira-rio-porto-alegre": 7,
  "arena-fonte-nova-salvador": 7,
  "arena-de-pernambuco-recife": 7,
};

let totalPartitioned = 0;
for (const st of WWC2027_STADIUMS) {
  const groupMatches = WWC2027_GROUP_FIXTURES.filter((g) => g.lockedVenueCity === st.city);
  const koMatches = WWC2027_KNOCKOUT_FIXTURES.filter((k) => k.stadiumSlug === st.slug);
  const combined = [...groupMatches.map((g) => g.matchNumber), ...koMatches.map((k) => k.matchNumber)];
  check(
    combined.length === expectedCounts[st.slug],
    `${st.slug} has ${expectedCounts[st.slug]} official matches (got ${combined.length})`,
  );
  for (const num of combined) {
    check(!seenMatches.has(num), `Match #${num} assigned to only one stadium`);
    seenMatches.add(num);
  }
  totalPartitioned += combined.length;
}
check(totalPartitioned === 64 && seenMatches.size === 64, "All 64 matches (#1..#64) partitioned across 8 stadiums");

// 2. Tickets Dec 15 milestones across all 8 locales
for (const { code } of LANGUAGES) {
  const tk = getWwcTicketsCopy(code);
  const corpus = [
    tk.lead,
    tk.officialBannerLabel,
    tk.officialBannerText,
    tk.phasesLead,
    tk.pricingNote,
    ...tk.phases.map((p) => `${p.phase} ${p.access} ${p.details}`),
    ...tk.faqs.map((f) => `${f.q} ${f.a}`),
  ].join(" ");
  check(/(1,000,000\+|1M\+|1\.000\.000\+|1 milhão\+|1 million\+|1 Mio\.|مليون|100万)/.test(corpus), `${code}: mentions 1M+ sales milestone`);
  check(/(1,097,053|1\.097\.053|1 097 053)/.test(corpus), `${code}: mentions exact 1,097,053 FIFA ticket count`);
  check(/(400,000\+|400\.000\+|400 000\+|400,000枚\+)/.test(corpus), `${code}: mentions 400k+ Visa Presale milestone`);
  check(/70/.test(corpus), `${code}: mentions 70-minute Maracanã Visa sell-out`);
  check(/PIX|Pix/.test(corpus), `${code}: mentions PIX payment support`);
  check(/PMA/.test(corpus), `${code}: mentions PMA Supporter Tickets`);
  check(tk.phases.find((p) => p.id === "visa-presale")?.status === "completed", `${code}: visa-presale marked completed`);
  check(tk.phases.find((p) => p.id === "general-public")?.status === "next", `${code}: general-public marked open (next)`);
  check(tk.phases.find((p) => p.id === "pma-supporters")?.status === "next", `${code}: pma-supporters marked open (next)`);
}

// 3. Interactive i18n stadium match headings & 4 group storylines across all 8 locales
for (const { code } of LANGUAGES) {
  const ui = getWwcInteractiveCopy(code);
  check(ui.stadiumMatchesHeading(9).includes("9"), `${code}: stadiumMatchesHeading renders count`);
  check(ui.stadiumMatchesHint.trim().length > 10, `${code}: stadiumMatchesHint non-empty`);
  check(ui.groupStorylines.length === 4, `${code}: exactly 4 post-draw group storylines`);
  for (const story of ui.groupStorylines) {
    check(story.title.trim().length > 8 && story.body.trim().length > 30, `${code}: storyline "${story.anchorGroup}" populated`);
  }
}

// 4. Localized SEO title constraints (<= 50 chars, unique) + /draw titles preserved
const seenTitles = new Set<string>();
for (const lang of LOCALIZED_LANGS) {
  for (const path of WWC_SECTION_PATHS) {
    const title = LOCALIZED_WWC_SEO[lang][path].title;
    check(title.length <= 50, `${lang}${path} title <= 50 chars (got ${title.length}: "${title}")`);
    check(!seenTitles.has(title), `${lang}${path} title is unique ("${title}")`);
    seenTitles.add(title);
  }
}

const EXPECTED_DRAW_TITLES: Record<string, string> = {
  tr: "2027 Kadınlar Dünya Kupası Kura Sonuçları (A–H)",
  pt: "Sorteio Copa Feminina 2027: Resultado e Simulador",
  es: "Sorteo Mundial Femenino 2027: Grupos y Simulador",
  fr: "Tirage Mondial Féminin 2027 : Résultat & Groupes",
  de: "Frauen-WM 2027 Auslosung: Ergebnis & Simulator",
  ar: "نتائج قرعة كأس العالم للسيدات 2027 والمحاكي",
  ja: "2027女子W杯 抽選会結果：全グループA–H確定＆シミュレーター",
};
for (const [lang, expected] of Object.entries(EXPECTED_DRAW_TITLES)) {
  check(LOCALIZED_WWC_SEO[lang as (typeof LOCALIZED_LANGS)[number]]["/womens-world-cup-2027/draw"].title === expected, `${lang}/draw title preserved`);
}

// 5. Dec 23 FIFA Play-Off Final Phase announcement (Feb 26, 2027, Rabat) across all 8 locales
const playoffMs = WWC2027_MILESTONES.find((m) => m.id === "playoff-tournament");
const playoffConf = WWC2027_CONFEDERATIONS.find((c) => c.id === "PLAYOFF");
check(playoffMs !== undefined && playoffConf !== undefined, "playoff-tournament milestone and PLAYOFF confed exist");
check(playoffMs!.dateIso === "2027-02-26", "playoff-tournament dateIso is 2027-02-26");
check(
  playoffMs!.location.includes("Mohammed VI") &&
    playoffMs!.location.includes("Rabat") &&
    !playoffMs!.location.includes("Host venues announced"),
  "EN playoff-tournament location confirms Mohammed VI Football Complex, Rabat",
);

const STALE_VENUE_RE =
  /announced by FIFA|açıklanacak saha|anunciadas pela FIFA|anunciadas por FIFA|annoncés par la FIFA|folgen durch FIFA|يعلنها الفيفا|FIFAより発表/;
const RABAT_RE = /Rabat|الرباط|ラバト/;

for (const { code } of LANGUAGES) {
  const locMs = getLocalizedMilestone(playoffMs!, code);
  const locConf = getLocalizedConfederation(playoffConf!, code);
  const msText = `${locMs.displayDate} ${locMs.location} ${locMs.title} ${locMs.summary}`;
  const confText = `${locConf.decisionDateLabel} ${locConf.details}`;
  check(RABAT_RE.test(msText) && msText.includes("26"), `${code}: milestone mentions Rabat and 26`);
  check(!STALE_VENUE_RE.test(msText), `${code}: milestone omits stale TBD venue wording`);
  check(RABAT_RE.test(confText) && confText.includes("26"), `${code}: PLAYOFF confed mentions Rabat and 26`);

  const wwc = getWwcCopy(code);
  const copyText = [
    wwc.drawPlayoffBody,
    wwc.teamsAzPlayoffNote,
    ...wwc.teamsFaqs.map((f) => f.a),
  ].join(" ");
  check(RABAT_RE.test(copyText), `${code}: i18n copy mentions Rabat`);
  for (const t of ["13:00", "16:30", "20:00"]) {
    check(copyText.includes(t), `${code}: i18n copy includes kickoff time ${t}`);
  }
}

console.log(`PHASE 1 UPGRADES PASS: ${passed} checks verified.`);

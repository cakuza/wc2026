import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Lang } from "@/lib/i18n";
import { WWC2027_GROUP_FIXTURES, WWC2027_KNOCKOUT_FIXTURES, getWwcGroupsPageCopy } from "@/lib/wwc2027/groupsScheduleData";
import { getWwcCopy } from "@/lib/wwc2027/i18n";
import {
  LOCALIZED_DRAW_FAQS,
  LOCALIZED_LANGS,
  LOCALIZED_WWC_SEO,
  WWC_SECTION_PATHS,
} from "@/lib/wwc2027/multilingualSeo";
import { getBracketCopy, getScheduleCopy } from "@/lib/wwc2027/scheduleBracketCopy";

let checks = 0;

function check(cond: unknown, msg: string) {
  assert.ok(cond, msg);
  checks += 1;
}

// 1. Chronological 64 fixtures check
const combinedCount = WWC2027_GROUP_FIXTURES.length + WWC2027_KNOCKOUT_FIXTURES.length;
check(combinedCount === 64, "Combined group + knockout fixtures equals 64");

// 2. Section paths include schedule and bracket
check(WWC_SECTION_PATHS.includes("/womens-world-cup-2027/schedule"), "WWC_SECTION_PATHS includes schedule");
check(WWC_SECTION_PATHS.includes("/womens-world-cup-2027/bracket"), "WWC_SECTION_PATHS includes bracket");

// 3. SEO titles strictly <= 50 chars and globally unique across all localized SEO titles
const seenTitles = new Set<string>([
  "2027 Women's World Cup Schedule: All 64 Dates",
  "2027 Women's World Cup Bracket & Wallchart",
]);
for (const enTitle of seenTitles) {
  check(enTitle.length <= 50, `EN title "${enTitle}" length (${enTitle.length}) <= 50`);
}

for (const lang of LOCALIZED_LANGS) {
  for (const path of WWC_SECTION_PATHS) {
    const seo = LOCALIZED_WWC_SEO[lang][path];
    check(seo && seo.title.length > 0 && seo.title.length <= 50, `${lang}${path} title length <= 50 (got ${seo?.title.length})`);
    check(!seenTitles.has(seo.title), `Unique title for ${lang}${path}: "${seo.title}"`);
    seenTitles.add(seo.title);
    check(
      seo.description.length >= (lang === "ja" ? 105 : 80),
      `${lang}${path} description >= ${lang === "ja" ? 105 : 80} chars (got ${seo.description.length})`,
    );
    check(
      seo.description.length <= (lang === "ja" ? 155 : 165),
      `${lang}${path} description <= ${lang === "ja" ? 155 : 165} chars (got ${seo.description.length})`,
    );
  }
}

// 3b. Iconic names & culture page must not emit empty alt="" strings
for (const relFile of [
  "app/world-cup-iconic-names-and-culture/page.tsx",
  "components/WorldCupNamingExplorer.tsx",
  "components/Brazil2027StarsShowcase.tsx",
]) {
  const src = readFileSync(join(process.cwd(), relFile), "utf8");
  check(!src.includes('alt=""'), `${relFile} contains zero empty alt="" attributes`);
}

const ALL_LANGS: readonly Lang[] = ["en", ...LOCALIZED_LANGS];
// 4. All 8 locales have Schedule, Bracket copy, FAQs, and i18n nav/crumb labels
for (const lang of ALL_LANGS) {
  const sc = getScheduleCopy(lang);
  const bc = getBracketCopy(lang);
  const wwc = getWwcCopy(lang);
  check(sc.faqs.length >= 4 && sc.phaseRows.length === 10, `${lang} schedule copy complete`);
  check(bc.faqs.length >= 4 && bc.quadrants.length === 4 && bc.compareRows.length === 9, `${lang} bracket copy complete`);
  check(wwc.subSchedule.length > 0 && wwc.subBracket.length > 0, `${lang} nav labels present`);
  check(wwc.crumbSchedule.length > 0 && wwc.crumbBracket.length > 0, `${lang} breadcrumbs present`);
}

// 5. Explicit live verification string guarantees
check(SCHEDULE_COPY_CHECK(), "EN/PT schedule live assertions covered");

// 6. Audit FAQ schedule parity regression assertions (ES, FR, DE, JA vs canonical WWC2027_GROUP_FIXTURES)
{
  const esFaq0 = getScheduleCopy("es").faqs[0].a;
  const frFaq0 = getScheduleCopy("fr").faqs[0].a;
  const deFaq0 = getScheduleCopy("de").faqs[0].a;
  const jaFaq0 = getScheduleCopy("ja").faqs[0].a;
  check(esFaq0.includes("15:00"), "ES FAQ matches Match #5 kickoff (15:00 BRT)");
  check(
    frFaq0.includes("Salvador") &&
      frFaq0.includes("3 juillet") &&
      frFaq0.includes("Porto Alegre") &&
      frFaq0.includes("Maracanã"),
    "FR FAQ matches official Group F venues & dates (#11, #28, #44)",
  );
  check(
    deFaq0.includes("Recife") &&
      deFaq0.includes("Fortaleza") &&
      deFaq0.includes("Belo Horizonte"),
    "DE FAQ matches official Group E venues (#9, #25, #42)",
  );
  check(
    jaFaq0.includes("18:00") &&
      jaFaq0.includes("ベロオリゾンテ") &&
      jaFaq0.includes("20:00") &&
      jaFaq0.includes("マラカナン") &&
      jaFaq0.includes("16:00") &&
      jaFaq0.includes("サンパウロ"),
    "JA FAQ matches official Group G kickoffs & venues (#14, #30, #46)",
  );
}

// 7. Mobile sr-only caption containment & light-mode WCAG contrast overrides in app/globals.css
{
  const globalsCss = readFileSync(join(process.cwd(), "app/globals.css"), "utf8");
  const wrapperBlock = globalsCss.match(/\.wwc-table-wrapper\s*\{[\s\S]*?\}/)?.[0] ?? "";
  check(wrapperBlock.includes("position: relative;"), ".wwc-table-wrapper declares position: relative;");
  check(
    globalsCss.includes(".wwc-table-wrapper caption:not(.sr-only)"),
    "@container mobile table rule preserves .sr-only captions",
  );
  check(globalsCss.includes("#065f46"), "Light-mode high-contrast emerald override (#065f46) present");
  check(globalsCss.includes("#92400e"), "Light-mode high-contrast amber override (#92400e) present");
}

// 8. Google Trends + Spanish Repechaje SEO & FAQ parity assertions
{
  const esTeamsSeo = LOCALIZED_WWC_SEO.es["/womens-world-cup-2027/teams"];
  const esDrawSeo = LOCALIZED_WWC_SEO.es["/womens-world-cup-2027/draw"];
  check(esTeamsSeo.title.includes("Repechaje Mundial Femenino 2027"), "ES /teams SEO title targets Repechaje Mundial Femenino 2027");
  check(esTeamsSeo.description.includes("Repechaje Mundial Femenino 2027"), "ES /teams SEO description targets Repechaje Mundial Femenino 2027");
  check(esDrawSeo.description.includes("Repechaje Mundial Femenino 2027"), "ES /draw SEO description targets Repechaje Mundial Femenino 2027");
  check(
    LOCALIZED_DRAW_FAQS.es.some((f) => f.q.includes("Repechaje Mundial Femenino 2027") && f.a.includes("Venezuela") && f.a.includes("El Salvador")),
    "ES draw FAQs include Repechaje Mundial Femenino 2027 details",
  );
  check(
    getWwcCopy("es").teamsFaqs.some((f) => f.q.includes("Repechaje Mundial Femenino 2027") && f.a.includes("Haití")),
    "ES teams FAQs include Repechaje Mundial Femenino 2027 details",
  );

  const enStadiumFaqs = getWwcCopy("en").stadiumsFaqs;
  const stadiumFaqText = enStadiumFaqs.map((f) => `${f.q} ${f.a}`).join(" ");
  check(
    stadiumFaqText.includes("Estádio Jornalista Mário Filho") &&
      stadiumFaqText.includes("Arena Itaquera") &&
      stadiumFaqText.includes("Porto Alegre") &&
      stadiumFaqText.includes("Belo Horizonte"),
    "EN stadium FAQs cover official tournament & municipal names plus Porto Alegre and Belo Horizonte",
  );
  const stadiumsPageSrc = readFileSync(join(process.cwd(), "app/womens-world-cup-2027/stadiums/page.tsx"), "utf8");
  check(
    stadiumsPageSrc.includes("stadiumsFaqs.map"),
    "app/womens-world-cup-2027/stadiums/page.tsx derives FAQPage JSON-LD from getWwcCopy('en').stadiumsFaqs",
  );

  const enGroupFaqs = getWwcGroupsPageCopy("en").faqs;
  const groupFaqText = enGroupFaqs.map((f) => `${f.q} ${f.a}`).join(" ");
  check(
    groupFaqText.includes("Group of Death") &&
      groupFaqText.includes("1,847") &&
      groupFaqText.includes("17.5") &&
      groupFaqText.includes("all four confirmed qualifiers already inside the top 40") &&
      groupFaqText.includes("Philippines") &&
      groupFaqText.includes("08:00 PHT"),
    "EN group FAQs cover Group of Death (1,847 Elo / 17.5 avg rank, confirmed-qualifiers precision) and Philippines PHT schedule",
  );
}

function SCHEDULE_COPY_CHECK(): boolean {
  const enS = getScheduleCopy("en");
  const ptS = getScheduleCopy("pt");
  const enB = getBracketCopy("en");
  return (
    enS.stageAll.includes("All 64 Matches") &&
    enS.h1.includes("Printable") &&
    ptS.h1.includes("64 Jogos") &&
    enB.compareHeading.includes("2023 vs. 2027") &&
    enB.quadrantsHeading.includes("Top-4")
  );
}

console.log(`PASS Phase 3 routes test (${checks} assertions passed)`);

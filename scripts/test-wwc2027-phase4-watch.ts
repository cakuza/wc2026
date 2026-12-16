import assert from "node:assert/strict";
import type { Lang } from "@/lib/i18n";
import { TIMEZONE_MATRIX_ROWS, VERIFIED_BROADCASTERS, getWatchPageCopy } from "@/lib/wwc2027/howToWatchData";
import { getWwcCopy } from "@/lib/wwc2027/i18n";
import { LOCALIZED_LANGS, LOCALIZED_WWC_SEO, WWC_SECTION_PATHS } from "@/lib/wwc2027/multilingualSeo";

let checks = 0;

function check(cond: unknown, msg: string) {
  assert.ok(cond, msg);
  checks += 1;
}

check(WWC_SECTION_PATHS.includes("/womens-world-cup-2027/how-to-watch"), "WWC_SECTION_PATHS includes how-to-watch");
check(VERIFIED_BROADCASTERS.length === 8, "Verified broadcaster directory has 8 entries");
check(TIMEZONE_MATRIX_ROWS.length === 6, "Timezone matrix has 6 standard kickoff rows");

const serialized = JSON.stringify(VERIFIED_BROADCASTERS);
for (const unconfirmed of ["Fox Sports", "Telemundo", "ARD", "ZDF", "NHK"]) {
  check(!serialized.includes(unconfirmed), `Zero unconfirmed channel leaked (${unconfirmed})`);
}
check(serialized.includes("Netflix"), "Netflix US/Canada confirmed");
check(serialized.includes("BBC & ITV"), "BBC & ITV UK confirmed");
check(serialized.includes("CazéTV"), "Globo/SporTV/CazéTV Brazil confirmed");
check(serialized.includes("Paramount+"), "Paramount+ & Network 10 Australia confirmed");
check(serialized.includes("RTVE"), "RTVE Spain confirmed");
check(serialized.includes("M6 Groupe"), "M6 Groupe France confirmed");

const seenTitles = new Set<string>([
  "How to Watch 2027 Women's World Cup: TV & Stream",
]);
check("How to Watch 2027 Women's World Cup: TV & Stream".length <= 50, "EN how-to-watch title <= 50 chars");

for (const lang of LOCALIZED_LANGS) {
  for (const path of WWC_SECTION_PATHS) {
    const seo = LOCALIZED_WWC_SEO[lang][path];
    check(seo && seo.title.length > 0 && seo.title.length <= 50, `${lang}${path} title <= 50 chars`);
    check(!seenTitles.has(seo.title), `Unique title across ${lang}${path}: "${seo.title}"`);
    seenTitles.add(seo.title);
  }
}

const ALL_LANGS: readonly Lang[] = ["en", ...LOCALIZED_LANGS];
for (const lang of ALL_LANGS) {
  const wc = getWatchPageCopy(lang);
  const wwc = getWwcCopy(lang);
  check(wc.faqs.length >= 4 && wc.stats.length === 4, `${lang} watch copy complete`);
  check(wwc.subWatch.length > 0 && wwc.crumbWatch.length > 0, `${lang} nav/crumb watch labels present`);
}

// JA how-to-watch FAQ #3 parity with Match #14 (18:00 BRT = 06:00 JST)
const jaWatchFaq2 = getWatchPageCopy("ja").faqs[2].a;
check(
  jaWatchFaq2.includes("18:00") &&
    jaWatchFaq2.includes("06:00") &&
    !jaWatchFaq2.includes("21:00キックオフ（日本対メキシコ"),
  "JA watch FAQ #3 matches Match #14 kickoff (18:00 BRT / 06:00 JST)",
);

console.log(`PASS Phase 4 how-to-watch test (${checks} assertions passed)`);

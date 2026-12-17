import assert from "node:assert";
import React from "react";
import { renderToString } from "react-dom/server";
import {
  ALLOWED_TELEMETRY_HOSTS,
  OWNER_OPT_OUT_STORAGE_KEY,
  SPEED_INSIGHTS_SAMPLE_RATE,
  VercelTelemetry,
  classifyOutboundTarget,
  enforceMaxTwoFlatProps,
  filterTelemetryEvent,
  isTelemetryRuntimeEligible,
  sanitizeAndFilterTelemetryUrl,
  trackWcmdEvent,
  type TelemetryScalar,
  type WcmdEventMap,
} from "../components/VercelTelemetry";
import { parseIcsTelemetryFromFilename } from "../components/wwc2027/WwcCalendarWallchartBar";
import { buildWwcIcsCalendar } from "../lib/wwc2027/calendarIcs";

let passed = 0;
let failed = 0;

function test(name: string, fn: () => void) {
  try {
    fn();
    console.log(`PASS ${name}`);
    passed++;
  } catch (err) {
    console.error(`FAIL ${name}`);
    console.error(err instanceof Error ? err.stack || err.message : err);
    failed++;
  }
}

test("Speed Insights sampleRate is capped at 0.33 and allowed hosts match production domain", () => {
  assert.strictEqual(SPEED_INSIGHTS_SAMPLE_RATE, 0.33);
  assert.strictEqual(OWNER_OPT_OUT_STORAGE_KEY, "wcmd-ignore-analytics");
  assert.deepStrictEqual(
    [...ALLOWED_TELEMETRY_HOSTS].sort(),
    ["worldcupmatchday.com", "www.worldcupmatchday.com"],
  );
});

test("sanitizeAndFilterTelemetryUrl keeps legitimate www/apex production URLs and preserves utm params", () => {
  const cleanedWww = sanitizeAndFilterTelemetryUrl(
    "https://www.worldcupmatchday.com/womens-world-cup-2027/groups?bp=deadbeef123&utm_source=reddit&fbclid=xyz#bracket-predictor",
    { webdriver: false, ignoreFlag: null, currentHostname: "www.worldcupmatchday.com" },
  );
  assert.strictEqual(
    cleanedWww,
    "https://www.worldcupmatchday.com/womens-world-cup-2027/groups?utm_source=reddit",
  );

  const cleanedApex = sanitizeAndFilterTelemetryUrl(
    "https://worldcupmatchday.com/tr/womens-world-cup-2027/schedule",
    { webdriver: false, ignoreFlag: null, currentHostname: "worldcupmatchday.com" },
  );
  assert.strictEqual(
    cleanedApex,
    "https://worldcupmatchday.com/tr/womens-world-cup-2027/schedule",
  );
});

test("filterTelemetryEvent drops webdriver bots, owner opt-out, localhost, previews, and cb soak hits", () => {
  const prodEvent = {
    type: "pageview" as const,
    url: "https://www.worldcupmatchday.com/today",
  };
  const filteredProd = filterTelemetryEvent(prodEvent, {
    webdriver: false,
    ignoreFlag: null,
    currentHostname: "www.worldcupmatchday.com",
  });
  assert.deepStrictEqual(filteredProd, prodEvent);

  assert.strictEqual(
    filterTelemetryEvent(prodEvent, {
      webdriver: true,
      ignoreFlag: null,
      currentHostname: "www.worldcupmatchday.com",
    }),
    null,
  );

  assert.strictEqual(
    filterTelemetryEvent(prodEvent, {
      webdriver: false,
      ignoreFlag: "1",
      currentHostname: "www.worldcupmatchday.com",
    }),
    null,
  );

  for (const blockedUrl of [
    "http://localhost:3000/today",
    "http://127.0.0.1:4173/schedule",
    "https://worldcupmatchday-git-feat-cakuzas-projects.vercel.app/today",
    "https://www.worldcupmatchday.com/today?cb=1765900001",
  ]) {
    const parsedHost = new URL(blockedUrl).hostname;
    assert.strictEqual(
      filterTelemetryEvent(
        { type: "vital" as const, url: blockedUrl, route: "/today" },
        { webdriver: false, ignoreFlag: null, currentHostname: parsedHost },
      ),
      null,
      `Expected null for ${blockedUrl}`,
    );
  }
});

test("enforceMaxTwoFlatProps caps at 2 scalar properties and <= 80 chars per string", () => {
  const longVal = "x".repeat(120);
  const capped = enforceMaxTwoFlatProps({
    first: longVal,
    second: 42,
    third: "should-be-dropped",
  });
  assert.strictEqual(Object.keys(capped).length, 2);
  assert.strictEqual((capped.first as string).length, 80);
  assert.strictEqual(capped.second, 42);
  assert.strictEqual("third" in capped, false);

  const canonicalSamples: {
    [K in keyof WcmdEventMap]: WcmdEventMap[K];
  } = {
    ics_download: { scope: "team", target: "brazil" },
    wallchart_print: { page: "/tr/womens-world-cup-2027/schedule", lang: "tr" },
    bracket_export: { action: "png", champion: "spain" },
    outbound_click: {
      target: "babynamescore:/soccer-baby-names",
      page: "/world-cup-iconic-names-and-culture",
    },
  };

  for (const [eventName, payload] of Object.entries(canonicalSamples)) {
    const keys = Object.keys(payload);
    assert.ok(
      keys.length <= 2,
      `${eventName} has ${keys.length} properties (expected <= 2)`,
    );
    const flat = enforceMaxTwoFlatProps(
      payload as Record<string, TelemetryScalar>,
    );
    assert.deepStrictEqual(flat, payload);
  }
});

test("classifyOutboundTarget tracks only babynamescore and FIFA tickets/hospitality links", () => {
  assert.strictEqual(
    classifyOutboundTarget("https://www.babynamescore.com/soccer-baby-names"),
    "babynamescore:/soccer-baby-names",
  );
  assert.strictEqual(
    classifyOutboundTarget("https://www.babynamescore.com/name/aitana/"),
    "babynamescore:/name/aitana",
  );
  assert.strictEqual(
    classifyOutboundTarget("https://www.fifa.com/tickets"),
    "fifa:tickets",
  );
  assert.strictEqual(
    classifyOutboundTarget(
      "https://www.fifa.com/en/tournaments/womens/womensworldcup/brazil2027/hospitality",
    ),
    "fifa:hospitality",
  );

  for (const ignoredHref of [
    "https://www.worldcupmatchday.com/schedule",
    "/womens-world-cup-2027/groups",
    "https://www.ssa.gov/oact/babynames/",
    "https://www.ons.gov.uk/peoplepopulationandcommunity/birthsdeathsandmarriages/livebirths",
    "https://www.ine.es/dyngs/INEbase/en/categoria.htm",
    "https://www.insee.fr/fr/statistiques/7633685",
    "mailto:hello@worldcupmatchday.com",
  ]) {
    assert.strictEqual(
      classifyOutboundTarget(ignoredHref),
      null,
      `Expected null for ${ignoredHref}`,
    );
  }
});

test("parseIcsTelemetryFromFilename maps real buildWwcIcsCalendar filenames accurately", () => {
  const allCal = buildWwcIcsCalendar({ filter: { type: "all" }, lang: "en" });
  assert.deepStrictEqual(parseIcsTelemetryFromFilename(allCal.filename), {
    scope: "all",
    target: "all-64",
  });

  const groupCal = buildWwcIcsCalendar({
    filter: { type: "group", group: "A" },
    lang: "tr",
  });
  assert.deepStrictEqual(parseIcsTelemetryFromFilename(groupCal.filename), {
    scope: "group",
    target: "A",
  });

  const teamCal = buildWwcIcsCalendar({
    filter: { type: "team", teamKey: "brazil" },
    lang: "pt",
  });
  assert.deepStrictEqual(parseIcsTelemetryFromFilename(teamCal.filename), {
    scope: "team",
    target: "brazil",
  });

  const stadiumCal = buildWwcIcsCalendar({
    filter: { type: "stadium", stadiumSlug: "maracana-rio-de-janeiro" },
    lang: "en",
  });
  assert.deepStrictEqual(parseIcsTelemetryFromFilename(stadiumCal.filename), {
    scope: "stadium",
    target: "maracana-rio-de-janeiro",
  });
});

test("VercelTelemetry SSR render returns empty string and trackWcmdEvent blocks ineligible environments", () => {
  const html = renderToString(React.createElement(VercelTelemetry));
  assert.strictEqual(html, "");
  assert.strictEqual(isTelemetryRuntimeEligible(), false);
  assert.strictEqual(
    trackWcmdEvent("bracket_export", { action: "png", champion: "spain" }, {
      webdriver: true,
      ignoreFlag: null,
      currentHostname: "www.worldcupmatchday.com",
    }),
    false,
  );
  assert.strictEqual(
    trackWcmdEvent("bracket_export", { action: "png", champion: "spain" }, {
      webdriver: false,
      ignoreFlag: null,
      currentHostname: "localhost",
    }),
    false,
  );
});

console.log(`\nSummary: ${passed} passed, ${failed} failed`);
if (failed > 0) {
  process.exit(1);
}

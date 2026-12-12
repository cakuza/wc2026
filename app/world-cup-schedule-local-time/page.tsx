import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { TIMEZONES } from "@/lib/timezones";
import { MATCHES } from "@/lib/matches";
import { getTodayHref } from "@/lib/todaySelection";
import { DEFAULT_TIMEZONE } from "@/lib/timezone";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";

const BASE_URL = "https://www.worldcupmatchday.com";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Schedule", href: "/schedule" },
  { label: "Local Time" },
];

export const metadata: Metadata = {
  title: "World Cup 2026 Schedule in Your Local Time",
  description:
    "World Cup 2026 full schedule in your local time zone — all 104 fixtures including group stage and knockout matches from the Round of 32 to the Final on 19 July.",
  alternates: { canonical: `${BASE_URL}/world-cup-schedule-local-time` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "World Cup 2026 Schedule in Your Local Time",
    description:
      "Pick your time zone to see every World Cup 2026 fixture with kickoff times, teams, groups and venues.",
    url: `${BASE_URL}/world-cup-schedule-local-time`,
    type: "website",
  },
};

export default function LocalTimeHubPage() {
  const fixtureCount = MATCHES.length;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }}
      />
      <div className="mx-auto max-w-4xl px-4 py-8">
        <BreadcrumbNav items={breadcrumbs} />
        <p className="mb-2 font-heading text-sm font-bold uppercase tracking-[0.3em] text-accentText">
          FIFA World Cup 2026
        </p>
      <h1 className="mb-2 font-heading text-4xl font-extrabold uppercase tracking-wide text-ink">
        World Cup 2026 Schedule in Your Local Time
      </h1>
      <p className="mb-6 max-w-3xl text-sm text-muted">
        See the complete World Cup 2026 schedule converted to your time zone — all 104 fixtures
        including group stage and knockout matches from the Round of 32 to the Final on 19 July.
        Pick a region below for kickoff times, teams and venues.
      </p>

      {/* Quick facts */}
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { k: "Teams", v: "48" },
          { k: "Groups", v: "12" },
          { k: "Total fixtures", v: String(fixtureCount) },
          { k: "Time zones", v: String(TIMEZONES.length) },
        ].map((f) => (
          <div key={f.k} className="rounded-xl border border-line bg-surface px-4 py-3">
            <div className="font-heading text-lg font-extrabold text-ink">{f.v}</div>
            <div className="font-heading text-[10px] font-bold uppercase tracking-widest text-faint">
              {f.k}
            </div>
          </div>
        ))}
      </div>

      {/* Timezone pages */}
      <h2 className="mb-3 font-heading text-xl font-extrabold uppercase tracking-wide text-ink">
        Choose your time zone
      </h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {TIMEZONES.map((z) => (
          <Link
            key={z.slug}
            href={`/schedule/${z.slug}`}
            className="rounded-xl border border-line bg-surface px-4 py-4 transition hover:border-lineStrong hover:bg-hover"
          >
            <div className="font-heading text-base font-extrabold uppercase tracking-wide text-ink">
              {z.label}
            </div>
            <div className="mt-1 text-xs text-faint">{z.zoneNote}</div>
          </Link>
        ))}
      </div>

      {/* Authoritative 2027 Brazil & 2026 Archive Time Zone Conversion Guide */}
      <section aria-labelledby="tz-conversion-guide-heading" className="mt-10">
        <h2
          id="tz-conversion-guide-heading"
          className="font-heading text-xl font-extrabold uppercase tracking-wide text-ink"
        >
          How World Cup Kickoff Conversions Work (2026 Archive &amp; 2027 Brazil)
        </h2>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted">
          The 2026 FIFA World Cup spanned four North American host time zones (Pacific, Mountain,
          Central, and Eastern Daylight Time across the United States, Canada, and Mexico), making
          local kickoff conversion essential for European, Asian, and South American viewers. Every
          archived fixture on our{" "}
          <Link href="/schedule" className="font-semibold text-accentText underline underline-offset-2">
            interactive Schedule page
          </Link>{" "}
          and regional views below is anchored to official UTC timestamps and converted cleanly to
          your device or selected time zone.
        </p>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted">
          Looking ahead to the{" "}
          <Link
            href="/womens-world-cup-2027"
            className="font-semibold text-accentText underline underline-offset-2"
          >
            2027 FIFA Women&apos;s World Cup in Brazil
          </Link>{" "}
          (June 24 – July 25, 2027), kickoff planning is even simpler: all eight official Brazilian
          host cities — from Rio de Janeiro and São Paulo to Fortaleza and Porto Alegre — share a
          single time zone, <strong>Brasília Time (BRT, UTC-3)</strong>, with no daylight saving
          time shifts during June and July.
        </p>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="tz-offset-table-caption"
          className="wwc-table-wrapper mt-5 rounded-xl border border-line bg-surface"
        >
          <table className="w-full text-start text-xs sm:text-sm">
            <caption
              id="tz-offset-table-caption"
              className="border-b border-line bg-surfaceRaised px-4 py-3 text-start font-heading text-xs font-extrabold uppercase tracking-wider text-ink sm:text-sm"
            >
              Major Viewer Regions vs. Brazil 2027 Host Time (BRT · UTC-3)
            </caption>
            <thead>
              <tr className="border-b border-line bg-surfaceRaised font-heading text-[11px] font-bold uppercase tracking-wider text-faint">
                <th scope="col" className="px-4 py-2.5 text-start">Region / Time Zone</th>
                <th scope="col" className="px-4 py-2.5 text-start">Jun 24, 2027 Opener (16:00 BRT)</th>
                <th scope="col" className="px-4 py-2.5 text-start">Jun–Jul 2027 Offset vs. BRT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {[
                { region: "Brazil Host Cities (BRT · UTC-3)", opener: "4:00 PM BRT", offset: "Host time (0h)" },
                { region: "US & Canada Eastern (EDT / EST)", opener: "3:00 PM EDT", offset: "-1 hour (EDT · UTC-4)" },
                { region: "UK & Ireland (BST / GMT)", opener: "8:00 PM BST", offset: "+4 hours (BST · UTC+1)" },
                { region: "Central Europe (CEST / CET)", opener: "9:00 PM CEST", offset: "+5 hours (CEST · UTC+2)" },
                { region: "Turkey (TRT · UTC+3)", opener: "10:00 PM TRT", offset: "+6 hours (no DST)" },
                { region: "India (IST · UTC+5:30)", opener: "12:30 AM IST (Jun 25)", offset: "+8h 30m (no DST)" },
                { region: "Japan (JST · UTC+9)", opener: "4:00 AM JST (Jun 25)", offset: "+12 hours (no DST)" },
                { region: "Australia East (AEST / AEDT)", opener: "5:00 AM AEST (Jun 25)", offset: "+13 hours (AEST · UTC+10)" },
              ].map((row) => (
                <tr key={row.region}>
                  <th scope="row" className="px-4 py-2.5 text-start font-heading font-extrabold text-ink">
                    {row.region}
                  </th>
                  <td className="px-4 py-2.5 font-semibold text-ink tabular-nums">{row.opener}</td>
                  <td className="px-4 py-2.5 text-muted">{row.offset}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Core links */}
      <div className="mt-8 flex flex-wrap gap-3 text-sm">
        {[
          { href: getTodayHref(DEFAULT_TIMEZONE), label: "Match Center" },
          { href: "/schedule", label: "2026 Schedule" },
          { href: "/bracket", label: "2026 Bracket" },
          { href: "/womens-world-cup-2027/groups", label: "2027 Brazil 64-Match Schedule" },
          { href: "/womens-world-cup-2027/tickets", label: "2027 Brazil Tickets & Travel" },
        ].map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="rounded-lg border border-line bg-surface px-4 py-2 font-heading text-xs font-bold uppercase tracking-wide text-muted transition hover:border-lineStrong hover:text-ink"
          >
            {l.label}
          </Link>
        ))}
      </div>
      </div>
    </>
  );
}

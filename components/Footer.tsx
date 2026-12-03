"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import { useTimezone } from "@/components/TimezoneProvider";
import { TIMEZONES } from "@/lib/timezones";
import { getTodayHref } from "@/lib/todaySelection";
import { getWwcCopy } from "@/lib/wwc2027/i18n";

export function Footer() {
  const { lang, t } = useLang();
  const wwc = getWwcCopy(lang);
  const { timeZone } = useTimezone();
  const tz = timeZone || "UTC";
  const todayHref = getTodayHref(tz);

  const GUIDE_LINKS = [
    { href: "/matchday-hub", label: t("nav_matchdayHub") },
    { href: "/world-cup-schedule-local-time", label: t("footer_scheduleByZone") },
    ...TIMEZONES.map((z) => ({ href: `/schedule/${z.slug}`, label: t(`tz_${z.slug}`) })),
  ];

  const NAV_LINKS = [
    { href: "/womens-world-cup-2027", label: wwc.crumbHub },
    { href: "/womens-world-cup-2027/draw", label: wwc.subDraw },
    { href: "/today",    label: t("nav_today")    },
    { href: "/teams",    label: t("nav_teams")    },
    { href: "/groups",   label: t("nav_groups")   },
    { href: "/schedule", label: t("nav_schedule") },
    { href: "/bracket",  label: t("nav_bracket")  },
    { href: "/quiz",     label: t("nav_quiz")     },
  ];

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start sm:justify-between">
          {/* Brand */}
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-heading text-lg font-extrabold tracking-tight text-ink">WorldCupMatchDay</span>
              <span className="rounded bg-accent px-1.5 py-0.5 font-heading text-xs font-extrabold leading-none text-onAccent">2026 · 2027</span>
            </Link>
            <p className="font-heading text-sm font-extrabold uppercase tracking-wide text-muted">
              2026 Men&apos;s Vault &amp; <span className="text-accentText">2027 Women&apos;s WC Brazil</span>
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:justify-end">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-heading text-xs font-bold uppercase tracking-wide text-muted transition hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Popular guides — time-zone schedule landing pages */}
        <div className="mt-6 border-t border-line pt-5">
          <p className="mb-2 text-center font-heading text-[11px] font-extrabold uppercase tracking-widest text-muted sm:text-start">
            {t("footer_tools")}
          </p>
          <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:justify-start">
            {GUIDE_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-heading text-xs font-bold uppercase tracking-wide text-muted transition hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-6 border-t border-line pt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="font-heading text-[11px] font-bold uppercase tracking-widest text-faint">
            © 2026 WorldCupMatchDay · Fan-made · Not affiliated with FIFA
          </p>
          <nav className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {[
              { href: "/about",   label: t("footer_about")   },
              { href: "/contact", label: t("footer_contact") },
              { href: "/editorial-policy", label: "Editorial Policy" },
              { href: "/corrections-policy", label: "Corrections Policy" },
              { href: "/privacy", label: t("footer_privacy") },
              { href: "/terms",   label: t("footer_terms")   },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-heading text-[11px] font-bold uppercase tracking-widest text-faint transition hover:text-muted"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

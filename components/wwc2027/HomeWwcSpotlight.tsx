import Link from "next/link";
import { Flag } from "@/components/Flag";
import { WwcCountdown } from "@/components/wwc2027/WwcCountdown";
import { WWC2027_META, WWC2027_QUALIFIED_TEAMS } from "@/lib/wwc2027/data";

/**
 * Above-the-fold hybrid homepage banner promoting the upcoming
 * 2027 FIFA Women's World Cup (Brazil) while preserving the single H1
 * and full 2026 World Cup Vault directly below.
 */
export function HomeWwcSpotlight() {
  const confirmedCount = WWC2027_QUALIFIED_TEAMS.length;
  const pct = Math.round((confirmedCount / WWC2027_META.totalTeams) * 100);

  return (
    <section
      aria-labelledby="wwc2027-spotlight-heading"
      className="border-b border-line bg-surface"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-7">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded bg-accent px-2 py-0.5 font-heading text-[10px] font-extrabold uppercase tracking-[0.2em] text-onAccent">
                Next World Cup
              </span>
              <span className="inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-[0.22em] text-accentText">
                <Flag code="br" width={20} height={14} />
                Brazil · {WWC2027_META.displayDates}
              </span>
            </div>

            <h2
              id="wwc2027-spotlight-heading"
              className="mt-2 font-heading text-2xl font-black uppercase tracking-tight text-ink sm:text-3xl lg:text-4xl"
            >
              2027 FIFA Women&apos;s World Cup Brazil
            </h2>

            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
              The Final Draw is{" "}
              <strong className="text-ink">Friday, December 11, 2026</strong> at MAM Rio in Rio de
              Janeiro (live on FIFA+).{" "}
              <strong className="text-ink">{confirmedCount} of {WWC2027_META.totalTeams} teams</strong>{" "}
              are already locked in — including Brazil, Spain, USA, Canada, Germany, France, and
              Japan — with 7 European spots decided December 5. The full 64-match schedule and local
              kickoff times unlock right after the draw.
            </p>

            {/* Qualification progress bar */}
            <div className="mt-3 max-w-md">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-faint">
                <span>Qualified Field</span>
                <span className="text-ink">
                  {confirmedCount} / {WWC2027_META.totalTeams} Teams ({pct}%)
                </span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-surfaceSubtle">
                <div
                  className="h-full rounded-full bg-accent transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <Link
                href="/womens-world-cup-2027"
                className="rounded-lg bg-accent px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
              >
                2027 Brazil Hub
              </Link>
              <Link
                href="/womens-world-cup-2027/draw"
                className="rounded-lg border border-lineStrong bg-surfaceRaised px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
              >
                Dec 11 Draw Guide
              </Link>
              <Link
                href="/womens-world-cup-2027/teams"
                className="rounded-lg border border-line bg-surfaceRaised px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-muted transition hover:border-lineStrong hover:text-ink"
              >
                Teams ({confirmedCount}/32)
              </Link>
              <Link
                href="/womens-world-cup-2027/stadiums"
                className="px-2 py-2 font-heading text-xs font-bold uppercase tracking-wider text-accentText hover:underline"
              >
                8 Host Stadiums →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4">
            <WwcCountdown
              dateIso={WWC2027_META.drawDateIso}
              timeLocal={WWC2027_META.drawTimeBrt}
              eventTimeZone={WWC2027_META.hostTimeZone}
              utcIso={WWC2027_META.drawUtcIso}
              fallbackDateLabel="Dec 11, 2026 · 1:30 PM BRT"
              label="Countdown to Rio Final Draw"
              expiredLabel="Draw Day in Rio de Janeiro"
              compact
            />
          </div>
        </div>
      </div>
    </section>
  );
}

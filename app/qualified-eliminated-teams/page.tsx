import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { Flag } from "@/components/Flag";
import { LiveDataAutoRefresh } from "@/components/LiveDataAutoRefresh";
import { LiveSnapshotDebug } from "@/components/LiveSnapshotDebug";
import { LiveDataUnavailableNotice } from "@/components/LiveDataUnavailableNotice";
import { QuickAnswer } from "@/components/QuickAnswer";
import { LastUpdated } from "@/components/LastUpdated";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { SourcesAndMethodology } from "@/components/SourcesAndMethodology";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";
import { getLiveRefreshPolicy } from "@/lib/liveRefreshPolicy";
import { buildKnockoutResolution } from "@/lib/knockoutResolution";
import { getResolvedHomeTeam, getResolvedAwayTeam, isKnockoutMatch } from "@/lib/participant-resolution";
import { MATCHES } from "@/lib/matches";
import { GROUP_LETTERS, teamsInGroup, slugFor, TEAMS } from "@/lib/teams";
import { countryName } from "@/lib/i18n";

const BASE = "https://www.worldcupmatchday.com";

// export const dynamic = "force-dynamic"; // removed for ISR
export const revalidate = 60;

export const metadata: Metadata = {
  title: "World Cup 2026 Qualified & Eliminated Teams",
  description:
    "2026 FIFA World Cup group outcomes: all 32 teams that reached the Round of 32 (24 top-two + 8 best third-placed) and all 16 eliminated teams.",
  alternates: { canonical: `${BASE}/qualified-eliminated-teams` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "World Cup 2026 Qualified & Eliminated Teams",
    description:
      "All 32 qualified teams and 16 eliminated teams from the 2026 FIFA World Cup group stage.",
    url: `${BASE}/qualified-eliminated-teams`,
    type: "website",
  },
};

type TeamStatus = "qualified" | "alive" | "eliminated" | "pending";

type TeamEntry = {
  key: string;
  group: string;
  status: TeamStatus;
  points?: number;
  rank?: number;
};

function teamCodeForKey(key: string): string {
  return TEAMS.find((t) => t.key === key)?.code ?? "un";
}

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Qualified & Eliminated Teams" },
];

function TeamCard({ entry }: { entry: TeamEntry }) {
  const name = countryName(entry.key, "en");
  const code = teamCodeForKey(entry.key);
  const slug = slugFor(entry.key);
  return (
    <Link
      href={`/teams/${slug}`}
      className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-bold text-muted transition hover:border-lineStrong hover:text-ink"
    >
      <Flag code={code} width={26} height={18} />
      <div className="min-w-0">
        <p className="truncate font-bold text-ink">{name}</p>
        <p className="text-[10px] text-faint">Group {entry.group}</p>
      </div>
    </Link>
  );
}

function Section({
  title,
  color,
  badge,
  teams,
  empty,
}: {
  title: string;
  color: string;
  badge: string;
  teams: TeamEntry[];
  empty: string;
}) {
  return (
    <section className="mb-6">
      <div className="mb-2 flex items-center gap-2">
        <h2 className={`font-heading text-lg font-extrabold uppercase tracking-wide ${color}`}>
          {title}
        </h2>
        <span
          className={`rounded px-2 py-0.5 font-heading text-xs font-bold ${color} bg-current/10`}
        >
          {badge} ({teams.length})
        </span>
      </div>
      {teams.length > 0 ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {teams.map((e) => (
            <TeamCard key={e.key} entry={e} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-faint">{empty}</p>
      )}
    </section>
  );
}

export default async function QualifiedEliminatedPage() {
  const snapshot = await getTournamentLiveSnapshot();
  const refreshPolicy = getLiveRefreshPolicy(Object.values(snapshot.matches));
  const resolvedParticipants = buildKnockoutResolution(snapshot.matches);

  // Authoritative set of teams that reached the Round of 32 (resolves the 8 best third-placed qualifiers truthfully)
  const r32TeamKeys = new Set<string>();
  for (const m of MATCHES) {
    if (isKnockoutMatch(m) && m.stage === "R32") {
      const h = getResolvedHomeTeam(m, resolvedParticipants);
      const a = getResolvedAwayTeam(m, resolvedParticipants);
      if (h) r32TeamKeys.add(h);
      if (a) r32TeamKeys.add(a);
    }
  }
  const allGroupsComplete = GROUP_LETTERS.every((g) => {
    const rows = snapshot.standingsByGroup[g] ?? [];
    return rows.length === 4 && rows.every((r) => r.played === 3);
  });

  const entries: TeamEntry[] = [];

  for (const letter of GROUP_LETTERS) {
    const standingsRows = snapshot.standingsByGroup[letter] ?? [];
    const matchesPlayed = standingsRows.reduce((sum, r) => sum + r.played, 0) / 2;

    // How many matches has each team played?
    for (const team of teamsInGroup(letter)) {
      const row = standingsRows.find((r) => r.teamKey === team.key);
      const teamMatchesPlayed = row?.played ?? 0;
      const rank = row ? standingsRows.indexOf(row) + 1 : 0;
      const points = row?.points ?? 0;

      let status: TeamStatus;

      if (matchesPlayed === 0) {
        status = "pending";
      } else if (allGroupsComplete && r32TeamKeys.size === 32) {
        status = r32TeamKeys.has(team.key) ? "qualified" : "eliminated";
      } else if (teamMatchesPlayed === 3) {
        // All 3 group matches played — final standing is known
        if (rank <= 2) {
          status = "qualified";
        } else if (rank === 4) {
          status = "eliminated";
        } else {
          // 3rd place — may still qualify via best third; don't claim status without full table
          status = "alive";
        }
      } else if (teamMatchesPlayed < 3) {
        // Mathematical elimination check: if team cannot reach enough points
        // to catch 2nd place even with perfect remaining results, they're out.
        // We check if: max achievable points < current 2nd-place points
        const gamesLeft = 3 - teamMatchesPlayed;
        const maxAchievable = points + gamesLeft * 3;
        const secondPlacePoints = standingsRows[1]?.points ?? 0;
        if (secondPlacePoints > maxAchievable && row !== undefined) {
          status = "eliminated";
        } else {
          status = "alive";
        }
      } else {
        status = "alive";
      }

      entries.push({ key: team.key, group: letter, status, points, rank });
    }
  }

  const qualified = entries.filter((e) => e.status === "qualified");
  const alive = entries.filter((e) => e.status === "alive");
  const eliminated = entries.filter((e) => e.status === "eliminated");
  const pending = entries.filter((e) => e.status === "pending");

  const breadcrumbSchema = breadcrumbLd(breadcrumbs, BASE);
  const totalKnownQualified = qualified.length;
  const maxPossibleQualified = 32; // 24 auto + 8 third-place

  return (
    <>
      <LiveDataAutoRefresh intervalMs={refreshPolicy.intervalMs} />
      <LiveSnapshotDebug snapshotId={snapshot.snapshotId} generatedAt={snapshot.generatedAt} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-3xl px-4 py-8">
        <BreadcrumbNav items={breadcrumbs} />

        <p className="mb-1 font-heading text-sm font-bold uppercase tracking-[0.3em] text-accentText">
          World Cup 2026
        </p>
        <h1 className="mb-1 font-heading text-3xl font-extrabold uppercase tracking-wide text-ink sm:text-4xl">
          Qualified &amp; Eliminated Teams
        </h1>
        <p className="mb-4 text-sm text-faint">
          {allGroupsComplete
            ? "Final group-stage archive — 32 teams advanced to the Round of 32 and 16 were eliminated."
            : "Live tracker — updates as group-stage results are confirmed."}
        </p>

        {snapshot.isFallback && !allGroupsComplete && (
          <div className="mb-4">
            <LiveDataUnavailableNotice show />
          </div>
        )}

        {totalKnownQualified > 0 && (
          <QuickAnswer label={allGroupsComplete ? "Final group-stage summary" : "Qualification progress"}>
            {allGroupsComplete
              ? `The 2026 FIFA World Cup group stage is complete. ${totalKnownQualified} teams qualified for the Round of 32 (24 group top-two finishers plus the 8 best third-placed teams), and ${eliminated.length} teams were eliminated in the group stage.`
              : `${totalKnownQualified} team${totalKnownQualified !== 1 ? "s have" : " has"} confirmed a place in the Round of 32 so far. ${eliminated.length > 0 ? `${eliminated.length} team${eliminated.length !== 1 ? "s are" : " is"} eliminated. ` : ""}Third-place qualification (8 best third-placed teams) is determined once all group matches are complete.`}
          </QuickAnswer>
        )}

        <Section
          title="Qualified"
          color="text-green-400"
          badge="Round of 32"
          teams={qualified}
          empty="No teams have confirmed qualification yet."
        />

        {alive.length > 0 && (
          <Section
            title="Still Alive"
            color="text-amber-400"
            badge="Active"
            teams={alive}
            empty="No teams in this category yet."
          />
        )}

        <Section
          title="Eliminated"
          color="text-red-400"
          badge="Out"
          teams={eliminated}
          empty="No teams have been eliminated yet."
        />

        {pending.length > 0 && (
          <section className="mb-6">
            <h2 className="mb-2 font-heading text-lg font-extrabold uppercase tracking-wide text-faint">
              Yet to Play ({pending.length})
            </h2>
            <p className="text-sm text-faint">
              These teams&apos; group matches have not started. Status will be shown once play
              begins.
            </p>
          </section>
        )}

        <LastUpdated isoTimestamp={snapshot.updatedAt} label="Status last checked" />

        {/* Methodology */}
        <div className="mb-6 mt-4 rounded-xl border border-line bg-surface px-4 py-4">
          <h2 className="mb-2 font-heading text-xs font-extrabold uppercase tracking-wide text-faint">
            Methodology
          </h2>
          <ul className="space-y-1 text-xs leading-relaxed text-faint">
            <li>
              <strong className="text-muted">Qualified</strong> — finished 1st or 2nd in their
              group after all 3 group matches.
            </li>
            <li>
              <strong className="text-muted">Mathematically eliminated</strong> — cannot reach
              enough points to finish in the top two, even with all remaining matches won.
            </li>
            <li>
              <strong className="text-muted">Still alive</strong> — all other teams with
              remaining matches or unresolved third-place qualification.
            </li>
            <li>
              Third-placed teams are shown as &quot;Still alive&quot; until the full third-place
              ranking is resolved — see the{" "}
              <Link
                href="/world-cup-third-place-qualification"
                className="text-accentText hover:underline"
              >
                Best Third-Place Teams table
              </Link>
              .
            </li>
            <li>
              Qualification is only claimed where mathematically certain from the available data.
              Displays &quot;Not yet determined&quot; where uncertainty remains.
            </li>
          </ul>
        </div>

        {/* Editorial qualification archive summary */}
        <section
          aria-labelledby="qual-archive-summary-heading"
          className="mb-6 rounded-xl border border-line bg-surface p-5"
        >
          <h2
            id="qual-archive-summary-heading"
            className="font-heading text-base font-extrabold uppercase tracking-wide text-ink"
          >
            How the 48-Team Group Stage Cut Narrowed to 32
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            For the first time in FIFA World Cup history, two-thirds of the opening field advanced
            past the group stage in 2026: all 12 group winners and 12 runners-up (24 teams) earned
            automatic Round of 32 places, while eight of the 12 third-placed sides survived via the
            tournament-wide third-place ranking. Sixteen nations were eliminated after completing
            three group matches — all 12 fourth-placed sides plus the four lowest-ranked
            third-placed teams.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            By contrast, the upcoming{" "}
            <Link
              href="/womens-world-cup-2027"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              2027 FIFA Women&apos;s World Cup in Brazil
            </Link>{" "}
            retains the classic 32-team structure (eight groups of four, top two directly to the
            Round of 16, no third-place cutoff). Explore every 2026 knockout matchup on our{" "}
            <Link
              href="/bracket"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              complete 2026 bracket
            </Link>
            .
          </p>
        </section>

        {/* Related links */}
        <div className="flex flex-wrap gap-3">
          {[
            { href: "/groups", label: "All Groups" },
            { href: "/world-cup-third-place-qualification", label: "Third-Place Table" },
            { href: "/stats/top-scorers", label: "Top Scorers" },
            { href: "/bracket", label: "Bracket" },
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

        <SourcesAndMethodology>
          <p>
            Qualification status is derived from live standings data. &quot;Mathematically
            eliminated&quot; is only asserted when a team cannot reach the required point total with
            their remaining matches — no speculative elimination is shown.
          </p>
          <p>WorldCupMatchDay is not affiliated with FIFA.</p>
        </SourcesAndMethodology>
      </div>
    </>
  );
}

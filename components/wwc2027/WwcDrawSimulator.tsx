"use client";

import { useEffect, useRef, useState } from "react";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import {
  OFFICIAL_DRAW_SEED,
  SIM_GROUP_LETTERS,
  generateDrawSeed,
  getOfficialWwcDraw,
  simulateKnockoutFromDraw,
  simulateWwcDraw,
  type DrawSimulationResult,
  type KnockoutMatchSim,
  type KnockoutSimulationResult,
  type SimTeam,
} from "@/lib/wwc2027/drawSimulator";
import { wwcCountryName } from "@/lib/wwc2027/i18n";
import { getWwcInteractiveCopy } from "@/lib/wwc2027/interactiveI18n";
import { localizedWwcHref } from "@/lib/wwc2027/multilingualSeo";

const SPOTLIGHT_KEYS = [
  { key: "brazil", fallback: "Brazil" },
  { key: "united-states", fallback: "USA" },
  { key: "spain", fallback: "Spain" },
  { key: "england", fallback: "England" },
  { key: "germany", fallback: "Germany" },
  { key: "japan", fallback: "Japan" },
  { key: "france", fallback: "France" },
  { key: "canada", fallback: "Canada" },
  { key: "sweden", fallback: "Sweden" },
  { key: "colombia", fallback: "Colombia" },
] as const;

export function WwcDrawSimulator() {
  const { lang } = useLang();
  const ui = getWwcInteractiveCopy(lang);
  const boardRef = useRef<HTMLDivElement | null>(null);

  const [simResult, setSimResult] = useState<DrawSimulationResult | null>(() =>
    getOfficialWwcDraw(),
  );
  const [revealedPots, setRevealedPots] = useState<number>(4); // 0..4
  const [highlightKey, setHighlightKey] = useState<string>("brazil");
  const [simCount, setSimCount] = useState<number>(0);
  const [copiedText, setCopiedText] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [knockout, setKnockout] = useState<KnockoutSimulationResult | null>(null);
  const [koRunIdx, setKoRunIdx] = useState<number>(0);

  // Restore reproducible what-if draw from ?seed=XXXXXX URL query on mount
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = params.get("seed");
      if (raw && /^\d{1,9}$/.test(raw)) {
        const parsed = Number(raw);
        if (Number.isFinite(parsed) && parsed > 0) {
          if (parsed === OFFICIAL_DRAW_SEED) {
            setSimResult(getOfficialWwcDraw());
            setRevealedPots(4);
            setSimCount(0);
          } else {
            setSimResult(simulateWwcDraw(parsed));
            setRevealedPots(4);
            setSimCount(1);
          }
        }
      }
    } catch {
      // Ignore restricted URL environments
    }
  }, []);

  const syncSeedUrl = (seed: number | null) => {
    try {
      const url = new URL(window.location.href);
      if (seed) {
        url.searchParams.set("seed", String(seed));
      } else {
        url.searchParams.delete("seed");
      }
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history errors
    }
  };

  const formatTeamName = (team: SimTeam) => {
    if (team.isPlaceholder) {
      return team.name.replace("Play-Off Winner", ui.simPlayoffWinnerPrefix);
    }
    if (team.key === "north-korea" && lang === "en") return "North Korea";
    if (team.key === "south-korea" && lang === "en") return "South Korea";
    if (team.key === "north-korea" && lang === "tr") return "Kuzey Kore";
    if (team.key === "south-korea" && lang === "tr") return "Güney Kore";
    return wwcCountryName(team.key, lang, team.name);
  };

  const drawPath = localizedWwcHref("/womens-world-cup-2027/draw", lang);

  const handleCopyText = async () => {
    if (!simResult || revealedPots < 4) return;
    const lines = simResult.groups.map(
      (g) =>
        `${ui.simGroupLabel(g.group)}: ${g.teams
          .map((t, idx) => `${g.group}${idx + 1} ${formatTeamName(t)} (#${t.rank})`)
          .join(", ")}`,
    );
    const shareUrl = simResult.isOfficial
      ? `https://www.worldcupmatchday.com${drawPath}`
      : `https://www.worldcupmatchday.com${drawPath}?seed=${simResult.seed}`;
    const heading = simResult.isOfficial
      ? "2027 FIFA Women's World Cup Brazil — Official Final Draw (Dec 11, 2026)"
      : `2027 FIFA Women's World Cup Brazil Draw (Seed ${simResult.seed})`;
    try {
      await navigator.clipboard.writeText(`${heading}\n${lines.join("\n")}\n${shareUrl}`);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleCopyLink = async () => {
    if (!simResult || revealedPots < 4) return;
    const shareUrl = simResult.isOfficial
      ? `https://www.worldcupmatchday.com${drawPath}`
      : `https://www.worldcupmatchday.com${drawPath}?seed=${simResult.seed}`;
    syncSeedUrl(simResult.isOfficial ? null : simResult.seed);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleDownloadCard = () => {
    if (!simResult || revealedPots < 4) return;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 675;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Dark broadcast slate background
      ctx.fillStyle = "#0a1628";
      ctx.fillRect(0, 0, 1200, 675);

      // Top red broadcast bar
      ctx.fillStyle = "#e8001c";
      ctx.fillRect(0, 0, 1200, 6);

      // Header
      ctx.fillStyle = "#34d399";
      ctx.font = "700 15px system-ui, -apple-system, sans-serif";
      ctx.fillText(
        simResult.isOfficial
          ? "2027 FIFA WOMEN'S WORLD CUP BRAZIL · OFFICIAL DEC 11 FINAL DRAW"
          : "2027 FIFA WOMEN'S WORLD CUP BRAZIL · INTERACTIVE DRAW SIMULATION",
        40,
        44,
      );

      ctx.fillStyle = "#f8fafc";
      ctx.font = "900 32px system-ui, -apple-system, sans-serif";
      ctx.fillText(
        simResult.isOfficial
          ? "OFFICIAL GROUPS A–H  ·  MAM RIO"
          : `GROUPS A–H  ·  SEED #${simResult.seed}`,
        40,
        82,
      );

      ctx.fillStyle = "#f87171";
      ctx.font = "700 15px system-ui, -apple-system, sans-serif";
      ctx.fillText(
        `TOUGHEST GROUP: GROUP ${simResult.toughestGroup} (${simResult.toughestPower} ELO)`,
        820,
        80,
      );

      // Draw 8 group boxes (4x2)
      const cardW = 268;
      const cardH = 240;
      const gapX = 16;
      const gapY = 18;
      const startX = 40;
      const startY = 110;

      simResult.groups.forEach((g, idx) => {
        const col = idx % 4;
        const row = Math.floor(idx / 4);
        const x = startX + col * (cardW + gapX);
        const y = startY + row * (cardH + gapY);
        const isTough = g.group === simResult.toughestGroup;

        ctx.fillStyle = "#111f36";
        ctx.fillRect(x, y, cardW, cardH);
        ctx.strokeStyle = isTough ? "#e8001c" : "#243652";
        ctx.lineWidth = isTough ? 2 : 1;
        ctx.strokeRect(x, y, cardW, cardH);

        ctx.fillStyle = isTough ? "#ff4d5e" : "#94a3b8";
        ctx.font = "800 15px system-ui, -apple-system, sans-serif";
        ctx.fillText(
          `GROUP ${g.group}${isTough ? "  ★ TOUGHEST" : ""}`,
          x + 14,
          y + 28,
        );

        ctx.strokeStyle = "#1e304d";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + 14, y + 38);
        ctx.lineTo(x + cardW - 14, y + 38);
        ctx.stroke();

        g.teams.forEach((team, tIdx) => {
          const ty = y + 72 + tIdx * 42;
          const odds = g.advancementOdds[team.key] ?? 0;
          ctx.fillStyle = "#64748b";
          ctx.font = "700 12px system-ui, -apple-system, sans-serif";
          ctx.fillText(simResult.isOfficial ? `${g.group}${tIdx + 1}` : `P${team.pot}`, x + 14, ty);

          ctx.fillStyle = "#f1f5f9";
          ctx.font = "700 15px system-ui, -apple-system, sans-serif";
          const label = formatTeamName(team);
          ctx.fillText(label.slice(0, 21), x + 40, ty);

          ctx.fillStyle = "#34d399";
          ctx.font = "700 13px system-ui, -apple-system, sans-serif";
          ctx.fillText(`${odds}%`, x + cardW - 48, ty);

          ctx.fillStyle = "#475569";
          ctx.font = "600 11px system-ui, -apple-system, sans-serif";
          ctx.fillText(`#${team.rank} · ${team.confed === "PLAYOFF" ? "PO" : team.confed}`, x + 40, ty + 15);
        });
      });

      // Footer
      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 14px system-ui, -apple-system, sans-serif";
      ctx.fillText(
        simResult.isOfficial
          ? `worldcupmatchday.com${drawPath}`
          : `worldcupmatchday.com${drawPath}?seed=${simResult.seed}`,
        40,
        646,
      );
      ctx.fillStyle = "#64748b";
      ctx.fillText("FIFA Confederation Rules Verified · 29 Confirmed Teams + 3 Play-Off Spots", 710, 646);

      const link = document.createElement("a");
      link.download = simResult.isOfficial
        ? "wwc2027-official-groups-a-h.png"
        : `wwc2027-draw-seed-${simResult.seed}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch {
      // Canvas unavailable
    }
  };

  const handleFullDraw = () => {
    const next = simulateWwcDraw(generateDrawSeed());
    setSimResult(next);
    setRevealedPots(4);
    setSimCount((c) => c + 1);
    setKnockout(null);
    syncSeedUrl(next.seed);
    if (typeof window !== "undefined" && window.innerWidth < 640 && boardRef.current) {
      boardRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleStepPot = () => {
    if (!simResult || revealedPots >= 4) {
      const next = simulateWwcDraw(generateDrawSeed());
      setSimResult(next);
      setRevealedPots(1);
      setSimCount((c) => c + 1);
      setKnockout(null);
      syncSeedUrl(next.seed);
    } else {
      setRevealedPots((p) => Math.min(4, p + 1));
    }
  };

  const handleRunKnockout = () => {
    if (!simResult || revealedPots < 4) return;
    const nextIdx = koRunIdx + 1;
    setKoRunIdx(nextIdx);
    setKnockout(simulateKnockoutFromDraw(simResult, simResult.seed * 17 + nextIdx * 97));
  };

  const handleReset = () => {
    setSimResult(getOfficialWwcDraw());
    setRevealedPots(4);
    setSimCount(0);
    setKnockout(null);
    syncSeedUrl(null);
  };

  const localizeKoLabel = (match: KnockoutMatchSim) => {
    if (match.id === "final") return ui.koRoundFinal;
    if (match.id === "3p") return ui.koRoundThird;
    return match.label;
  };

  const renderKoCard = (match: KnockoutMatchSim, highlight?: boolean) => (
    <div
      key={match.id}
      className={`rounded-md border px-3 py-2 text-xs ${
        highlight
          ? "border-accent bg-surfaceRaised"
          : "border-line bg-surface"
      }`}
    >
      <p className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
        {localizeKoLabel(match)}
      </p>
      <div className="mt-1.5 space-y-1">
        {[
          { team: match.home, goals: match.homeGoals, pens: match.penalties?.home, winPct: match.homeWinPct, won: match.winner.key === match.home.key },
          { team: match.away, goals: match.awayGoals, pens: match.penalties?.away, winPct: match.awayWinPct, won: match.winner.key === match.away.key },
        ].map((side) => (
          <div key={side.team.key} className="flex items-center justify-between gap-1.5">
            <span className="flex min-w-0 items-center gap-1.5">
              {side.team.code ? (
                <Flag code={side.team.code} width={15} height={10} />
              ) : (
                <span className="inline-flex h-2.5 w-3.5 shrink-0 items-center justify-center rounded-sm bg-surfaceSubtle font-heading text-[8px] font-bold text-faint">
                  PO
                </span>
              )}
              <span
                className={`truncate font-heading text-xs uppercase ${
                  side.won ? "font-black text-ink" : "font-medium text-muted"
                }`}
              >
                {formatTeamName(side.team)}
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-1.5 tabular-nums">
              <span className="font-heading text-[9px] font-semibold text-faint">
                {side.winPct}%
              </span>
              <span
                className={`font-heading text-xs ${
                  side.won ? "font-black text-accentText" : "font-semibold text-faint"
                }`}
              >
                {side.goals}
                {side.pens !== undefined ? ` (${side.pens})` : ""}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section
      id="draw-simulator"
      aria-labelledby="draw-simulator-heading"
      className="mt-8 overflow-hidden rounded-lg border border-lineStrong border-t-2 border-t-accent bg-surface"
    >
      <div className="border-b border-line bg-surfaceRaised px-5 py-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="wwc-emerald-text font-heading text-[11px] font-extrabold uppercase tracking-[0.18em]">
              {ui.simEyebrow}
            </p>
            <h2
              id="draw-simulator-heading"
              className="mt-1 font-heading text-xl font-black uppercase tracking-wide text-ink sm:text-2xl"
            >
              {ui.simHeading}
            </h2>
            <p className="mt-1 max-w-[70ch] text-xs leading-[1.6] text-muted sm:text-[13px]">
              {ui.simLead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="wwc-sim-full-btn"
              onClick={handleFullDraw}
              className="rounded-md bg-accent px-4 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
            >
              {simResult && revealedPots === 4 ? ui.simBtnRedraw : ui.simBtnFull}
            </button>
            <button
              type="button"
              data-testid="wwc-sim-step-btn"
              onClick={handleStepPot}
              className="rounded-md border border-lineStrong bg-surface px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
            >
              {revealedPots > 0 && revealedPots < 4
                ? ui.simBtnNextPot(revealedPots + 1)
                : ui.simBtnStep}
            </button>
            {simResult && revealedPots === 4 ? (
              <>
                <button
                  type="button"
                  data-testid="wwc-sim-copy-link-btn"
                  onClick={handleCopyLink}
                  className="rounded-md border border-lineStrong bg-surface px-3 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
                >
                  {copiedLink ? ui.simBtnLinkCopied : ui.simBtnCopyLink}
                </button>
                <button
                  type="button"
                  data-testid="wwc-sim-download-btn"
                  onClick={handleDownloadCard}
                  className="rounded-md border border-lineStrong bg-surface px-3 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
                >
                  {ui.simBtnDownloadCard}
                </button>
                <button
                  type="button"
                  data-testid="wwc-sim-copy-btn"
                  onClick={handleCopyText}
                  className="rounded-md border border-line bg-surface px-3 py-2 font-heading text-xs font-bold uppercase tracking-wider text-muted transition hover:border-lineStrong hover:text-ink"
                >
                  {copiedText ? ui.simBtnCopied : ui.simBtnCopyText}
                </button>
              </>
            ) : null}
            {simResult && (!simResult.isOfficial || revealedPots < 4 || knockout !== null) ? (
              <button
                type="button"
                data-testid="wwc-sim-reset-btn"
                onClick={handleReset}
                className="px-2 py-2 font-heading text-xs font-bold uppercase tracking-wider text-muted hover:text-ink"
              >
                {ui.simBtnReset}
              </button>
            ) : null}
          </div>
        </div>

        {/* Team spotlight filter */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
          <span className="me-1 font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
            {ui.simTrackTeam}
          </span>
          {SPOTLIGHT_KEYS.map((item) => {
            const active = highlightKey === item.key;
            const label =
              item.key === "united-states" && lang === "en"
                ? "USA"
                : wwcCountryName(item.key, lang, item.fallback);
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setHighlightKey(item.key)}
                className={`rounded border px-2 py-0.5 font-heading text-[11px] font-bold uppercase tracking-wide transition ${
                  active
                    ? "border-accent bg-accent text-onAccent"
                    : "border-line bg-surface text-muted hover:border-lineStrong hover:text-ink"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Simulated 8-Group Grid */}
      <div ref={boardRef} className="p-4 sm:p-5">
        {simResult && revealedPots === 4 ? (
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-surfaceRaised px-3.5 py-2.5 text-xs">
            <span className="font-semibold text-muted">
              {ui.simVerifiedBanner(simCount, simResult.seed)}
            </span>
            <span className="font-heading font-extrabold uppercase tracking-wider text-accentText">
              {ui.simToughestBanner(simResult.toughestGroup, simResult.toughestPower)}
            </span>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SIM_GROUP_LETTERS.map((letter, gIdx) => {
            const simGroup = simResult?.groups[gIdx];
            const visibleTeams = simGroup ? simGroup.teams.slice(0, revealedPots) : [];
            const hasTracked = visibleTeams.some((t) => t.key === highlightKey);
            const isToughest = simResult && revealedPots === 4 && simResult.toughestGroup === letter;

            return (
              <div
                key={letter}
                data-testid={`sim-group-${letter}`}
                className={`rounded-lg border bg-surface p-3 transition ${
                  hasTracked
                    ? "border-accent"
                    : letter === "A"
                      ? "border-lineStrong"
                      : "border-line"
                }`}
              >
                <div className="flex items-center justify-between border-b border-line pb-1.5">
                  <p className="font-heading text-xs font-extrabold uppercase tracking-wider text-accentText">
                    {ui.simGroupLabel(letter)}
                  </p>
                  {isToughest ? (
                    <span className="font-heading text-[9px] font-extrabold uppercase tracking-wider text-accentText">
                      {ui.simToughestBadge}
                    </span>
                  ) : simResult && revealedPots === 4 ? (
                    <span className="font-heading text-[9px] font-bold uppercase tracking-wider text-faint">
                      {ui.simAdvOddsLabel}
                    </span>
                  ) : null}
                </div>

                <ol className="mt-2 space-y-1.5 text-xs">
                  {[0, 1, 2, 3].map((slotIdx) => {
                    const team = visibleTeams[slotIdx];
                    const isOfficialBrazil = !simResult && letter === "A" && slotIdx === 0;

                    if (isOfficialBrazil) {
                      return (
                        <li key={slotIdx} className="flex items-center gap-1.5">
                          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-surfaceRaised font-heading text-[10px] font-bold text-faint">
                            A1
                          </span>
                          <span className="inline-flex min-w-0 items-center gap-1.5 font-heading font-extrabold uppercase text-ink">
                            <Flag code="br" width={16} height={11} />
                            <span className="truncate">{wwcCountryName("brazil", lang, "Brazil")}</span>
                          </span>
                          <span
                            className="ms-auto shrink-0 font-heading text-[10px] font-bold text-faint tabular-nums"
                          >
                            FIFA #7
                          </span>
                        </li>
                      );
                    }

                    if (!team) {
                      return (
                        <li key={slotIdx} className="flex items-center gap-1.5">
                          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-surfaceRaised font-heading text-[10px] font-bold text-faint">
                            {letter}
                            {slotIdx + 1}
                          </span>
                          <span className="text-[11px] text-faint">{ui.simPotSlot(slotIdx + 1)}</span>
                        </li>
                      );
                    }

                    const isTracked = team.key === highlightKey;
                    const odds = simGroup?.advancementOdds[team.key];
                    return (
                      <li
                        key={team.key}
                        className={`rounded px-1.5 py-1 ${isTracked ? "bg-surfaceRaised" : ""}`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <div className="flex min-w-0 items-center gap-1.5">
                            <span className="inline-flex h-4 w-5 shrink-0 items-center justify-center rounded bg-surfaceSubtle font-heading text-[9px] font-bold text-faint tabular-nums">
                              {letter}
                              {slotIdx + 1}
                            </span>
                            {team.code ? (
                              <Flag code={team.code} width={16} height={11} />
                            ) : (
                              <span className="inline-flex h-3 w-4 shrink-0 items-center justify-center rounded-sm bg-surfaceSubtle font-heading text-[8px] font-bold text-faint">
                                PO
                              </span>
                            )}
                            <span
                              className={`truncate font-heading text-xs uppercase ${
                                isTracked ? "font-black text-accentText" : "font-bold text-ink"
                              }`}
                            >
                              {formatTeamName(team)}
                            </span>
                          </div>

                          <div className="flex shrink-0 items-center gap-1.5 tabular-nums">
                            <span className="font-heading text-[9px] font-bold text-faint">
                              #{team.rank}
                            </span>
                            {revealedPots === 4 && odds !== undefined ? (
                              <span className="wwc-emerald-text min-w-[2.1rem] text-end font-heading text-[10px] font-extrabold">
                                {odds}%
                              </span>
                            ) : (
                              <span className="font-heading text-[9px] font-bold uppercase text-faint">
                                P{team.pot}
                              </span>
                            )}
                          </div>
                        </div>

                        {revealedPots === 4 && odds !== undefined ? (
                          <div className="mt-1 h-1 overflow-hidden rounded-sm bg-surfaceSubtle" aria-hidden="true">
                            <div
                              className="wwc-progress-fill h-full"
                              style={{ width: `${odds}%` }}
                            />
                          </div>
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
              </div>
            );
          })}
        </div>

        {/* Knockout Bracket Simulator CTA & Stage */}
        {simResult && revealedPots === 4 ? (
          <div className="mt-5 border-t border-line pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                data-testid="wwc-sim-ko-btn"
                onClick={handleRunKnockout}
                className="rounded-md border border-accent bg-surfaceRaised px-4 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-accentText transition hover:bg-accent hover:text-onAccent"
              >
                {knockout ? ui.koBtnRerun : ui.koBtnRun}
              </button>
              {knockout ? (
                <button
                  type="button"
                  onClick={() => setKnockout(null)}
                  className="font-heading text-xs font-bold uppercase tracking-wider text-muted hover:text-ink"
                >
                  {ui.koBtnHide}
                </button>
              ) : null}
            </div>

            {knockout ? (
              <div data-testid="wwc-sim-ko-bracket" className="mt-4 space-y-4">
                {/* Podium summary strip */}
                <div className="grid gap-2.5 sm:grid-cols-3">
                  <div className="rounded-lg border border-accent bg-surfaceRaised px-4 py-3">
                    <p className="font-heading text-[10px] font-extrabold uppercase tracking-[0.16em] text-accentText">
                      {ui.koChampionLabel}
                    </p>
                    <p className="mt-1 flex items-center gap-2 font-heading text-lg font-black uppercase text-ink">
                      {knockout.champion.code ? <Flag code={knockout.champion.code} width={22} height={15} /> : null}
                      <span>{formatTeamName(knockout.champion)}</span>
                    </p>
                  </div>
                  <div className="rounded-lg border border-line bg-surfaceRaised px-4 py-3">
                    <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
                      {ui.koRunnerUpLabel}
                    </p>
                    <p className="mt-1 flex items-center gap-2 font-heading text-base font-extrabold uppercase text-ink">
                      {knockout.runnerUp.code ? <Flag code={knockout.runnerUp.code} width={20} height={14} /> : null}
                      <span>{formatTeamName(knockout.runnerUp)}</span>
                    </p>
                  </div>
                  <div className="rounded-lg border border-line bg-surfaceRaised px-4 py-3">
                    <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
                      {ui.koThirdPlaceLabel}
                    </p>
                    <p className="mt-1 flex items-center gap-2 font-heading text-base font-extrabold uppercase text-ink">
                      {knockout.thirdPlaceWinner.code ? (
                        <Flag code={knockout.thirdPlaceWinner.code} width={20} height={14} />
                      ) : null}
                      <span>{formatTeamName(knockout.thirdPlaceWinner)}</span>
                    </p>
                  </div>
                </div>

                {/* Knockout rounds grid */}
                <div className="grid gap-3 md:grid-cols-4">
                  <div className="space-y-2">
                    <p className="font-heading text-[11px] font-extrabold uppercase tracking-wider text-faint">
                      {ui.koRoundR16}
                    </p>
                    {knockout.r16.map((m) => renderKoCard(m))}
                  </div>
                  <div className="space-y-2">
                    <p className="font-heading text-[11px] font-extrabold uppercase tracking-wider text-faint">
                      {ui.koRoundQF}
                    </p>
                    {knockout.qf.map((m) => renderKoCard(m))}
                  </div>
                  <div className="space-y-2">
                    <p className="font-heading text-[11px] font-extrabold uppercase tracking-wider text-faint">
                      {ui.koRoundSF}
                    </p>
                    {knockout.sf.map((m) => renderKoCard(m))}
                  </div>
                  <div className="space-y-2">
                    <p className="font-heading text-[11px] font-extrabold uppercase tracking-wider text-accentText">
                      {ui.koRoundFinal}
                    </p>
                    {renderKoCard(knockout.final, true)}
                    <p className="pt-2 font-heading text-[11px] font-extrabold uppercase tracking-wider text-faint">
                      {ui.koRoundThird}
                    </p>
                    {renderKoCard(knockout.thirdPlace)}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        <p className="mt-3 text-[11px] text-faint">{ui.simFootnote}</p>
      </div>
    </section>
  );
}

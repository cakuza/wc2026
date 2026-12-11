"use client";

import { useEffect, useMemo, useState } from "react";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import {
  buildDefaultBracketState,
  deserializeBracketState,
  getBracketPredictorCopy,
  resolveBracketTree,
  serializeBracketState,
  toggleGroupSlotPick,
  type BracketPredictorState,
  type ResolvedPredictorMatch,
} from "@/lib/wwc2027/bracketPredictor";
import { getOfficialWwcDraw, type SimTeam } from "@/lib/wwc2027/drawSimulator";
import {
  formatScheduleDate,
  localizeBrazilCity,
} from "@/lib/wwc2027/groupsScheduleData";
import { wwcCountryName } from "@/lib/wwc2027/i18n";
import { getWwcInteractiveCopy } from "@/lib/wwc2027/interactiveI18n";
import { localizedWwcHref } from "@/lib/wwc2027/multilingualSeo";

export function WwcBracketPredictor() {
  const { lang } = useLang();
  const bp = getBracketPredictorCopy(lang);
  const ui = getWwcInteractiveCopy(lang);
  const officialDraw = useMemo(() => getOfficialWwcDraw(), []);

  const [state, setState] = useState<BracketPredictorState>(() =>
    buildDefaultBracketState(),
  );
  const [showGroupPicker, setShowGroupPicker] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<boolean>(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const restored = deserializeBracketState(params.get("bp"));
      if (restored) {
        setState(restored);
      }
    } catch {
      // Ignore restricted URL environments
    }
  }, []);

  const tree = useMemo(() => resolveBracketTree(state), [state]);
  const groupsPath = localizedWwcHref("/womens-world-cup-2027/groups", lang);

  const formatTeam = (team: SimTeam) => {
    if (team.isPlaceholder) {
      return team.name.replace("Play-Off Winner", ui.simPlayoffWinnerPrefix);
    }
    if (team.key === "north-korea" && lang === "en") return "North Korea";
    if (team.key === "south-korea" && lang === "en") return "South Korea";
    if (team.key === "north-korea" && lang === "tr") return "Kuzey Kore";
    if (team.key === "south-korea" && lang === "tr") return "Güney Kore";
    return wwcCountryName(team.key, lang, team.name);
  };

  const syncUrlParam = (nextState: BracketPredictorState, clear?: boolean) => {
    try {
      const url = new URL(window.location.href);
      if (clear) {
        url.searchParams.delete("bp");
      } else {
        url.searchParams.set("bp", serializeBracketState(nextState));
      }
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history errors
    }
  };

  const handleGroupTeamClick = (
    groupLetter: (typeof officialDraw.groups)[number]["group"],
    slotIdx: 0 | 1 | 2 | 3,
  ) => {
    setState((prev) => {
      const nextGroupPicks = {
        ...prev.groupPicks,
        [groupLetter]: toggleGroupSlotPick(prev.groupPicks[groupLetter], slotIdx),
      };
      const next = { ...prev, groupPicks: nextGroupPicks };
      syncUrlParam(next);
      return next;
    });
  };

  const handlePickMatchWinner = (matchNumber: number, side: 0 | 1) => {
    setState((prev) => {
      const next = {
        ...prev,
        koChoices: {
          ...prev.koChoices,
          [matchNumber]: (side === 0 ? "0" : "1") as "0" | "1",
        },
      };
      syncUrlParam(next);
      return next;
    });
  };

  const handleReset = () => {
    const fresh = buildDefaultBracketState();
    setState(fresh);
    syncUrlParam(fresh, true);
  };

  const buildShareUrl = () => {
    const code = serializeBracketState(state);
    return `https://www.worldcupmatchday.com${groupsPath}?bp=${code}#bracket-predictor`;
  };

  const handleCopyLink = async () => {
    syncUrlParam(state);
    try {
      await navigator.clipboard.writeText(buildShareUrl());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleCopyText = async () => {
    const sf1 = `${formatTeam(tree.leftSf.home)} vs ${formatTeam(tree.leftSf.away)} → ${formatTeam(tree.leftSf.winner)}`;
    const sf2 = `${formatTeam(tree.rightSf.home)} vs ${formatTeam(tree.rightSf.away)} → ${formatTeam(tree.rightSf.winner)}`;
    const fin = `${formatTeam(tree.finalMatch.home)} vs ${formatTeam(tree.finalMatch.away)} → 🏆 ${formatTeam(tree.champion)}`;
    const summary = [
      `2027 FIFA Women's World Cup Brazil — Knockout Bracket Prediction`,
      `SF1 (#61): ${sf1}`,
      `SF2 (#62): ${sf2}`,
      `3rd (#63): ${formatTeam(tree.bronze)}`,
      `Final (#64 · Maracanã): ${fin}`,
      buildShareUrl(),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleDownloadPng = () => {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 675;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#0a1628";
      ctx.fillRect(0, 0, 1200, 675);

      ctx.fillStyle = "#e8001c";
      ctx.fillRect(0, 0, 1200, 6);

      ctx.fillStyle = "#34d399";
      ctx.font = "700 14px system-ui, -apple-system, sans-serif";
      ctx.fillText(
        "2027 FIFA WOMEN'S WORLD CUP BRAZIL · KNOCKOUT BRACKET PREDICTION",
        38,
        40,
      );

      ctx.fillStyle = "#f8fafc";
      ctx.font = "900 28px system-ui, -apple-system, sans-serif";
      ctx.fillText(
        `CHAMPION: ${formatTeam(tree.champion).toUpperCase()}`,
        38,
        76,
      );

      ctx.fillStyle = "#94a3b8";
      ctx.font = "700 14px system-ui, -apple-system, sans-serif";
      ctx.fillText(
        `FINALIST: ${formatTeam(tree.runnerUp)}   ·   3RD PLACE: ${formatTeam(tree.bronze)}`,
        620,
        74,
      );

      const drawBox = (
        m: ResolvedPredictorMatch,
        x: number,
        y: number,
        w: number,
        h: number,
        highlightFinal?: boolean,
      ) => {
        ctx.fillStyle = highlightFinal ? "#172554" : "#111f36";
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = highlightFinal ? "#34d399" : "#243652";
        ctx.lineWidth = highlightFinal ? 2 : 1;
        ctx.strokeRect(x, y, w, h);

        ctx.fillStyle = "#64748b";
        ctx.font = "700 10px system-ui, -apple-system, sans-serif";
        ctx.fillText(
          `#${m.spec.matchNumber} · ${formatScheduleDate(m.spec.dateIso, undefined, "en")} · ${m.spec.city}`,
          x + 10,
          y + 16,
        );

        [m.home, m.away].forEach((tm, idx) => {
          const isWin = m.winnerSide === idx;
          const ty = y + 36 + idx * 20;
          ctx.fillStyle = isWin ? "#34d399" : "#cbd5e1";
          ctx.font = `${isWin ? "800" : "600"} 13px system-ui, -apple-system, sans-serif`;
          const prefix = isWin ? "▶ " : "   ";
          ctx.fillText(`${prefix}${formatTeam(tm).slice(0, 18)}`, x + 8, ty);
        });
      };

      // Left R16 (x=38), Left QF (x=242), Left SF (x=446)
      tree.leftR16.forEach((m, i) => drawBox(m, 38, 106 + i * 126, 188, 70));
      tree.leftQf.forEach((m, i) => drawBox(m, 242, 169 + i * 252, 188, 70));
      drawBox(tree.leftSf, 446, 200, 150, 74);

      // Right SF (x=604), Right QF (x=770), Right R16 (x=974)
      drawBox(tree.rightSf, 604, 200, 150, 74);
      tree.rightQf.forEach((m, i) => drawBox(m, 770, 169 + i * 252, 188, 70));
      tree.rightR16.forEach((m, i) => drawBox(m, 974, 106 + i * 126, 188, 70));

      // Final (#64) & 3rd Place (#63) center podium
      drawBox(tree.finalMatch, 460, 326, 280, 82, true);
      drawBox(tree.thirdPlace, 460, 434, 280, 74, false);

      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 13px system-ui, -apple-system, sans-serif";
      ctx.fillText(`worldcupmatchday.com${groupsPath}#bracket-predictor`, 38, 646);
      ctx.fillStyle = "#64748b";
      ctx.fillText("Official FIFA Brazil 2027 Knockout Bracket (Matches 49–64)", 780, 646);

      const a = document.createElement("a");
      a.download = `wwc2027-bracket-${tree.champion.key}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    } catch {
      // Canvas unavailable
    }
  };

  const renderMatchCard = (m: ResolvedPredictorMatch, isFinal?: boolean) => {
    const dateLabel = formatScheduleDate(m.spec.dateIso, undefined, lang);
    const cityLabel = localizeBrazilCity(m.spec.city, lang);

    return (
      <div
        key={m.spec.matchNumber}
        className={`overflow-hidden rounded-lg border bg-surface ${
          isFinal ? "border-accent shadow-sm" : "border-line"
        }`}
      >
        <div className="flex items-center justify-between gap-1.5 border-b border-line/70 bg-surfaceRaised px-2.5 py-1.5 text-[10px]">
          <span className="font-heading font-extrabold uppercase tracking-wider text-accentText tabular-nums">
            #{m.spec.matchNumber} · {dateLabel}
          </span>
          <span className="truncate text-faint">{cityLabel}</span>
        </div>

        <div className="divide-y divide-line/50">
          {([m.home, m.away] as const).map((team, sideIdx) => {
            const side = sideIdx as 0 | 1;
            const isWinner = m.winnerSide === side;
            const codeLabel = side === 0 ? m.spec.homeCode : m.spec.awayCode;
            return (
              <button
                key={`${m.spec.matchNumber}-${side}-${team.key}`}
                type="button"
                aria-pressed={isWinner}
                onClick={() => handlePickMatchWinner(m.spec.matchNumber, side)}
                className={`flex w-full items-center justify-between gap-2 px-2.5 py-2 text-start text-xs transition ${
                  isWinner
                    ? "bg-accent/10 font-bold text-ink"
                    : "text-muted hover:bg-hover hover:text-ink"
                }`}
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <span
                    dir="ltr"
                    className="inline-flex w-7 shrink-0 items-center justify-center rounded bg-surfaceRaised px-1 py-0.5 font-heading text-[9px] font-extrabold text-faint tabular-nums"
                  >
                    {codeLabel}
                  </span>
                  {team.code ? (
                    <Flag code={team.code} width={16} height={11} className="shrink-0" />
                  ) : (
                    <span className="inline-flex h-3.5 w-4 shrink-0 items-center justify-center rounded-sm bg-surfaceSubtle font-heading text-[8px] font-bold text-faint">
                      PO
                    </span>
                  )}
                  <span className="truncate font-heading text-xs font-extrabold uppercase">
                    {formatTeam(team)}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`shrink-0 font-heading text-[11px] font-black ${
                    isWinner ? "wwc-emerald-text" : "text-faint/40"
                  }`}
                >
                  {isWinner ? "✓" : "○"}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section
      id="bracket-predictor"
      aria-labelledby="wwc-bracket-predictor-heading"
      className="mt-10 scroll-mt-24 overflow-hidden rounded-xl border border-lineStrong border-t-2 border-t-accent bg-surface"
    >
      {/* Header + Predicted Champion Banner */}
      <div className="border-b border-line bg-surfaceRaised/70 p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
              {bp.eyebrow}
            </p>
            <h2
              id="wwc-bracket-predictor-heading"
              className="mt-1.5 font-heading text-2xl font-black uppercase tracking-wide text-ink sm:text-3xl"
            >
              {bp.heading}
            </h2>
            <p className="mt-1.5 text-sm leading-[1.6] text-muted">{bp.lead}</p>
          </div>

          {/* Live Predicted Champion Podium Card */}
          <div className="shrink-0 rounded-lg border border-accent/50 bg-surface px-4 py-3">
            <p className="font-heading text-[10px] font-extrabold uppercase tracking-[0.16em] text-accentText">
              ★ {bp.championLabel}
            </p>
            <div className="mt-1 flex items-center gap-2.5">
              {tree.champion.code ? (
                <Flag code={tree.champion.code} width={28} height={19} />
              ) : null}
              <span className="font-heading text-xl font-black uppercase text-ink sm:text-2xl">
                {formatTeam(tree.champion)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-muted">
              {bp.runnerUpLabel}: <strong className="text-ink">{formatTeam(tree.runnerUp)}</strong>
              {" · "}
              {bp.thirdPlaceLabel}: <strong className="text-ink">{formatTeam(tree.bronze)}</strong>
            </p>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-expanded={showGroupPicker}
            onClick={() => setShowGroupPicker((v) => !v)}
            className="rounded-md border border-lineStrong bg-surface px-3 py-1.5 font-heading text-xs font-extrabold uppercase tracking-wider text-ink transition hover:border-accent"
          >
            {showGroupPicker ? bp.toggleStep1Hide : bp.toggleStep1Show}
          </button>
          <button
            type="button"
            onClick={handleCopyLink}
            className="rounded-md bg-accent px-3 py-1.5 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
          >
            {copiedLink ? bp.btnCopiedLink : bp.btnCopyLink}
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            className="rounded-md border border-lineStrong bg-surface px-3 py-1.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
          >
            {bp.btnDownloadPng}
          </button>
          <button
            type="button"
            onClick={handleCopyText}
            className="rounded-md border border-line bg-surface px-3 py-1.5 font-heading text-xs font-bold uppercase tracking-wider text-muted transition hover:border-lineStrong hover:text-ink"
          >
            {copiedText ? bp.btnCopiedText : bp.btnCopyText}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="ms-auto font-heading text-xs font-bold uppercase tracking-wider text-accentText hover:underline"
          >
            {bp.btnReset}
          </button>
        </div>
      </div>

      {/* Collapsible Step 1: Group A–H 1st & 2nd Place Selector */}
      {showGroupPicker && (
        <div className="border-b border-line bg-canvas/50 p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-ink">
              {bp.step1Title}
            </h3>
            <p className="text-xs text-muted">{bp.step1Hint}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {officialDraw.groups.map((grp) => {
              const [firstIdx, secondIdx] = state.groupPicks[grp.group];
              return (
                <div
                  key={grp.group}
                  className="rounded-lg border border-line bg-surface p-2.5"
                >
                  <p className="mb-1.5 border-b border-line pb-1 font-heading text-xs font-extrabold uppercase tracking-wider text-accentText">
                    {ui.simGroupLabel(grp.group)}
                  </p>
                  <div className="space-y-1">
                    {grp.teams.map((tm, idx) => {
                      const slot = idx as 0 | 1 | 2 | 3;
                      const is1st = slot === firstIdx;
                      const is2nd = slot === secondIdx;
                      return (
                        <button
                          key={tm.key}
                          type="button"
                          aria-pressed={is1st || is2nd}
                          onClick={() => handleGroupTeamClick(grp.group, slot)}
                          className={`flex w-full items-center justify-between gap-1.5 rounded px-2 py-1 text-start text-xs transition ${
                            is1st
                              ? "bg-accent text-onAccent font-extrabold"
                              : is2nd
                                ? "border border-accent/60 bg-accent/10 font-bold text-ink"
                                : "text-muted hover:bg-hover hover:text-ink"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-1.5">
                            {tm.code ? (
                              <Flag code={tm.code} width={15} height={10} className="shrink-0" />
                            ) : (
                              <span className="font-heading text-[9px] font-bold">PO</span>
                            )}
                            <span className="truncate font-heading uppercase">
                              {formatTeam(tm)}
                            </span>
                          </span>
                          {is1st ? (
                            <span className="shrink-0 font-heading text-[10px] font-black uppercase">
                              {bp.badge1st}
                            </span>
                          ) : is2nd ? (
                            <span className="shrink-0 font-heading text-[10px] font-extrabold uppercase text-accentText">
                              {bp.badge2nd}
                            </span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 2: Interactive 16-Match Knockout Tree */}
      <div className="p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-ink">
            {bp.step2Title}
          </h3>
          <p className="text-xs text-muted">{bp.step2Hint}</p>
        </div>

        <div className="space-y-6">
          {/* Left Half of Bracket (#49, #50, #53, #54 -> #57, #58 -> #61) */}
          <div className="rounded-lg border border-line bg-canvas/40 p-3.5 sm:p-4">
            <p className="mb-3 font-heading text-xs font-extrabold uppercase tracking-[0.15em] text-accentText">
              {bp.leftPathHeading}
            </p>
            <div className="grid gap-3 md:grid-cols-3 md:items-center">
              <div className="space-y-2.5">
                <p className="font-heading text-[10px] font-bold uppercase tracking-widest text-faint">
                  {bp.colR16}
                </p>
                {tree.leftR16.map((m) => renderMatchCard(m))}
              </div>
              <div className="space-y-4">
                <p className="font-heading text-[10px] font-bold uppercase tracking-widest text-faint">
                  {bp.colQf}
                </p>
                {tree.leftQf.map((m) => renderMatchCard(m))}
              </div>
              <div className="space-y-2.5">
                <p className="font-heading text-[10px] font-bold uppercase tracking-widest text-faint">
                  {bp.colSf}
                </p>
                {renderMatchCard(tree.leftSf)}
              </div>
            </div>
          </div>

          {/* Right Half of Bracket (#51, #52, #55, #56 -> #59, #60 -> #62) */}
          <div className="rounded-lg border border-line bg-canvas/40 p-3.5 sm:p-4">
            <p className="mb-3 font-heading text-xs font-extrabold uppercase tracking-[0.15em] text-accentText">
              {bp.rightPathHeading}
            </p>
            <div className="grid gap-3 md:grid-cols-3 md:items-center">
              <div className="space-y-2.5">
                <p className="font-heading text-[10px] font-bold uppercase tracking-widest text-faint">
                  {bp.colR16}
                </p>
                {tree.rightR16.map((m) => renderMatchCard(m))}
              </div>
              <div className="space-y-4">
                <p className="font-heading text-[10px] font-bold uppercase tracking-widest text-faint">
                  {bp.colQf}
                </p>
                {tree.rightQf.map((m) => renderMatchCard(m))}
              </div>
              <div className="space-y-2.5">
                <p className="font-heading text-[10px] font-bold uppercase tracking-widest text-faint">
                  {bp.colSf}
                </p>
                {renderMatchCard(tree.rightSf)}
              </div>
            </div>
          </div>

          {/* Finals Weekend (#63 Third Place & #64 World Cup Final) */}
          <div className="rounded-lg border border-lineStrong bg-surfaceRaised/60 p-4">
            <p className="mb-3 font-heading text-xs font-extrabold uppercase tracking-[0.15em] text-ink">
              {bp.finalsHeading}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>{renderMatchCard(tree.finalMatch, true)}</div>
              <div>{renderMatchCard(tree.thirdPlace, false)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

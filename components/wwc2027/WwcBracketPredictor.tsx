"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import { trackWcmdEvent } from "@/components/VercelTelemetry";
import {
  PLAYOFF_PATHS,
  buildDefaultBracketState,
  deserializeBracketState,
  getBracketPredictorCopy,
  getPlayoffTeamLocalizedName,
  isBracketModified,
  pruneStaleKnockoutPicks,
  resolveBracketTree,
  serializeBracketState,
  setGroupSlotRank,
  type BracketPredictorState,
  type PlayoffPathId,
  type ResolvedPredictorMatch,
} from "@/lib/wwc2027/bracketPredictor";
import { SIM_GROUP_LETTERS, type SimGroupLetter, type SimTeam } from "@/lib/wwc2027/drawSimulator";
import {
  formatScheduleDate,
  localizeBrazilCity,
} from "@/lib/wwc2027/groupsScheduleData";
import { wwcCountryName } from "@/lib/wwc2027/i18n";
import { getWwcInteractiveCopy } from "@/lib/wwc2027/interactiveI18n";
import { localizedWwcHref } from "@/lib/wwc2027/multilingualSeo";

type MobileRoundFilter = "all" | "r16" | "qf" | "finals";

const GROUP_R16_TARGETS: Record<SimGroupLetter, readonly [number, number]> = {
  A: [49, 51],
  B: [51, 49],
  C: [50, 52],
  D: [52, 50],
  E: [53, 55],
  F: [55, 53],
  G: [54, 56],
  H: [56, 54],
};

function loadFlagImage(code: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    const timer = window.setTimeout(() => resolve(null), 2200);
    img.onload = () => {
      window.clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      resolve(null);
    };
    img.src = `https://flagcdn.com/w160/${code}.png`;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(x, y, w, h, r);
  } else {
    ctx.rect(x, y, w, h);
  }
}

function fitCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let trimmed = text;
  while (trimmed.length > 2 && ctx.measureText(`${trimmed}…`).width > maxWidth) {
    trimmed = trimmed.slice(0, -1);
  }
  return `${trimmed}…`;
}

function drawTrophyIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale = 1,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const grad = ctx.createLinearGradient(0, -16, 0, 16);
  grad.addColorStop(0, "#fde68a");
  grad.addColorStop(0.5, "#f59e0b");
  grad.addColorStop(1, "#b45309");

  ctx.fillStyle = grad;
  ctx.strokeStyle = "#fef3c7";
  ctx.lineWidth = 1.2;

  ctx.beginPath();
  ctx.moveTo(-10, -13);
  ctx.lineTo(10, -13);
  ctx.quadraticCurveTo(9, 2, 0, 4);
  ctx.quadraticCurveTo(-9, 2, -10, -13);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "#fbbf24";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-10, -7, 4.5, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(10, -7, 4.5, -Math.PI * 0.5, Math.PI * 0.5);
  ctx.stroke();

  ctx.fillStyle = grad;
  ctx.fillRect(-2.5, 4, 5, 6);
  drawRoundedRect(ctx, -8, 10, 16, 4, 1.5);
  ctx.fill();

  ctx.restore();
}

export function WwcBracketPredictor() {
  const { lang } = useLang();
  const bp = getBracketPredictorCopy(lang);
  const ui = getWwcInteractiveCopy(lang);
  const localeForCase = lang === "tr" ? "tr-TR" : lang;
  const upper = (s: string) => s.toLocaleUpperCase(localeForCase);

  const [state, setState] = useState<BracketPredictorState>(() =>
    buildDefaultBracketState(),
  );
  const [showGroupPicker, setShowGroupPicker] = useState<boolean>(true);
  const [mobileActiveGroup, setMobileActiveGroup] = useState<SimGroupLetter>("A");
  const [lastUpdatedGroup, setLastUpdatedGroup] = useState<SimGroupLetter | null>(null);
  const [mobileRoundFilter, setMobileRoundFilter] = useState<MobileRoundFilter>("r16");
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [downloadingPng, setDownloadingPng] = useState<boolean>(false);
  const hasHydratedUrlRef = useRef<boolean>(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const restored = deserializeBracketState(params.get("bp"));
      if (restored) {
        setState(restored);
      }
    } catch {
      // Ignore restricted URL environments
    } finally {
      hasHydratedUrlRef.current = true;
    }
  }, []);

  useEffect(() => {
    if (!lastUpdatedGroup) return;
    const t = window.setTimeout(() => setLastUpdatedGroup(null), 2600);
    return () => window.clearTimeout(t);
  }, [lastUpdatedGroup]);

  const tree = useMemo(() => resolveBracketTree(state), [state]);
  const isModified = useMemo(() => isBracketModified(state), [state]);
  const bracketPath = localizedWwcHref("/womens-world-cup-2027/bracket", lang);

  // Sync URL query param purely inside useEffect whenever state changes post-hydration
  useEffect(() => {
    if (!hasHydratedUrlRef.current) return;
    try {
      const url = new URL(window.location.href);
      if (!isModified) {
        url.searchParams.delete("bp");
      } else {
        url.searchParams.set("bp", serializeBracketState(state));
      }
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history errors
    }
  }, [state, isModified]);

  const formatTeam = (team: SimTeam) => {
    const playoffLocalized = getPlayoffTeamLocalizedName(team.key, lang);
    if (playoffLocalized) return playoffLocalized;
    if (team.isPlaceholder) {
      return team.name.replace("Play-Off Winner", ui.simPlayoffWinnerPrefix);
    }
    if (team.key === "north-korea" && lang === "en") return "North Korea";
    if (team.key === "south-korea" && lang === "en") return "South Korea";
    if (team.key === "north-korea" && lang === "tr") return "Kuzey Kore";
    if (team.key === "south-korea" && lang === "tr") return "Güney Kore";
    return wwcCountryName(team.key, lang, team.name);
  };

  const formatFeederSeed = (rawCode: string): string => {
    if (rawCode.startsWith("W")) {
      return bp.feederWinnerCode(Number(rawCode.slice(1)));
    }
    if (rawCode.startsWith("L")) {
      return bp.feederLoserCode(Number(rawCode.slice(1)));
    }
    return rawCode;
  };

  const handlePickPlayoffWinner = (
    pathId: PlayoffPathId,
    optionIdx: 0 | 1,
    targetGroup: SimGroupLetter,
  ) => {
    setMobileActiveGroup(targetGroup);
    setLastUpdatedGroup(targetGroup);
    setState((prev) =>
      pruneStaleKnockoutPicks({
        ...prev,
        playoffChoices: {
          ...prev.playoffChoices,
          [pathId]: optionIdx,
        },
      }),
    );
  };

  const handleSetGroupPosition = (
    groupLetter: SimGroupLetter,
    slotIdx: 0 | 1 | 2 | 3,
    targetPos: 1 | 2,
  ) => {
    setLastUpdatedGroup(groupLetter);
    setState((prev) =>
      pruneStaleKnockoutPicks({
        ...prev,
        groupPicks: {
          ...prev.groupPicks,
          [groupLetter]: setGroupSlotRank(prev.groupPicks[groupLetter], slotIdx, targetPos),
        },
      }),
    );
  };

  const handleGroupTeamNameTap = (
    groupLetter: SimGroupLetter,
    slotIdx: 0 | 1 | 2 | 3,
  ) => {
    const [firstIdx, secondIdx] = state.groupPicks[groupLetter];
    if (slotIdx === firstIdx) return;
    if (slotIdx === secondIdx) {
      handleSetGroupPosition(groupLetter, slotIdx, 1);
      return;
    }
    handleSetGroupPosition(groupLetter, slotIdx, 2);
  };

  const handlePickMatchWinner = (matchNumber: number, teamKey: string) => {
    setState((prev) => {
      const currentKey = prev.koWinnerKeys[matchNumber] ?? null;
      // Per-match undo: tapping an already-locked custom pick reverts it to FIFA Rank auto
      const nextKey = currentKey === teamKey ? null : teamKey;
      return pruneStaleKnockoutPicks({
        ...prev,
        koWinnerKeys: {
          ...prev.koWinnerKeys,
          [matchNumber]: nextKey,
        },
      });
    });
  };

  const handleReset = () => {
    setLastUpdatedGroup(null);
    setState(buildDefaultBracketState());
  };

  const buildShareUrl = () => {
    const code = serializeBracketState(state);
    return `https://www.worldcupmatchday.com${bracketPath}?bp=${code}#bracket-predictor`;
  };

  const handleCopyLink = async () => {
    const shareUrl = buildShareUrl();
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      window.prompt(bp.btnCopyLink, shareUrl);
    }
    trackWcmdEvent("bracket_export", {
      action: "share_link",
      champion: tree.champion.key,
    });
  };

  const handleDownloadPng = async () => {
    if (downloadingPng) return;
    setDownloadingPng(true);
    try {
      const uniqueCodes = new Set<string>();
      Object.values(tree.matchesByNumber).forEach((m) => {
        if (m.home.code) uniqueCodes.add(m.home.code);
        if (m.away.code) uniqueCodes.add(m.away.code);
      });

      const flagEntries = await Promise.all(
        [...uniqueCodes].map(async (code) => [code, await loadFlagImage(code)] as const),
      );
      const flagMap = new Map<string, HTMLImageElement | null>(flagEntries);

      // 2x HiDPI Retina Canvas (2400x1350 physical pixels on a 1200x675 logical layout grid)
      const SCALE = 2;
      const LOGICAL_W = 1200;
      const LOGICAL_H = 675;
      const canvas = document.createElement("canvas");
      canvas.width = LOGICAL_W * SCALE;
      canvas.height = LOGICAL_H * SCALE;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(SCALE, SCALE);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      // 1. Rich Stadium Night Gradient + Brazil Emerald & Gold Spotlights
      const bgGrad = ctx.createLinearGradient(0, 0, LOGICAL_W, LOGICAL_H);
      bgGrad.addColorStop(0, "#051122");
      bgGrad.addColorStop(0.5, "#0a203b");
      bgGrad.addColorStop(1, "#051428");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      const goldGlow = ctx.createRadialGradient(600, 355, 18, 600, 355, 420);
      goldGlow.addColorStop(0, "rgba(251, 191, 36, 0.22)");
      goldGlow.addColorStop(0.55, "rgba(16, 185, 129, 0.11)");
      goldGlow.addColorStop(1, "rgba(5, 17, 34, 0)");
      ctx.fillStyle = goldGlow;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(600, 365, 178, 0, Math.PI * 2);
      ctx.stroke();

      // Top Brazil 2027 Tricolor Ribbon (Emerald -> Gold -> Crimson)
      const topBar = ctx.createLinearGradient(0, 0, LOGICAL_W, 0);
      topBar.addColorStop(0, "#10b981");
      topBar.addColorStop(0.5, "#fbbf24");
      topBar.addColorStop(1, "#e8001c");
      ctx.fillStyle = topBar;
      ctx.fillRect(0, 0, LOGICAL_W, 6);

      const drawFlagBadge = (
        team: SimTeam,
        fx: number,
        fy: number,
        fw: number,
        fh: number,
        dimmed = false,
      ) => {
        ctx.save();
        if (dimmed) ctx.globalAlpha = 0.78;
        const img = team.code ? flagMap.get(team.code) : null;
        drawRoundedRect(ctx, fx, fy, fw, fh, 3);
        if (img) {
          ctx.save();
          ctx.clip();
          ctx.drawImage(img, fx, fy, fw, fh);
          ctx.restore();
          ctx.strokeStyle = "rgba(255,255,255,0.28)";
          ctx.lineWidth = 0.85;
          ctx.stroke();
        } else {
          ctx.fillStyle = "#1e3a5f";
          ctx.fill();
          ctx.fillStyle = "#e2e8f0";
          ctx.font = `700 ${Math.max(8, Math.floor(fh * 0.6))}px system-ui, sans-serif`;
          ctx.fillText(upper((team.code ?? "PO").slice(0, 2)), fx + 2, fy + fh - 3);
        }
        ctx.restore();
      };

      // 2. Top Eyebrow (100% locale-aware uppercase)
      ctx.fillStyle = "#34d399";
      ctx.font = "800 12.5px system-ui, -apple-system, sans-serif";
      ctx.fillText(upper(bp.pngEyebrow), 18, 26);

      // 3. Three Balanced Podium Cards: Champion (Gold Hero), Finalist (Silver), 3rd Place (Bronze)
      drawRoundedRect(ctx, 16, 34, 582, 70, 10);
      const champGrad = ctx.createLinearGradient(16, 34, 598, 104);
      champGrad.addColorStop(0, "rgba(245, 158, 11, 0.28)");
      champGrad.addColorStop(1, "rgba(16, 185, 129, 0.16)");
      ctx.fillStyle = champGrad;
      ctx.fill();
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 1.8;
      ctx.stroke();

      drawTrophyIcon(ctx, 45, 69, 1.22);
      drawFlagBadge(tree.champion, 73, 53, 46, 31, false);

      ctx.fillStyle = "#fde047";
      ctx.font = "900 12.5px system-ui, -apple-system, sans-serif";
      const champTitleLabel = isModified
        ? bp.pngChampionPrefix
        : bp.pngChampionPrefixAuto;
      ctx.fillText(
        fitCanvasText(ctx, upper(champTitleLabel), 455),
        131,
        55,
      );

      ctx.fillStyle = "#ffffff";
      ctx.font = "900 28px system-ui, -apple-system, sans-serif";
      const champName = fitCanvasText(
        ctx,
        upper(formatTeam(tree.champion)),
        455,
      );
      ctx.fillText(champName, 131, 88);

      // Finalist Card (x=612..892, y=34..104)
      drawRoundedRect(ctx, 612, 34, 280, 70, 10);
      ctx.fillStyle = "rgba(30, 41, 59, 0.9)";
      ctx.fill();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.55)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      drawFlagBadge(tree.runnerUp, 628, 57, 32, 22, false);
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "800 10.5px system-ui, -apple-system, sans-serif";
      ctx.fillText(upper(bp.runnerUpLabel), 670, 56);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 18px system-ui, -apple-system, sans-serif";
      ctx.fillText(fitCanvasText(ctx, upper(formatTeam(tree.runnerUp)), 210), 670, 82);

      // 3rd Place Card (x=904..1184, y=34..104)
      drawRoundedRect(ctx, 904, 34, 280, 70, 10);
      ctx.fillStyle = "rgba(30, 41, 59, 0.9)";
      ctx.fill();
      ctx.strokeStyle = "rgba(217, 119, 6, 0.65)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      drawFlagBadge(tree.bronze, 920, 57, 32, 22, false);
      ctx.fillStyle = "#fbbf24";
      ctx.font = "800 10.5px system-ui, -apple-system, sans-serif";
      ctx.fillText(upper(bp.thirdPlaceLabel), 962, 56);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 18px system-ui, -apple-system, sans-serif";
      ctx.fillText(fitCanvasText(ctx, upper(formatTeam(tree.bronze)), 210), 962, 82);

      // 4. Enlarged Symmetrical 7-Column Geometry for Crisp Mobile Feed Readability
      const colW = 152;
      const centerW = 188;
      const xLR16 = 16;
      const xLQF = 180;
      const xLSF = 344;
      const xCenter = 506;
      const xRSF = 706;
      const xRQF = 870;
      const xRR16 = 1032;

      const cardH = 74;
      const yR16 = [148, 268, 412, 532]; // balanced vertical fill down to y=606 (zero empty bottom band!)
      const yQF = [208, 472];
      const ySF = 340;
      const finalH = 94;
      const yFinal = 330;
      const yThird = 488; // h=82 -> 488..570

      // Column Round Headers (y=132)
      const headers: { x: number; w: number; label: string; gold?: boolean }[] = [
        { x: xLR16, w: colW, label: bp.colR16 },
        { x: xLQF, w: colW, label: bp.colQf },
        { x: xLSF, w: colW, label: bp.colSf },
        { x: xCenter, w: centerW, label: bp.colFinal, gold: true },
        { x: xRSF, w: colW, label: bp.colSf },
        { x: xRQF, w: colW, label: bp.colQf },
        { x: xRR16, w: colW, label: bp.colR16 },
      ];
      ctx.font = "800 11px system-ui, -apple-system, sans-serif";
      headers.forEach((h) => {
        ctx.fillStyle = h.gold ? "#fbbf24" : "#38bdf8";
        const up = upper(h.label);
        const tw = ctx.measureText(up).width;
        ctx.fillText(up, h.x + Math.max(0, (h.w - tw) / 2), 132);
      });

      // Determine which matches lie on the Champion's exact winning path!
      const champKey = tree.champion.key;
      const isChampMatch = (m: ResolvedPredictorMatch) => m.winner.key === champKey;

      // 5. Orthogonal Bracket Connector Lines + Bold Champion Golden Route Highlight!
      const drawForkWithGoldHighlight = (
        xFrom: number,
        yTop: number,
        yBot: number,
        xTo: number,
        yTarget: number,
        topHasChamp: boolean,
        botHasChamp: boolean,
      ) => {
        const xMid = (xFrom + xTo) / 2;
        const baseColor = "rgba(56, 189, 248, 0.34)";
        const goldColor = "#fbbf24";

        // Draw base slate-cyan fork first
        ctx.strokeStyle = baseColor;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(xFrom, yTop);
        ctx.lineTo(xMid, yTop);
        ctx.lineTo(xMid, yBot);
        ctx.lineTo(xFrom, yBot);
        ctx.moveTo(xMid, yTarget);
        ctx.lineTo(xTo, yTarget);
        ctx.stroke();

        // Overlay bold glowing gold path along the Champion's winning branch
        if (topHasChamp || botHasChamp) {
          const yChamp = topHasChamp ? yTop : yBot;
          ctx.strokeStyle = goldColor;
          ctx.lineWidth = 3.8;
          ctx.beginPath();
          ctx.moveTo(xFrom, yChamp);
          ctx.lineTo(xMid, yChamp);
          ctx.lineTo(xMid, yTarget);
          ctx.lineTo(xTo, yTarget);
          ctx.stroke();
        }
      };

      drawForkWithGoldHighlight(
        xLR16 + colW,
        yR16[0] + cardH / 2,
        yR16[1] + cardH / 2,
        xLQF,
        yQF[0] + cardH / 2,
        isChampMatch(tree.leftR16[0]) && isChampMatch(tree.leftQf[0]),
        isChampMatch(tree.leftR16[1]) && isChampMatch(tree.leftQf[0]),
      );
      drawForkWithGoldHighlight(
        xLR16 + colW,
        yR16[2] + cardH / 2,
        yR16[3] + cardH / 2,
        xLQF,
        yQF[1] + cardH / 2,
        isChampMatch(tree.leftR16[2]) && isChampMatch(tree.leftQf[1]),
        isChampMatch(tree.leftR16[3]) && isChampMatch(tree.leftQf[1]),
      );
      drawForkWithGoldHighlight(
        xLQF + colW,
        yQF[0] + cardH / 2,
        yQF[1] + cardH / 2,
        xLSF,
        ySF + cardH / 2,
        isChampMatch(tree.leftQf[0]) && isChampMatch(tree.leftSf),
        isChampMatch(tree.leftQf[1]) && isChampMatch(tree.leftSf),
      );

      drawForkWithGoldHighlight(
        xRR16,
        yR16[0] + cardH / 2,
        yR16[1] + cardH / 2,
        xRQF + colW,
        yQF[0] + cardH / 2,
        isChampMatch(tree.rightR16[0]) && isChampMatch(tree.rightQf[0]),
        isChampMatch(tree.rightR16[1]) && isChampMatch(tree.rightQf[0]),
      );
      drawForkWithGoldHighlight(
        xRR16,
        yR16[2] + cardH / 2,
        yR16[3] + cardH / 2,
        xRQF + colW,
        yQF[1] + cardH / 2,
        isChampMatch(tree.rightR16[2]) && isChampMatch(tree.rightQf[1]),
        isChampMatch(tree.rightR16[3]) && isChampMatch(tree.rightQf[1]),
      );
      drawForkWithGoldHighlight(
        xRQF,
        yQF[0] + cardH / 2,
        yQF[1] + cardH / 2,
        xRSF + colW,
        ySF + cardH / 2,
        isChampMatch(tree.rightQf[0]) && isChampMatch(tree.rightSf),
        isChampMatch(tree.rightQf[1]) && isChampMatch(tree.rightSf),
      );

      // SF -> Final beams (Bold Gold for Champion's side, subtle Cyan for Finalist's side)
      const leftSfIsChamp = isChampMatch(tree.leftSf);
      ctx.lineWidth = leftSfIsChamp ? 3.8 : 2;
      ctx.strokeStyle = leftSfIsChamp ? "#fbbf24" : "rgba(56, 189, 248, 0.42)";
      ctx.beginPath();
      ctx.moveTo(xLSF + colW, ySF + cardH / 2);
      ctx.lineTo(xCenter, yFinal + finalH / 2);
      ctx.stroke();

      const rightSfIsChamp = isChampMatch(tree.rightSf);
      ctx.lineWidth = rightSfIsChamp ? 3.8 : 2;
      ctx.strokeStyle = rightSfIsChamp ? "#fbbf24" : "rgba(56, 189, 248, 0.42)";
      ctx.beginPath();
      ctx.moveTo(xRSF, ySF + cardH / 2);
      ctx.lineTo(xCenter + centerW, yFinal + finalH / 2);
      ctx.stroke();

      // Trophy emblem above Center Final box
      drawTrophyIcon(ctx, 600, 289, 1.45);

      // 6. Match Card Renderer (Larger legible text + gold accent on Champion's route)
      const drawMatchCard = (
        m: ResolvedPredictorMatch,
        x: number,
        y: number,
        w: number,
        h: number,
        variant: "normal" | "final" | "third" = "normal",
      ) => {
        const isFinal = variant === "final";
        const isThird = variant === "third";
        const onChampRoute = !isThird && isChampMatch(m);

        drawRoundedRect(ctx, x, y, w, h, 8);
        ctx.fillStyle = isFinal
          ? "#132347"
          : isThird
            ? "#132038"
            : "#0f1e36";
        ctx.fill();
        ctx.strokeStyle = isFinal
          ? "#fbbf24"
          : isThird
            ? "#d97706"
            : onChampRoute
              ? "rgba(251, 191, 36, 0.72)"
              : "rgba(56, 189, 248, 0.28)";
        ctx.lineWidth = isFinal ? 2.4 : onChampRoute || isThird ? 1.6 : 1;
        ctx.stroke();

        const headerH = isFinal ? 23 : 19;
        ctx.save();
        drawRoundedRect(ctx, x, y, w, h, 8);
        ctx.clip();
        ctx.fillStyle = isFinal
          ? "rgba(251, 191, 36, 0.24)"
          : isThird
            ? "rgba(217, 119, 6, 0.18)"
            : onChampRoute
              ? "rgba(245, 158, 11, 0.14)"
              : "rgba(30, 41, 59, 0.85)";
        ctx.fillRect(x, y, w, headerH);
        ctx.restore();

        const locDate = formatScheduleDate(m.spec.dateIso, undefined, lang);
        const locCity = localizeBrazilCity(m.spec.city, lang);
        ctx.fillStyle = isFinal
          ? "#fde68a"
          : isThird || onChampRoute
            ? "#fcd34d"
            : "#cbd5e1";
        ctx.font = `700 ${isFinal ? "10.5px" : "9.8px"} system-ui, -apple-system, sans-serif`;
        const metaPrefix = isThird
          ? `${upper(bp.pngThirdShort)} · `
          : `#${m.spec.matchNumber} · `;
        const headerStr = fitCanvasText(
          ctx,
          `${metaPrefix}${locDate} · ${locCity}`,
          w - 12,
        );
        ctx.fillText(headerStr, x + 7, y + (isFinal ? 15 : 13.5));

        const rowAreaH = h - headerH;
        const rowH = rowAreaH / 2;

        ([m.home, m.away] as const).forEach((tm, idx) => {
          const isWin = m.winnerSide === idx;
          const isChampTeam = isWin && tm.key === champKey && !isThird;
          const ry = y + headerH + idx * rowH;

          if (isWin) {
            drawRoundedRect(ctx, x + 3, ry + 2, w - 6, rowH - 4, 5);
            ctx.fillStyle = isFinal || isChampTeam
              ? "rgba(251, 191, 36, 0.23)"
              : "rgba(16, 185, 129, 0.21)";
            ctx.fill();
          }

          const fw = isFinal ? 22 : 19;
          const fh = isFinal ? 15 : 13;
          drawFlagBadge(
            tm,
            x + 7,
            ry + (rowH - fh) / 2,
            fw,
            fh,
            !isWin,
          );

          ctx.fillStyle = isWin
            ? isFinal || isChampTeam
              ? "#fef08a"
              : "#ffffff"
            : isFinal
              ? "#e2e8f0"
              : "#cbd5e1";
          ctx.font = `${isWin ? "800" : "600"} ${isFinal ? "15px" : "13px"} system-ui, -apple-system, sans-serif`;
          const textX = x + 7 + fw + 6;
          const maxNameW = w - (fw + 30);
          ctx.fillText(
            fitCanvasText(ctx, formatTeam(tm), maxNameW),
            textX,
            ry + rowH / 2 + 4.5,
          );

          if (isWin) {
            ctx.fillStyle = isFinal || isChampTeam ? "#fbbf24" : "#34d399";
            ctx.font = `900 ${isFinal ? "13px" : "11.5px"} system-ui, sans-serif`;
            ctx.fillText("✓", x + w - 15, ry + rowH / 2 + 4.5);
          }
        });
      };

      tree.leftR16.forEach((m, i) => drawMatchCard(m, xLR16, yR16[i], colW, cardH));
      tree.leftQf.forEach((m, i) => drawMatchCard(m, xLQF, yQF[i], colW, cardH));
      drawMatchCard(tree.leftSf, xLSF, ySF, colW, cardH);

      drawMatchCard(tree.finalMatch, xCenter, yFinal, centerW, finalH, "final");
      drawMatchCard(tree.thirdPlace, xCenter, yThird, centerW, 80, "third");

      drawMatchCard(tree.rightSf, xRSF, ySF, colW, cardH);
      tree.rightQf.forEach((m, i) => drawMatchCard(m, xRQF, yQF[i], colW, cardH));
      tree.rightR16.forEach((m, i) => drawMatchCard(m, xRR16, yR16[i], colW, cardH));

      // 7. Branded Localized Footer Bar with Actionable Share CTA
      ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
      ctx.fillRect(0, 634, LOGICAL_W, 41);
      ctx.strokeStyle = "rgba(52, 211, 153, 0.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 634);
      ctx.lineTo(LOGICAL_W, 634);
      ctx.stroke();

      ctx.fillStyle = "#34d399";
      ctx.font = "900 13.5px system-ui, -apple-system, sans-serif";
      ctx.fillText(`worldcupmatchday.com${bracketPath}`, 20, 659);

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "700 12.5px system-ui, -apple-system, sans-serif";
      const rightText = bp.pngFooterRight;
      const rw = ctx.measureText(rightText).width;
      ctx.fillText(rightText, LOGICAL_W - 20 - rw, 659);

      const fileName = `wwc2027-bracket-${tree.champion.key}.png`;
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), "image/png"),
      );
      if (blob) {
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.download = fileName;
        a.href = blobUrl;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
      } else {
        const a = document.createElement("a");
        a.download = fileName;
        a.href = canvas.toDataURL("image/png");
        a.click();
      }
      trackWcmdEvent("bracket_export", {
        action: "png",
        champion: tree.champion.key,
      });
    } catch {
      // Canvas unavailable
    } finally {
      setDownloadingPng(false);
    }
  };

  const renderGroupPickerCard = (
    grp: (typeof tree.resolvedGroups)[number],
  ) => {
    const [r16First, r16Second] = GROUP_R16_TARGETS[grp.group];
    return (
      <div
        key={grp.group}
        className="rounded-lg border border-line bg-surface p-3 shadow-xs"
      >
        <div className="mb-2 flex items-center justify-between border-b border-line pb-1.5">
          <p className="font-heading text-xs font-extrabold uppercase tracking-wider text-accentText">
            {ui.simGroupLabel(grp.group)}
          </p>
          <span
            title={`1${grp.group} → #${r16First} · 2${grp.group} → #${r16Second}`}
            className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint"
          >
            {bp.groupTop2Legend}
          </span>
        </div>

        <div className="space-y-1.5">
          {grp.teams.map((tm, idx) => {
            const slot = idx as 0 | 1 | 2 | 3;
            const is1st = slot === grp.firstIdx;
            const is2nd = slot === grp.secondIdx;
            const teamLabel = formatTeam(tm);
            const isPlayoffPick = getPlayoffTeamLocalizedName(tm.key, lang) !== null;
            return (
              <div
                key={`${grp.group}-${slot}-${tm.key}`}
                className={`flex items-center justify-between gap-1.5 rounded-md border px-2 py-1.5 text-xs transition ${
                  is1st
                    ? "border-amber-400/80 bg-amber-500/14 font-extrabold text-ink"
                    : is2nd
                      ? "border-emerald-500/70 bg-emerald-500/12 font-bold text-ink"
                      : "border-transparent bg-surfaceRaised/60 text-muted hover:border-line hover:text-ink"
                }`}
              >
                <button
                  type="button"
                  title={teamLabel}
                  onClick={() => handleGroupTeamNameTap(grp.group, slot)}
                  className="flex min-w-0 flex-1 items-center gap-2 py-0.5 text-start"
                >
                  {tm.code ? (
                    <Flag code={tm.code} width={18} height={12} className="shrink-0" />
                  ) : null}
                  <span className="flex min-w-0 flex-col leading-tight">
                    <span className="truncate font-heading text-xs font-extrabold uppercase">
                      {teamLabel}
                    </span>
                    <span className="mt-0.5 flex items-center gap-1 font-heading text-[9.5px] font-semibold text-faint tabular-nums">
                      <span>FIFA #{tm.rank}</span>
                      {isPlayoffPick && (
                        <span
                          title={`${bp.playoffTitle} (${bp.playoffWindowBadge})`}
                          className="rounded border border-amber-500/45 bg-amber-500/12 px-1 py-px font-extrabold uppercase leading-none tracking-wider text-amber-400"
                        >
                          {bp.tagPlayoffBadge}
                        </span>
                      )}
                    </span>
                  </span>
                </button>

                {/* Intuitive Gold [1.] and Emerald [2.] Thumb-Friendly Rank Buttons */}
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    aria-pressed={is1st}
                    aria-label={`${teamLabel} · ${bp.badge1st}`}
                    onClick={() => handleSetGroupPosition(grp.group, slot, 1)}
                    className={`min-h-[36px] min-w-[40px] rounded px-2.5 py-1.5 font-heading text-[11px] font-black uppercase transition sm:min-h-[28px] sm:min-w-[33px] sm:px-2 sm:py-1 sm:text-[10px] ${
                      is1st
                        ? "bg-amber-500 text-slate-950 shadow-xs"
                        : "border border-lineStrong bg-surface text-ink/80 hover:border-amber-400 hover:text-ink"
                    }`}
                  >
                    {bp.badge1st}
                  </button>
                  <button
                    type="button"
                    aria-pressed={is2nd}
                    aria-label={`${teamLabel} · ${bp.badge2nd}`}
                    onClick={() => handleSetGroupPosition(grp.group, slot, 2)}
                    className={`min-h-[36px] min-w-[40px] rounded px-2.5 py-1.5 font-heading text-[11px] font-black uppercase transition sm:min-h-[28px] sm:min-w-[33px] sm:px-2 sm:py-1 sm:text-[10px] ${
                      is2nd
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "border border-lineStrong bg-surface text-ink/80 hover:border-emerald-500 hover:text-ink"
                    }`}
                  >
                    {bp.badge2nd}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderMatchCard = (
    m: ResolvedPredictorMatch,
    variant: "normal" | "final" | "third" = "normal",
  ) => {
    const isFinal = variant === "final";
    const isThird = variant === "third";
    const dateLabel = formatScheduleDate(m.spec.dateIso, undefined, lang);
    const cityLabel = localizeBrazilCity(m.spec.city, lang);

    return (
      <div
        key={m.spec.matchNumber}
        className={`overflow-hidden rounded-lg border bg-surface transition ${
          isFinal
            ? "border-amber-400/80 ring-1 ring-amber-400/30 shadow-sm"
            : isThird
              ? "border-amber-600/60"
              : m.isUserOverride
                ? "border-emerald-500/60"
                : "border-line"
        }`}
      >
        <div
          className={`flex items-center justify-between gap-1.5 border-b px-2.5 py-1.5 text-[10.5px] ${
            isFinal
              ? "border-amber-400/30 bg-amber-500/15"
              : isThird
                ? "border-amber-600/25 bg-amber-600/10"
                : "border-line/70 bg-surfaceRaised"
          }`}
        >
          <span
            className={`font-heading font-extrabold uppercase tracking-wider tabular-nums ${
              isFinal
                ? "text-amber-400"
                : isThird
                  ? "text-amber-500"
                  : "text-accentText"
            }`}
          >
            {isFinal
              ? `🏆 ${bp.colFinal} · #${m.spec.matchNumber}`
              : isThird
                ? `🥉 ${bp.colThirdPlace} · #${m.spec.matchNumber}`
                : `#${m.spec.matchNumber} · ${dateLabel} · ${m.spec.kickoffBrt} BRT`}
          </span>
          <span className="truncate text-faint">
            {isFinal || isThird
              ? `${dateLabel} · ${m.spec.kickoffBrt} BRT · ${cityLabel}`
              : cityLabel}
          </span>
        </div>

        <div className="divide-y divide-line/50">
          {([m.home, m.away] as const).map((team, sideIdx) => {
            const side = sideIdx as 0 | 1;
            const isWinner = m.winnerSide === side;
            const isLockedUserPick = isWinner && m.isUserOverride;
            const rawSeed = side === 0 ? m.spec.homeCode : m.spec.awayCode;
            const seedLabel = formatFeederSeed(rawSeed);
            const teamLabel = formatTeam(team);
            const isPlayoffPick = getPlayoffTeamLocalizedName(team.key, lang) !== null;

            return (
              <button
                key={`${m.spec.matchNumber}-${side}-${team.key}`}
                type="button"
                title={teamLabel}
                aria-pressed={isLockedUserPick}
                onClick={() => handlePickMatchWinner(m.spec.matchNumber, team.key)}
                className={`group flex min-h-[42px] w-full items-center justify-between gap-2 px-2.5 py-2 text-start text-xs transition sm:min-h-[38px] ${
                  isLockedUserPick
                    ? "bg-emerald-500/16 font-extrabold text-ink"
                    : isWinner
                      ? "bg-surfaceRaised/85 font-bold text-ink hover:bg-emerald-500/10"
                      : "text-muted hover:bg-hover hover:text-ink"
                }`}
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <span
                    dir="ltr"
                    className="inline-flex min-w-[26px] shrink-0 items-center justify-center rounded bg-surfaceRaised px-1 py-0.5 font-heading text-[9.5px] font-extrabold text-faint tabular-nums"
                  >
                    {seedLabel}
                  </span>
                  {team.code ? (
                    <Flag code={team.code} width={18} height={12} className="shrink-0" />
                  ) : null}
                  <span className="truncate font-heading text-xs font-extrabold uppercase">
                    {teamLabel}
                  </span>
                  {isPlayoffPick && (
                    <span
                      title={`${bp.playoffTitle} (${bp.playoffWindowBadge})`}
                      className="shrink-0 rounded border border-amber-500/45 bg-amber-500/12 px-1 py-0.5 font-heading text-[9px] font-extrabold uppercase leading-none tracking-wider text-amber-400"
                    >
                      {bp.tagPlayoffBadge}
                    </span>
                  )}
                  <span className="shrink-0 font-heading text-[10px] font-semibold text-faint tabular-nums">
                    #{team.rank}
                  </span>
                </span>

                {isLockedUserPick ? (
                  <span className="shrink-0 rounded bg-emerald-600 px-1.5 py-0.5 font-heading text-[9.5px] font-black uppercase tracking-wider text-white">
                    ✓ {bp.tagUserPick}
                  </span>
                ) : isWinner ? (
                  <span className="shrink-0 font-heading text-[9.5px] font-bold uppercase tracking-wider text-emerald-400/90">
                    ✓ {bp.tagAutoRank}
                  </span>
                ) : (
                  <span className="shrink-0 rounded border border-lineStrong/80 bg-surfaceRaised px-1.5 py-0.5 font-heading text-[9.5px] font-bold uppercase tracking-wider text-muted transition group-hover:border-accent group-hover:text-ink">
                    + {bp.tagTapToPick}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  /**
   * Desktop 4-Row Mathematically Exact Bracket Tree (lg+ / 1024px+):
   * Using lg+ ensures every column has ample horizontal room so country names never clip.
   */
  const renderDesktopHalfTree = (
    heading: string,
    r16List: ResolvedPredictorMatch[],
    qfList: ResolvedPredictorMatch[],
    sfMatch: ResolvedPredictorMatch,
  ) => (
    <div className="hidden rounded-xl border border-line bg-canvas/40 p-4 lg:block">
      <p className="mb-3 font-heading text-xs font-extrabold uppercase tracking-[0.15em] text-accentText">
        {heading}
      </p>

      <div className="mb-2 grid grid-cols-[1fr_24px_1fr_24px_1fr] items-center">
        <p className="font-heading text-[10px] font-extrabold uppercase tracking-widest text-faint">
          {bp.colR16}
        </p>
        <span />
        <p className="font-heading text-[10px] font-extrabold uppercase tracking-widest text-faint">
          {bp.colQf}
        </p>
        <span />
        <p className="font-heading text-[10px] font-extrabold uppercase tracking-widest text-faint">
          {bp.colSf}
        </p>
      </div>

      <div className="grid grid-cols-[1fr_24px_1fr_24px_1fr] grid-rows-4 gap-y-3">
        <div className="col-start-1 row-start-1 self-center">{renderMatchCard(r16List[0])}</div>
        <div className="col-start-1 row-start-2 self-center">{renderMatchCard(r16List[1])}</div>
        <div className="col-start-1 row-start-3 self-center">{renderMatchCard(r16List[2])}</div>
        <div className="col-start-1 row-start-4 self-center">{renderMatchCard(r16List[3])}</div>

        {/* Exact R16(0,1) -> QF(0) connector */}
        <div aria-hidden="true" className="relative col-start-2 row-start-1 row-span-2">
          <div className="absolute top-1/4 bottom-1/4 start-0 w-1/2 rounded-e border-y-2 border-e-2 border-emerald-500/50" />
          <div className="absolute top-1/2 end-0 w-1/2 border-t-2 border-emerald-500/50" />
        </div>

        {/* Exact R16(2,3) -> QF(1) connector */}
        <div aria-hidden="true" className="relative col-start-2 row-start-3 row-span-2">
          <div className="absolute top-1/4 bottom-1/4 start-0 w-1/2 rounded-e border-y-2 border-e-2 border-emerald-500/50" />
          <div className="absolute top-1/2 end-0 w-1/2 border-t-2 border-emerald-500/50" />
        </div>

        <div className="col-start-3 row-start-1 row-span-2 self-center">{renderMatchCard(qfList[0])}</div>
        <div className="col-start-3 row-start-3 row-span-2 self-center">{renderMatchCard(qfList[1])}</div>

        {/* Exact QF(0,1) -> SF connector */}
        <div aria-hidden="true" className="relative col-start-4 row-start-1 row-span-4">
          <div className="absolute top-1/4 bottom-1/4 start-0 w-1/2 rounded-e border-y-2 border-e-2 border-emerald-500/55" />
          <div className="absolute top-1/2 end-0 w-1/2 border-t-2 border-emerald-500/55" />
        </div>

        <div className="col-start-5 row-start-1 row-span-4 self-center">{renderMatchCard(sfMatch)}</div>
      </div>
    </div>
  );

  const allR16Chronological = [49, 50, 51, 52, 53, 54, 55, 56].map(
    (n) => tree.matchesByNumber[n],
  );
  const allQfChronological = [57, 58, 59, 60].map((n) => tree.matchesByNumber[n]);
  const allSfChronological = [tree.leftSf, tree.rightSf];

  return (
    <section
      id="bracket-predictor"
      aria-labelledby="wwc-bracket-predictor-heading"
      className="mt-10 scroll-mt-36 overflow-hidden rounded-xl border border-lineStrong border-t-2 border-t-accent bg-surface md:scroll-mt-24"
    >
      {/* Header + Live Champion Podium + Clean 2-Button Share Controls */}
      <div className="border-b border-line bg-surfaceRaised/70 p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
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

          {/* Live Predicted Champion Podium Card + 2 Crisp Export Buttons */}
          <div
            className={`shrink-0 rounded-xl border p-4 transition ${
              isModified
                ? "border-amber-400/70 bg-surface shadow-sm"
                : "border-lineStrong bg-surface"
            }`}
          >
            <p
              className={`font-heading text-[10px] font-extrabold uppercase tracking-[0.16em] ${
                isModified ? "text-amber-400" : "text-accentText"
              }`}
            >
              {isModified ? `★ ${bp.championLabelUser}` : bp.championLabelAuto}
            </p>
            <div className="mt-1.5 flex items-center gap-2.5">
              {tree.champion.code ? (
                <Flag code={tree.champion.code} width={32} height={22} />
              ) : null}
              <span className="font-heading text-xl font-black uppercase text-ink sm:text-2xl">
                {formatTeam(tree.champion)}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span>{bp.runnerUpLabel}:</span>
                {tree.runnerUp.code ? (
                  <Flag code={tree.runnerUp.code} width={15} height={10} />
                ) : null}
                <strong className="text-ink">{formatTeam(tree.runnerUp)}</strong>
              </span>
              <span aria-hidden="true" className="text-lineStrong">·</span>
              <span className="inline-flex items-center gap-1.5">
                <span>{bp.thirdPlaceLabel}:</span>
                {tree.bronze.code ? (
                  <Flag code={tree.bronze.code} width={15} height={10} />
                ) : null}
                <strong className="text-ink">{formatTeam(tree.bronze)}</strong>
              </span>
            </div>

            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={downloadingPng}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md bg-accent px-3 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90 disabled:opacity-60 sm:min-h-[34px] sm:w-auto sm:py-1.5"
              >
                <span aria-hidden="true">⬇</span>
                <span>{downloadingPng ? bp.btnDownloadingPng : bp.btnDownloadPng}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md border border-lineStrong bg-surfaceRaised px-3 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent sm:min-h-[34px] sm:w-auto sm:py-1.5"
              >
                <span aria-hidden="true">🔗</span>
                <span>{copiedLink ? bp.btnCopiedLink : bp.btnCopyLink}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Step 1 Control Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-4 py-3 sm:px-6">
        <div>
          <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-ink">
            {bp.step1Title}
          </h3>
          {showGroupPicker && (
            <p className="mt-0.5 text-xs text-muted">{bp.step1Hint}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isModified && (
            <button
              type="button"
              onClick={handleReset}
              className="rounded-md border border-lineStrong bg-surfaceRaised px-2.5 py-1.5 font-heading text-[11px] font-bold uppercase tracking-wider text-accentText transition hover:border-accent"
            >
              ↺ {bp.btnReset}
            </button>
          )}
          <button
            type="button"
            aria-expanded={showGroupPicker}
            onClick={() => setShowGroupPicker((v) => !v)}
            className="rounded-md border border-line bg-surfaceRaised px-2.5 py-1.5 font-heading text-[11px] font-bold uppercase tracking-wider text-muted transition hover:border-lineStrong hover:text-ink"
          >
            {showGroupPicker ? bp.toggleStep1Hide : bp.toggleStep1Show}
          </button>
        </div>
      </div>

      {/* Step 1 Body: (A) Feb 26, 2027 Rabat Inter-Confederation Play-Off Picker + (B) Group A–H [1.] [2.] Picker */}
      {showGroupPicker && (
        <div className="border-b border-line bg-canvas/50 p-4 sm:p-6">
          <div className="mb-4 rounded-lg border border-lineStrong bg-surface p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-heading text-xs font-extrabold uppercase tracking-wider text-ink">
                {bp.playoffTitle}
              </p>
              <span className="rounded bg-accent/12 px-2 py-0.5 font-heading text-[10px] font-extrabold uppercase tracking-wider text-accentText">
                {bp.playoffWindowBadge}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted">{bp.playoffHint}</p>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {PLAYOFF_PATHS.map((pathSpec) => {
                const pickedIdx = state.playoffChoices[pathSpec.id] ?? 0;
                return (
                  <div
                    key={pathSpec.id}
                    className="rounded-md border border-line bg-surfaceRaised/70 p-2"
                  >
                    <p className="mb-1.5 font-heading text-[10.5px] font-extrabold uppercase tracking-wider text-muted">
                      {bp.playoffBerthLabel(pathSpec.targetGroup)}
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {pathSpec.options.map((opt, idx) => {
                        const optSide = idx as 0 | 1;
                        const active = pickedIdx === optSide;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            aria-pressed={active}
                            onClick={() =>
                              handlePickPlayoffWinner(
                                pathSpec.id,
                                optSide,
                                pathSpec.targetGroup,
                              )
                            }
                            className={`flex min-h-[38px] items-center justify-between gap-1 rounded border px-2.5 py-1.5 text-start text-[11.5px] transition sm:min-h-[34px] ${
                              active
                                ? "border-emerald-500 bg-emerald-500/16 font-extrabold text-ink shadow-xs"
                                : "border-lineStrong bg-surface font-semibold text-ink/85 hover:border-accent hover:bg-hover hover:text-ink"
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-1.5">
                              <Flag code={opt.code} width={16} height={11} className="shrink-0" />
                              <span className="truncate font-heading uppercase">
                                {opt.names[lang] ?? opt.names.en}
                              </span>
                            </span>
                            <span
                              aria-hidden="true"
                              className={`shrink-0 font-heading text-[11px] font-black ${
                                active ? "text-emerald-400" : "text-muted"
                              }`}
                            >
                              {active ? "✓" : "○"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Compact Group Tabs (A..H) */}
          <div className="sm:hidden">
            <div role="tablist" className="mb-2.5 grid grid-cols-8 gap-1">
              {SIM_GROUP_LETTERS.map((letter) => {
                const grp = tree.resolvedGroups.find((g) => g.group === letter)!;
                const isActive = mobileActiveGroup === letter;
                return (
                  <button
                    key={letter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setMobileActiveGroup(letter)}
                    className={`flex min-h-[42px] flex-col items-center justify-center gap-0.5 rounded-md border py-1.5 font-heading text-xs font-black uppercase transition ${
                      isActive
                        ? "border-accent bg-accent text-onAccent"
                        : "border-line bg-surface text-ink"
                    }`}
                  >
                    <span>{letter}</span>
                    <span className="flex items-center gap-0.5">
                      {grp.firstTeam.code ? (
                        <Flag code={grp.firstTeam.code} width={11} height={8} />
                      ) : null}
                      {grp.secondTeam.code ? (
                        <Flag code={grp.secondTeam.code} width={11} height={8} />
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
            {renderGroupPickerCard(
              tree.resolvedGroups.find((g) => g.group === mobileActiveGroup)!,
            )}
          </div>

          {/* Tablet & Desktop Full 8-Group Grid */}
          <div className="hidden gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-4">
            {tree.resolvedGroups.map((grp) => renderGroupPickerCard(grp))}
          </div>

          {/* Instant Step 1 -> Step 2 Live Confirmation Toast */}
          {lastUpdatedGroup && (
            <div
              role="status"
              aria-live="polite"
              className="mt-3 flex items-center justify-between gap-2 rounded-md border border-emerald-500/45 bg-emerald-500/12 px-3 py-2 text-xs font-semibold text-emerald-300"
            >
              <span>{bp.step1FeedbackToast(lastUpdatedGroup)}</span>
              <a
                href="#wwc-step2-knockout"
                className="shrink-0 font-heading text-[11px] font-extrabold uppercase tracking-wider underline"
              >
                ↓ {bp.colR16}
              </a>
            </div>
          )}
        </div>
      )}

      {/* Step 2: Interactive 16-Match Knockout Tree */}
      <div id="wwc-step2-knockout" className="scroll-mt-28 p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-ink">
              {bp.step2Title}
            </h3>
            <p className="mt-0.5 text-xs text-muted">{bp.step2Hint}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full border px-3 py-1 font-heading text-[11px] font-extrabold uppercase tracking-wider tabular-nums ${
                tree.userPickCount > 0
                  ? "border-emerald-500/50 bg-emerald-500/12 text-emerald-400"
                  : "border-line bg-surfaceRaised text-muted"
              }`}
            >
              {bp.progressStatus(tree.userPickCount, 16)}
            </span>
            {isModified && (
              <button
                type="button"
                onClick={handleReset}
                className="rounded-full border border-lineStrong bg-surfaceRaised px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-accentText transition hover:border-accent"
              >
                ↺ {bp.btnReset}
              </button>
            )}
          </div>
        </div>

        {/* Balanced 2x2 Mobile / Tablet Round Filter Pills (< lg) — zero orphan wrapping */}
        <div className="mb-4 grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap lg:hidden">
          {(
            [
              { id: "all", label: bp.filterAllRounds },
              { id: "r16", label: bp.colR16 },
              { id: "qf", label: bp.colQf },
              { id: "finals", label: bp.filterFinalsShort },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={mobileRoundFilter === tab.id}
              onClick={() => setMobileRoundFilter(tab.id)}
              className={`min-h-[38px] rounded-md border px-3 py-1.5 font-heading text-[11.5px] font-extrabold uppercase tracking-wider transition ${
                mobileRoundFilter === tab.id
                  ? "border-accent bg-accent text-onAccent"
                  : "border-line bg-surfaceRaised text-muted hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {/* Desktop Connected Trees (lg+ / 1024px+) */}
          {renderDesktopHalfTree(
            bp.leftPathHeading,
            tree.leftR16,
            tree.leftQf,
            tree.leftSf,
          )}
          {renderDesktopHalfTree(
            bp.rightPathHeading,
            tree.rightR16,
            tree.rightQf,
            tree.rightSf,
          )}

          {/* Mobile & Tablet Chronological Round Stack (< lg) — R16 (8) -> QF (4) -> SF (2) */}
          <div className="space-y-5 lg:hidden">
            {(mobileRoundFilter === "all" || mobileRoundFilter === "r16") && (
              <div className="rounded-xl border border-line bg-canvas/40 p-3.5">
                <p className="mb-2.5 font-heading text-xs font-extrabold uppercase tracking-widest text-accentText">
                  {bp.colR16} (#49–#56)
                </p>
                <div className="space-y-2.5 sm:grid sm:grid-cols-2 sm:gap-3 sm:space-y-0">
                  {allR16Chronological.map((m) => renderMatchCard(m))}
                </div>
                {mobileRoundFilter === "r16" && (
                  <button
                    type="button"
                    onClick={() => setMobileRoundFilter("qf")}
                    className="mt-3.5 min-h-[40px] w-full rounded-md border border-accent/60 bg-accent/12 px-3 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-accentText transition hover:bg-accent/20"
                  >
                    {bp.nextRoundCta(bp.colQf)}
                  </button>
                )}
              </div>
            )}

            {(mobileRoundFilter === "all" || mobileRoundFilter === "qf") && (
              <div className="rounded-xl border border-line bg-canvas/40 p-3.5">
                <p className="mb-2.5 font-heading text-xs font-extrabold uppercase tracking-widest text-accentText">
                  {bp.colQf} (#57–#60)
                </p>
                <div className="space-y-2.5 sm:grid sm:grid-cols-2 sm:gap-3 sm:space-y-0">
                  {allQfChronological.map((m) => renderMatchCard(m))}
                </div>
                {mobileRoundFilter === "qf" && (
                  <button
                    type="button"
                    onClick={() => setMobileRoundFilter("finals")}
                    className="mt-3.5 min-h-[40px] w-full rounded-md border border-accent/60 bg-accent/12 px-3 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-accentText transition hover:bg-accent/20"
                  >
                    {bp.nextRoundCta(bp.filterFinalsShort)}
                  </button>
                )}
              </div>
            )}

            {(mobileRoundFilter === "all" || mobileRoundFilter === "finals") && (
              <div className="rounded-xl border border-line bg-canvas/40 p-3.5">
                <p className="mb-2.5 font-heading text-xs font-extrabold uppercase tracking-widest text-accentText">
                  {bp.colSf} (#61–#62)
                </p>
                <div className="space-y-2.5 sm:grid sm:grid-cols-2 sm:gap-3 sm:space-y-0">
                  {allSfChronological.map((m) => renderMatchCard(m))}
                </div>
              </div>
            )}
          </div>

          {/* Championship Weekend (#64 World Cup Final & #63 Third-Place Match) — always visible on desktop (lg+), or on mobile "all"/"finals" */}
          <div
            className={`rounded-xl border border-amber-400/50 bg-surfaceRaised/70 p-4 sm:p-5 ${
              mobileRoundFilter === "all" || mobileRoundFilter === "finals"
                ? "block"
                : "hidden lg:block"
            }`}
          >
            <p className="mb-3 font-heading text-xs font-extrabold uppercase tracking-[0.15em] text-amber-400">
              {bp.finalsHeading}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>{renderMatchCard(tree.finalMatch, "final")}</div>
              <div>{renderMatchCard(tree.thirdPlace, "third")}</div>
            </div>
          </div>

          {/* Always-Visible Bottom Champion Summary & Export Bar (never hidden by mobile round filters!) */}
          <div className="flex flex-col gap-3 rounded-xl border border-lineStrong bg-surfaceRaised/80 p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs text-muted">
              {tree.champion.code ? (
                <Flag code={tree.champion.code} width={24} height={16} />
              ) : null}
              <span>
                {bp.bottomSharePrompt}{" "}
                <strong className="font-heading text-sm uppercase text-ink">
                  {formatTeam(tree.champion)}
                </strong>
              </span>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={downloadingPng}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md bg-accent px-3.5 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90 disabled:opacity-60 sm:min-h-[36px] sm:w-auto"
              >
                <span aria-hidden="true">⬇</span>
                <span>
                  {downloadingPng ? bp.btnDownloadingPng : bp.btnDownloadPng}
                </span>
              </button>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md border border-lineStrong bg-surface px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent sm:min-h-[36px] sm:w-auto"
              >
                <span aria-hidden="true">🔗</span>
                <span>{copiedLink ? bp.btnCopiedLink : bp.btnCopyLink}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

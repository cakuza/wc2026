"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import type { Lang } from "@/lib/i18n";
import { buildWwcIcsCalendar, type IcsFilterSpec } from "@/lib/wwc2027/calendarIcs";
import { WWC2027_QUALIFIED_TEAMS, WWC2027_STADIUMS } from "@/lib/wwc2027/data";
import { trackWcmdEvent, type WcmdEventMap } from "@/components/VercelTelemetry";
import { SIM_GROUP_LETTERS, type SimGroupLetter } from "@/lib/wwc2027/drawSimulator";
import { wwcCountryName } from "@/lib/wwc2027/i18n";

interface BarCopy {
  badge: string;
  heading: string;
  sub: string;
  modeAll: string;
  modeTeam: string;
  modeGroup: string;
  downloadIcsBtn: (count: number) => string;
  printBtn: string;
  hint: string;
  groupPrefix: (g: SimGroupLetter) => string;
}

const BAR_COPY: Record<Lang, BarCopy> = {
  en: {
    badge: "1-Click Calendar Sync & Printable A4 Tool",
    heading: "Add Fixtures to Calendar (.ics) & Print A4 Wallchart",
    sub: "Sync all 64 Brazil 2027 matches, any single nation (3 group games), or any Group A–H directly to Apple, Google, or Outlook Calendar in your exact local timezone.",
    modeAll: "All 64 Matches",
    modeTeam: "By Country (29)",
    modeGroup: "By Group (A–H)",
    downloadIcsBtn: (c) => `Download .ics (${c} Matches)`,
    printBtn: "Print A4 Schedule / Wallchart",
    hint: "Automatic UTC conversion included · Works on iPhone, Android, Google Calendar & Outlook",
    groupPrefix: (g) => `Group ${g}`,
  },
  tr: {
    badge: "Tek Tıkla Takvime Ekle & A4 Yazdırılabilir Tablo",
    heading: "Maçları Takvime Ekle (.ics) & A4 Duvar Fikstürü Yazdır",
    sub: "Brezilya 2027'nin 64 maçını, dilediğiniz tek bir ülkenin 3 grup maçını veya seçili grubu Apple, Google veya Outlook takviminize yerel saatinizle ekleyin.",
    modeAll: "Tüm 64 Maç",
    modeTeam: "Ülkeye Göre (29)",
    modeGroup: "Gruba Göre (A–H)",
    downloadIcsBtn: (c) => `.ics Takvim İndir (${c} Maç)`,
    printBtn: "A4 Fikstürü Yazdır",
    hint: "Yerel saatinize otomatik dönüşüm içerir · iPhone, Android, Google & Outlook uyumlu",
    groupPrefix: (g) => `${g} Grubu`,
  },
  pt: {
    badge: "Agenda 1 Clique (.ics) e Tabela para Imprimir (A4)",
    heading: "Adicionar Jogos ao Calendário (.ics) & Imprimir Tabela A4",
    sub: "Exporte todos os 64 jogos da Copa Feminina 2027, os 3 jogos da sua seleção (Brasil, EUA, etc.) ou qualquer Grupo A–H para Apple, Google ou Outlook.",
    modeAll: "Todos os 64 Jogos",
    modeTeam: "Por Seleção (29)",
    modeGroup: "Por Grupo (A–H)",
    downloadIcsBtn: (c) => `Baixar .ics (${c} Jogos)`,
    printBtn: "Imprimir Tabela A4 / Chaveamento",
    hint: "Conversão automática para seu fuso local · Compatível com iPhone, Android, Google & Outlook",
    groupPrefix: (g) => `Grupo ${g}`,
  },
  es: {
    badge: "Calendario en 1 Clic (.ics) y Cuadro Imprimible A4",
    heading: "Añadir Partidos al Calendario (.ics) e Imprimir en A4",
    sub: "Descarga los 64 partidos de Brasil 2027, los 3 de tu selección o cualquier Grupo A–H directamente en Apple Calendar, Google Calendar u Outlook con tu hora local.",
    modeAll: "Los 64 Partidos",
    modeTeam: "Por Selección (29)",
    modeGroup: "Por Grupo (A–H)",
    downloadIcsBtn: (c) => `Descargar .ics (${c} Partidos)`,
    printBtn: "Imprimir Calendario / Cuadro A4",
    hint: "Conversión automática a tu zona horaria · Compatible con iPhone, Android, Google y Outlook",
    groupPrefix: (g) => `Grupo ${g}`,
  },
  fr: {
    badge: "Synchronisation Agenda 1 Clic (.ics) & Impression A4",
    heading: "Ajouter au Calendrier (.ics) & Imprimer le Tableau A4",
    sub: "Importez les 64 matchs du Mondial 2027, les 3 matchs d'une nation (France, Canada...) ou un Groupe A–H dans Apple, Google ou Outlook à votre heure locale.",
    modeAll: "Tous les 64 Matchs",
    modeTeam: "Par Pays (29)",
    modeGroup: "Par Groupe (A–H)",
    downloadIcsBtn: (c) => `Télécharger .ics (${c} Matchs)`,
    printBtn: "Imprimer le Calendrier A4",
    hint: "Conversion automatique vers votre fuseau · iPhone, Android, Google Agenda & Outlook",
    groupPrefix: (g) => `Groupe ${g}`,
  },
  de: {
    badge: "1-Klick-Kalender-Sync (.ics) & A4-Druckansicht",
    heading: "Spiele in Kalender (.ics) laden & A4-Spielplan drucken",
    sub: "Lade alle 64 Spiele der Frauen-WM 2027, die 3 Gruppenspiele Deines Teams oder eine Gruppe A–H mit automatischer Zeitzone in Apple, Google oder Outlook.",
    modeAll: "Alle 64 Spiele",
    modeTeam: "Nach Team (29)",
    modeGroup: "Nach Gruppe (A–H)",
    downloadIcsBtn: (c) => `.ics Laden (${c} Spiele)`,
    printBtn: "A4-Spielplan / Turnierbaum drucken",
    hint: "Automatische Ortszeit-Umrechnung · Für iPhone, Android, Google Kalender & Outlook",
    groupPrefix: (g) => `Gruppe ${g}`,
  },
  ar: {
    badge: "مزامنة التقويم بنقرة واحدة (.ics) ونسخة الطباعة A4",
    heading: "إضافة المباريات للتقويم (.ics) وطباعة الجدول A4",
    sub: "أضف جميع المباريات الـ64 لكأس العالم للسيدات 2027 أو مباريات منتخبك الثلاث أو أي مجموعة A–H إلى تقويم Apple أو Google أو Outlook بتوقيتك المحلي.",
    modeAll: "الـ64 مباراة كاملة",
    modeTeam: "حسب المنتخب (29)",
    modeGroup: "حسب المجموعة (A–H)",
    downloadIcsBtn: (c) => `تحميل ملف .ics (${c} مباريات)`,
    printBtn: "طباعة الجدول A4",
    hint: "تحويل تلقائي لتوقيتك المحلي · يعمل على iPhone وAndroid وتقويم Google وOutlook",
    groupPrefix: (g) => `المجموعة ${g}`,
  },
  ja: {
    badge: "1クリックカレンダー登録 (.ics) ＆ A4印刷ツール",
    heading: "試合日程をカレンダー登録 (.ics) ＆ A4プリント",
    sub: "全64試合、お好みの代表国（なでしこジャパン3戦など）、またはグループA〜Hを日本時間対応でApple／Google／Outlookカレンダーへ一括保存できます。",
    modeAll: "全64試合一括",
    modeTeam: "代表国別 (29)",
    modeGroup: "グループ別 (A–H)",
    downloadIcsBtn: (c) => `.ics ダウンロード (${c}試合)`,
    printBtn: "A4日程表・トーナメント表を印刷",
    hint: "自動で日本時間／現地時間へ変換 · iPhone・Android・Google・Outlook対応",
    groupPrefix: (g) => `グループ ${g}`,
  },
};

function defaultTeamForLang(lang: Lang): string {
  switch (lang) {
    case "pt":
      return "brazil";
    case "es":
      return "spain";
    case "fr":
      return "france";
    case "de":
      return "germany";
    case "ja":
      return "japan";
    case "ar":
      return "morocco";
    default:
      return "united-states";
  }
}

export function parseIcsTelemetryFromFilename(
  filename: string,
): WcmdEventMap["ics_download"] {
  const trimmed = filename.trim();
  if (trimmed === "wwc-2027-brazil-all-64-matches.ics") {
    return { scope: "all", target: "all-64" };
  }
  const groupMatch = /^wwc-2027-group-([a-h])\.ics$/i.exec(trimmed);
  if (groupMatch) {
    return { scope: "group", target: groupMatch[1].toUpperCase() };
  }
  const slugMatch = /^wwc-2027-(.+)\.ics$/i.exec(trimmed);
  if (slugMatch) {
    const slug = slugMatch[1].toLowerCase();
    if (WWC2027_STADIUMS.some((s) => s.slug === slug)) {
      return { scope: "stadium", target: slug };
    }
    return { scope: "team", target: slug };
  }
  return {
    scope: "all",
    target: trimmed.replace(/\.ics$/i, "").slice(0, 48) || "unknown",
  };
}

export function triggerIcsDownload(filename: string, icsContent: string) {
  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  trackWcmdEvent("ics_download", parseIcsTelemetryFromFilename(filename));
}

export function WwcCalendarWallchartBar({
  asSectionHeading = false,
  defaultMode = "all",
  defaultTeamKey,
  defaultGroup = "A",
}: {
  asSectionHeading?: boolean;
  defaultMode?: "all" | "team" | "group";
  defaultTeamKey?: string;
  defaultGroup?: SimGroupLetter;
}) {
  const { lang } = useLang();
  const c = BAR_COPY[lang] ?? BAR_COPY.en;

  const [mode, setMode] = useState<"all" | "team" | "group">(defaultMode);
  const [teamKey, setTeamKey] = useState<string>(defaultTeamKey ?? defaultTeamForLang(lang));
  const [group, setGroup] = useState<SimGroupLetter>(defaultGroup);

  const sortedTeams = useMemo(() => {
    return [...WWC2027_QUALIFIED_TEAMS].sort((a, b) =>
      wwcCountryName(a.key, lang, a.name).localeCompare(wwcCountryName(b.key, lang, b.name)),
    );
  }, [lang]);

  const activeFilter: IcsFilterSpec =
    mode === "all"
      ? { type: "all" }
      : mode === "team"
        ? { type: "team", teamKey }
        : { type: "group", group };

  const previewCount = mode === "all" ? 64 : mode === "team" ? 3 : 6;

  function handleDownload() {
    const { filename, icsContent } = buildWwcIcsCalendar({
      filter: activeFilter,
      lang,
    });
    triggerIcsDownload(filename, icsContent);
  }

  return (
    <section
      aria-labelledby="wwc-calendar-sync-heading"
      className="wwc-no-print mt-7 overflow-hidden rounded-lg border border-lineStrong border-t-2 border-t-accent bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 flex-1">
          <p className="wwc-emerald-text font-heading text-[10px] font-extrabold uppercase tracking-[0.18em]">
            {c.badge}
          </p>
          {asSectionHeading ? (
            <h2
              id="wwc-calendar-sync-heading"
              className="mt-1 font-heading text-xl font-extrabold uppercase tracking-wide text-ink sm:text-2xl"
            >
              {c.heading}
            </h2>
          ) : (
            <h3
              id="wwc-calendar-sync-heading"
              className="mt-1 font-heading text-lg font-extrabold uppercase tracking-wide text-ink sm:text-xl"
            >
              {c.heading}
            </h3>
          )}
          <p className="mt-1 max-w-[70ch] text-xs leading-[1.6] text-muted">{c.sub}</p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            data-testid="wwc-download-ics-btn"
            onClick={handleDownload}
            className="rounded-md bg-accent px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
          >
            {c.downloadIcsBtn(previewCount)}
          </button>
          <button
            type="button"
            data-testid="wwc-print-wallchart-btn"
            onClick={() => {
              trackWcmdEvent("wallchart_print", {
                page:
                  typeof window !== "undefined"
                    ? window.location.pathname || "/womens-world-cup-2027"
                    : "/womens-world-cup-2027",
                lang,
              });
              window.print();
            }}
            className="rounded-md border border-lineStrong bg-surfaceRaised px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
          >
            {c.printBtn}
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line/70 pt-3.5">
        <div className="inline-flex flex-wrap gap-1.5" role="group" aria-label={c.badge}>
          <button
            type="button"
            aria-pressed={mode === "all"}
            onClick={() => setMode("all")}
            className={`rounded-md border px-3 py-1.5 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
              mode === "all"
                ? "border-accent bg-accent text-onAccent"
                : "border-line bg-surfaceRaised text-muted hover:text-ink"
            }`}
          >
            {c.modeAll}
          </button>
          <button
            type="button"
            aria-pressed={mode === "team"}
            onClick={() => setMode("team")}
            className={`rounded-md border px-3 py-1.5 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
              mode === "team"
                ? "border-accent bg-accent text-onAccent"
                : "border-line bg-surfaceRaised text-muted hover:text-ink"
            }`}
          >
            {c.modeTeam}
          </button>
          <button
            type="button"
            aria-pressed={mode === "group"}
            onClick={() => setMode("group")}
            className={`rounded-md border px-3 py-1.5 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
              mode === "group"
                ? "border-accent bg-accent text-onAccent"
                : "border-line bg-surfaceRaised text-muted hover:text-ink"
            }`}
          >
            {c.modeGroup}
          </button>
        </div>

        {mode === "team" && (
          <select
            aria-label={c.modeTeam}
            value={teamKey}
            onChange={(e) => setTeamKey(e.target.value)}
            className="rounded-md border border-lineStrong bg-surfaceRaised px-3 py-1.5 text-xs font-semibold text-ink focus:border-accent focus:outline-none"
          >
            {sortedTeams.map((t) => (
              <option key={t.key} value={t.key}>
                {wwcCountryName(t.key, lang, t.name)}
              </option>
            ))}
          </select>
        )}

        {mode === "group" && (
          <select
            aria-label={c.modeGroup}
            value={group}
            onChange={(e) => setGroup(e.target.value as SimGroupLetter)}
            className="rounded-md border border-lineStrong bg-surfaceRaised px-3 py-1.5 text-xs font-semibold text-ink focus:border-accent focus:outline-none"
          >
            {SIM_GROUP_LETTERS.map((g) => (
              <option key={g} value={g}>
                {c.groupPrefix(g)}
              </option>
            ))}
          </select>
        )}

        <span className="ms-auto text-[11px] text-faint">{c.hint}</span>
      </div>
    </section>
  );
}

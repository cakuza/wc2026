"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import { useTimezone } from "@/components/TimezoneProvider";
import type { Lang } from "@/lib/i18n";
import { COMMON_TIMEZONES, formatTimeZoneLabel } from "@/lib/timezone";
import { triggerIcsDownload } from "@/components/wwc2027/WwcCalendarWallchartBar";
import { buildWwcIcsCalendar, getTeamTournamentPath } from "@/lib/wwc2027/calendarIcs";
import { WWC2027_QUALIFIED_TEAMS } from "@/lib/wwc2027/data";
import type { SimTeam } from "@/lib/wwc2027/drawSimulator";
import {
  BRAZIL_HOST_TIMEZONE,
  formatScheduleDate,
  formatViewerLocalKickoff,
  getWwcGroupsPageCopy,
  localizeBrazilCity,
  toBrazilKickoffIso,
} from "@/lib/wwc2027/groupsScheduleData";
import { wwcCountryName } from "@/lib/wwc2027/i18n";
import { getWwcInteractiveCopy } from "@/lib/wwc2027/interactiveI18n";
import { extractLangFromPathname, localizedWwcHref, type WwcSectionPath } from "@/lib/wwc2027/multilingualSeo";

const QUICK_PICK_KEYS = [
  "brazil",
  "united-states",
  "england",
  "spain",
  "germany",
  "france",
  "japan",
  "australia",
  "mexico",
  "canada",
  "sweden",
  "colombia",
] as const;

interface PathCopy {
  eyebrow: string;
  heading: string;
  sub: string;
  selectLabel: string;
  downloadTeamIcs: (teamLabel: string) => string;
  metricGroupSlot: string;
  metricRank: string;
  metricDistance: string;
  metricTemp: string;
  groupMatchesHeading: (teamLabel: string) => string;
  knockoutHeading: string;
  ifFirstBadge: (group: string) => string;
  ifSecondBadge: (group: string) => string;
  r16Label: string;
  qfLabel: string;
  vsGroupSlot: (pos: string, group: string) => string;
  candidatesLabel: string;
}

const PATH_COPY: Record<Lang, PathCopy> = {
  en: {
    eyebrow: "29 Confirmed Nations · Schedule, Flights & Knockout Route",
    heading: "Team Path Inspector & 3-Match Calendar",
    sub: "Select any of the 29 qualified nations to view its exact 3 group-stage dates, Brazil domestic flight distance, temperature swing, and Round of 16 / Quarter-Final route.",
    selectLabel: "Select Qualified Country (29):",
    downloadTeamIcs: (t) => `Download ${t} .ics Calendar (3 Matches)`,
    metricGroupSlot: "Group & Slot",
    metricRank: "FIFA Rank (Dec 7)",
    metricDistance: "Group Flight Distance",
    metricTemp: "June–July Climate Span",
    groupMatchesHeading: (t) => `${t} Confirmed Group Stage Schedule`,
    knockoutHeading: "Knockout Road: Round of 16 & Quarter-Final Scenarios",
    ifFirstBadge: (g) => `If 1st in Group ${g} (Winner)`,
    ifSecondBadge: (g) => `If 2nd in Group ${g} (Runner-Up)`,
    r16Label: "Round of 16",
    qfLabel: "Quarter-Final",
    vsGroupSlot: (pos, g) => `vs ${pos} (Group ${g})`,
    candidatesLabel: "Possible opposing group teams:",
  },
  tr: {
    eyebrow: "29 Kesinleşen Ülke · Fikstür, Uçuş Mesafesi & Eleme Yolu",
    heading: "Takım Yol Haritası & 3 Maçlık Takvim İndirici",
    sub: "Katılımı kesinleşen 29 ülkeden birini seçin; 3 grup maçı tarihini, Brezilya içi uçuş kilometresini, sıcaklık farkını ve gruptan 1. veya 2. çıkarsa Son 16 / Çeyrek Final rotasını görün.",
    selectLabel: "Katılan Ülke Seç (29):",
    downloadTeamIcs: (t) => `${t} .ics Takvimini İndir (3 Maç)`,
    metricGroupSlot: "Grup & Sıra",
    metricRank: "FIFA Sırası (7 Ara)",
    metricDistance: "Grup Uçuş Mesafesi",
    metricTemp: "Haz–Tem İklim Aralığı",
    groupMatchesHeading: (t) => `${t} Kesinleşmiş Grup Maçları`,
    knockoutHeading: "Eleme Yolu: Son 16 ve Çeyrek Final Senaryoları",
    ifFirstBadge: (g) => `${g} Grubu 1.si Olursa`,
    ifSecondBadge: (g) => `${g} Grubu 2.si Olursa`,
    r16Label: "Son 16 Turu",
    qfLabel: "Çeyrek Final",
    vsGroupSlot: (pos, g) => `Rakip: ${pos} (${g} Grubu)`,
    candidatesLabel: "Olası rakip grup takımları:",
  },
  pt: {
    eyebrow: "29 Seleções Confirmadas · Agenda, Voos & Caminho no Mata-Mata",
    heading: "Caminho da Seleção: Jogos, Distância e Calendário (.ics)",
    sub: "Escolha uma das 29 seleções classificadas (Brasil, EUA, Espanha, Inglaterra...) para ver os 3 jogos na fase de grupos, quilometragem aérea, clima e rotas até as quartas.",
    selectLabel: "Selecionar País Classificado (29):",
    downloadTeamIcs: (t) => `Baixar Calendário .ics de ${t} (3 Jogos)`,
    metricGroupSlot: "Grupo e Posição",
    metricRank: "Ranking FIFA (7 Dez)",
    metricDistance: "Distância Aérea na Fase",
    metricTemp: "Amplitude Térmica (Jun–Jul)",
    groupMatchesHeading: (t) => `Jogos Confirmados de ${t} na Fase de Grupos`,
    knockoutHeading: "Caminho no Mata-Mata: Cenários de Oitavas e Quartas",
    ifFirstBadge: (g) => `Se passar em 1º do Grupo ${g}`,
    ifSecondBadge: (g) => `Se passar em 2º do Grupo ${g}`,
    r16Label: "Oitavas de Final",
    qfLabel: "Quartas de Final",
    vsGroupSlot: (pos, g) => `Contra ${pos} (Grupo ${g})`,
    candidatesLabel: "Possíveis adversárias do grupo cruzado:",
  },
  es: {
    eyebrow: "29 Selecciones Confirmadas · Partidos, Vuelos y Cuadro",
    heading: "Ruta de Cada Selección y Calendario de 3 Partidos (.ics)",
    sub: "Elige cualquier selección clasificada para ver sus 3 partidos de grupos, distancia aérea entre sedes, rango térmico y posibles rivales/estadios en octavos y cuartos.",
    selectLabel: "Seleccionar País Clasificado (29):",
    downloadTeamIcs: (t) => `Descargar .ics de ${t} (3 Partidos)`,
    metricGroupSlot: "Grupo y Plaza",
    metricRank: "Ranking FIFA (7 Dic)",
    metricDistance: "Distancia Aérea en Grupos",
    metricTemp: "Rango Climático (Jun–Jul)",
    groupMatchesHeading: (t) => `Partidos Confirmados de ${t} en Grupos`,
    knockoutHeading: "Ruta Eliminatoria: Octavos y Cuartos de Final",
    ifFirstBadge: (g) => `Si termina 1ª del Grupo ${g}`,
    ifSecondBadge: (g) => `Si termina 2ª del Grupo ${g}`,
    r16Label: "Octavos de Final",
    qfLabel: "Cuartos de Final",
    vsGroupSlot: (pos, g) => `Ante ${pos} (Grupo ${g})`,
    candidatesLabel: "Posibles rivales del otro grupo:",
  },
  fr: {
    eyebrow: "29 Nations Qualifiées · Calendrier, Vols & Tableau Final",
    heading: "Parcours par Équipe & Calendrier (.ics)",
    sub: "Sélectionnez l'une des 29 nations qualifiées pour consulter ses 3 matchs de poule, la distance aérienne au Brésil, les températures et son parcours en 8es/quarts.",
    selectLabel: "Choisir une Nation Qualifiée (29) :",
    downloadTeamIcs: (t) => `Télécharger .ics ${t} (3 Matchs)`,
    metricGroupSlot: "Groupe & Place",
    metricRank: "Classement FIFA (7 Déc.)",
    metricDistance: "Distance Aérienne (Poules)",
    metricTemp: "Plage Climatique (Juin–Juil.)",
    groupMatchesHeading: (t) => `Matchs de Poule Confirmés : ${t}`,
    knockoutHeading: "Tableau Final : Scénarios Huitièmes & Quarts",
    ifFirstBadge: (g) => `Si 1re du Groupe ${g}`,
    ifSecondBadge: (g) => `Si 2e du Groupe ${g}`,
    r16Label: "Huitième de finale",
    qfLabel: "Quart de finale",
    vsGroupSlot: (pos, g) => `Contre ${pos} (Groupe ${g})`,
    candidatesLabel: "Adversaires potentiels du groupe croisé :",
  },
  de: {
    eyebrow: "29 Qualifizierte Teams · Spielplan, Flugdistanz & K.-o.-Weg",
    heading: "Team-Fahrplan & 3-Spiele-Kalender (.ics)",
    sub: "Wähle eine der 29 qualifizierten Nationen (Deutschland, USA, Brasilien...) für alle 3 Gruppenspiele, Inlands-Flugkilometer, Klima und Achtel-/Viertelfinal-Route.",
    selectLabel: "Qualifiziertes Team wählen (29):",
    downloadTeamIcs: (t) => `${t} .ics-Kalender laden (3 Spiele)`,
    metricGroupSlot: "Gruppe & Slot",
    metricRank: "FIFA-Rang (7. Dez.)",
    metricDistance: "Gruppen-Flugdistanz",
    metricTemp: "Temperaturspanne (Jun–Jul)",
    groupMatchesHeading: (t) => `Bestätigte Gruppenspiele: ${t}`,
    knockoutHeading: "K.-o.-Pfad: Achtelfinale & Viertelfinale",
    ifFirstBadge: (g) => `Als 1. in Gruppe ${g}`,
    ifSecondBadge: (g) => `Als 2. in Gruppe ${g}`,
    r16Label: "Achtelfinale",
    qfLabel: "Viertelfinale",
    vsGroupSlot: (pos, g) => `Gegen ${pos} (Gruppe ${g})`,
    candidatesLabel: "Mögliche Gegner aus der Kreuzgruppe:",
  },
  ar: {
    eyebrow: "29 منتخباً متأهلاً · المواعيد، المسافات وطريق الإقصائيات",
    heading: "خريطة طريق كل منتخب وتنزيل مواعيده (.ics)",
    sub: "اختر أي منتخب من المنتخبات الـ29 لمعرفة مبارياته الثلاث في المجموعات ومسافة الطيران الداخلي ونطاق الحرارة وطريقه المحتمل في دور الـ16 وربع النهائي.",
    selectLabel: "اختر منتخباً متأهلاً (29):",
    downloadTeamIcs: (t) => `تحميل تقويم ${t} (.ics - 3 مباريات)`,
    metricGroupSlot: "المجموعة والمركز",
    metricRank: "تصنيف فيفا (7 ديسمبر)",
    metricDistance: "مسافة الطيران في المجموعات",
    metricTemp: "نطاق الحرارة (يونيو–يوليو)",
    groupMatchesHeading: (t) => `مباريات ${t} المؤكدة في دور المجموعات`,
    knockoutHeading: "طريق الأدوار الإقصائية: دور الـ16 وربع النهائي",
    ifFirstBadge: (g) => `في حال تصدّر المجموعة ${g}`,
    ifSecondBadge: (g) => `في حال وصافة المجموعة ${g}`,
    r16Label: "دور الـ16",
    qfLabel: "ربع النهائي",
    vsGroupSlot: (pos, g) => `ضد ${pos} (المجموعة ${g})`,
    candidatesLabel: "المنتخبات المحتملة من المجموعة المقابلة:",
  },
  ja: {
    eyebrow: "出場決定29カ国 · 日程・移動距離・決勝Tルート",
    heading: "代表別ロードマップ＆3試合カレンダー登録 (.ics)",
    sub: "出場確定29カ国からチームを選ぶと、グループ3戦の日時・ブラジル国内飛行距離・気温差・1位/2位通過時のラウンド16＆準々決勝ルートを即座に確認できます。",
    selectLabel: "出場決定国を選択 (29):",
    downloadTeamIcs: (t) => `${t}の日程を .ics で保存 (3試合)`,
    metricGroupSlot: "グループ・枠",
    metricRank: "FIFA順位 (12/7)",
    metricDistance: "グループ移動距離",
    metricTemp: "気温幅 (6〜7月)",
    groupMatchesHeading: (t) => `${t} グループステージ確定日程`,
    knockoutHeading: "決勝トーナメント・ルート（R16・準々決勝）",
    ifFirstBadge: (g) => `グループ${g} 1位通過なら`,
    ifSecondBadge: (g) => `グループ${g} 2位通過なら`,
    r16Label: "ラウンド16",
    qfLabel: "準々決勝",
    vsGroupSlot: (pos, g) => `対戦：${pos}（グループ${g}）`,
    candidatesLabel: "対戦候補国：",
  },
};

function defaultTeamForLocale(lang: Lang): string {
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

export function WwcTeamPathInspector() {
  const { lang, locale } = useLang();
  const pathname = usePathname();
  const routeLang = extractLangFromPathname(pathname);
  const wwcHref = (path: WwcSectionPath) => (routeLang ? localizedWwcHref(path, routeLang) : path);
  const copy = PATH_COPY[lang] ?? PATH_COPY.en;
  const gp = getWwcGroupsPageCopy(lang);
  const ui = getWwcInteractiveCopy(lang);
  const { timeZone, setTimeZone } = useTimezone();
  const [mounted, setMounted] = useState(false);

  const [selectedKey, setSelectedKey] = useState<string>(() => defaultTeamForLocale(lang));

  useEffect(() => {
    setMounted(true);
    const h = window.location.hash.replace(/^#/, "").toLowerCase();
    if (!h) return;
    if (h === "uswnt") setSelectedKey("united-states");
    else if (h === "lionesses") setSelectedKey("england");
    else if (h === "selecao") setSelectedKey("brazil");
    else if (h === "matildas") setSelectedKey("australia");
    else if (h.startsWith("team-")) {
      const candidate = h.slice(5);
      if (WWC2027_QUALIFIED_TEAMS.some((t) => t.key === candidate)) {
        setSelectedKey(candidate);
      }
    }
  }, []);

  const tzOptions = useMemo(() => {
    const list: { value: string; label: string }[] = [
      { value: BRAZIL_HOST_TIMEZONE, label: gp.tzBrazilOption },
    ];
    if (
      mounted &&
      timeZone &&
      timeZone !== BRAZIL_HOST_TIMEZONE &&
      !COMMON_TIMEZONES.includes(timeZone)
    ) {
      list.push({ value: timeZone, label: formatTimeZoneLabel(timeZone) });
    }
    for (const tz of COMMON_TIMEZONES) {
      list.push({ value: tz, label: formatTimeZoneLabel(tz) });
    }
    return list;
  }, [gp.tzBrazilOption, mounted, timeZone]);

  const sortedTeams = useMemo(() => {
    return [...WWC2027_QUALIFIED_TEAMS].sort((a, b) =>
      wwcCountryName(a.key, lang, a.name).localeCompare(wwcCountryName(b.key, lang, b.name)),
    );
  }, [lang]);

  const formatSimTeam = (team: SimTeam) => {
    if (team.isPlaceholder) {
      return team.name.replace("Play-Off Winner", ui.simPlayoffWinnerPrefix);
    }
    if (team.key === "north-korea" && lang === "en") return "North Korea";
    if (team.key === "south-korea" && lang === "en") return "South Korea";
    if (team.key === "north-korea" && lang === "tr") return "Kuzey Kore";
    if (team.key === "south-korea" && lang === "tr") return "Güney Kore";
    return wwcCountryName(team.key, lang, team.name);
  };

  const pathData = useMemo(() => getTeamTournamentPath(selectedKey), [selectedKey]);
  const selectedLabel = formatSimTeam(pathData.team);

  function handleDownloadTeamIcs() {
    const { filename, icsContent } = buildWwcIcsCalendar({
      filter: { type: "team", teamKey: selectedKey },
      lang,
    });
    triggerIcsDownload(filename, icsContent);
  }

  return (
    <section
      id="team-path-inspector"
      aria-labelledby="wwc-team-path-heading"
      className="mt-8 overflow-hidden rounded-lg border border-lineStrong border-t-2 border-t-accent bg-surface"
    >
      <div className="border-b border-line bg-surfaceRaised px-5 py-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="wwc-emerald-text font-heading text-[10px] font-extrabold uppercase tracking-[0.18em]">
              {copy.eyebrow}
            </p>
            <h2
              id="wwc-team-path-heading"
              className="mt-1 font-heading text-xl font-extrabold uppercase tracking-wide text-ink sm:text-2xl"
            >
              {copy.heading}
            </h2>
            <p className="mt-1 max-w-[68ch] text-xs leading-[1.6] text-muted sm:text-sm">
              {copy.sub}
            </p>
          </div>
          <button
            type="button"
            data-testid="team-path-download-ics"
            onClick={handleDownloadTeamIcs}
            className="wwc-no-print shrink-0 rounded-md bg-accent px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
          >
            {copy.downloadTeamIcs(selectedLabel)}
          </button>
        </div>
      </div>

      <div className="p-5">
        {/* Quick-Pick Flag Pills + Full 29-Team Select + Timezone Select */}
        <div className="wwc-no-print space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {QUICK_PICK_KEYS.map((key) => {
              const t = WWC2027_QUALIFIED_TEAMS.find((q) => q.key === key);
              if (!t) return null;
              const active = selectedKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedKey(key)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
                    active
                      ? "border-accent bg-accent text-onAccent"
                      : "border-line bg-surfaceRaised text-muted hover:border-lineStrong hover:text-ink"
                  }`}
                >
                  <Flag code={t.code} width={16} height={11} />
                  <span>{wwcCountryName(t.key, lang, t.name)}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex items-center gap-2 text-xs">
              <span className="font-heading text-[11px] font-extrabold uppercase tracking-wider text-muted">
                {copy.selectLabel}
              </span>
              <select
                data-testid="team-path-select"
                value={selectedKey}
                onChange={(e) => setSelectedKey(e.target.value)}
                className="rounded-md border border-lineStrong bg-surfaceRaised px-3 py-1.5 text-xs font-semibold text-ink focus:border-accent focus:outline-none"
              >
                {sortedTeams.map((t) => (
                  <option key={t.key} value={t.key}>
                    {wwcCountryName(t.key, lang, t.name)}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 text-xs">
              <span className="font-heading text-[11px] font-extrabold uppercase tracking-wider text-muted">
                {gp.tzSelectLabel}
              </span>
              <select
                value={mounted ? timeZone : BRAZIL_HOST_TIMEZONE}
                onChange={(e) => setTimeZone(e.target.value)}
                className="rounded-md border border-lineStrong bg-surfaceRaised px-2.5 py-1.5 text-xs font-semibold text-ink focus:border-accent focus:outline-none"
              >
                {tzOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Summary Metrics Strip */}
        <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-md border border-line bg-surfaceRaised px-3.5 py-2.5">
            <dt className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
              {copy.metricGroupSlot}
            </dt>
            <dd className="mt-1 flex items-center gap-2 font-heading text-lg font-black text-ink">
              {pathData.team.code ? <Flag code={pathData.team.code} width={22} height={15} /> : null}
              <span>
                {ui.simGroupLabel(pathData.group)} ({pathData.slotCode})
              </span>
            </dd>
          </div>
          <div className="rounded-md border border-line bg-surfaceRaised px-3.5 py-2.5">
            <dt className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
              {copy.metricRank}
            </dt>
            <dd className="mt-1 font-heading text-lg font-black text-ink tabular-nums">
              #{pathData.team.rank} · {ui.simPotSlot(pathData.team.pot)}
            </dd>
          </div>
          <div className="rounded-md border border-line bg-surfaceRaised px-3.5 py-2.5">
            <dt className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
              {copy.metricDistance}
            </dt>
            <dd className="mt-1 font-heading text-lg font-black text-accentText tabular-nums">
              {pathData.travelDistanceKm.toLocaleString(locale)} km
            </dd>
          </div>
          <div className="rounded-md border border-line bg-surfaceRaised px-3.5 py-2.5">
            <dt className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
              {copy.metricTemp}
            </dt>
            <dd className="mt-1 font-heading text-lg font-black text-ink tabular-nums">
              <span dir="ltr" className="inline-block">
                {pathData.tempRange.minC === pathData.tempRange.maxC
                  ? `${pathData.tempRange.minC}°C`
                  : `${pathData.tempRange.minC}–${pathData.tempRange.maxC}°C`}
              </span>
            </dd>
          </div>
        </dl>

        {/* 3 Group Stage Matches */}
        <h3 className="mt-5 font-heading text-sm font-extrabold uppercase tracking-wider text-ink">
          {copy.groupMatchesHeading(selectedLabel)}
        </h3>
        <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
          {pathData.groupMatches.map((m) => {
            const isoKickoff = toBrazilKickoffIso(m.dateIso, m.kickoffBrt);
            const localKickoff = mounted
              ? formatViewerLocalKickoff(m.dateIso, m.kickoffBrt, timeZone, lang)
              : null;
            return (
              <div
                key={m.matchNumber}
                className="flex flex-col justify-between rounded-md border border-line bg-surfaceRaised/70 p-3.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-heading font-extrabold uppercase text-accentText">
                      #{m.matchNumber} · {gp.matchdayLabel(m.matchday)}
                    </span>
                    <time dateTime={isoKickoff} className="font-heading font-bold text-ink tabular-nums">
                      {formatScheduleDate(m.dateIso, undefined, lang)} · {m.kickoffBrt} BRT
                    </time>
                  </div>
                  {localKickoff ? (
                    <p className="mt-1 text-end">
                      <span
                        dir="ltr"
                        className="inline-block rounded border border-emerald-500/35 bg-emerald-500/10 px-1.5 py-0.5 font-heading text-[10px] font-bold text-emerald-400 tabular-nums"
                      >
                        {localKickoff}
                      </span>
                    </p>
                  ) : null}
                  <div className="mt-2.5 flex items-center gap-2 font-heading text-sm font-black uppercase text-ink">
                    {m.opponent.code ? <Flag code={m.opponent.code} width={22} height={15} /> : null}
                    <span>vs {formatSimTeam(m.opponent)}</span>
                  </div>
                </div>

                <div className="mt-3 border-t border-line/60 pt-2 text-[11px] text-muted">
                  <Link
                    href={`${wwcHref("/womens-world-cup-2027/stadiums")}#${m.stadium.slug}`}
                    className="font-semibold text-ink hover:text-accentText hover:underline"
                  >
                    {m.stadium.name}, {localizeBrazilCity(m.stadium.city, lang)}
                  </Link>
                  <span className="block text-[10px] text-faint">
                    {m.stadium.avgLowC}–{m.stadium.avgHighC}°C · {m.stadium.elevationM} m
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Side-by-Side Knockout Path Matrix (1st vs 2nd) */}
        <h3 className="mt-6 font-heading text-sm font-extrabold uppercase tracking-wider text-ink">
          {copy.knockoutHeading}
        </h3>
        <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
          {[
            { branch: pathData.pathIfFirst, badge: copy.ifFirstBadge(pathData.group), accent: true },
            { branch: pathData.pathIfSecond, badge: copy.ifSecondBadge(pathData.group), accent: false },
          ].map(({ branch, badge, accent }) => {
            const r16Local = mounted
              ? formatViewerLocalKickoff(branch.r16.dateIso, branch.r16.kickoffBrt, timeZone, lang)
              : null;
            return (
              <div
                key={badge}
                className={`rounded-md border p-4 ${
                  accent ? "border-accent/45 bg-accent/5" : "border-line bg-surfaceRaised/50"
                }`}
              >
                <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-wider">
                  {badge}
                </p>
                <div className="mt-2 space-y-2 text-xs">
                  <div className="rounded border border-line/70 bg-surface px-3 py-2">
                    <p className="font-heading text-[11px] font-extrabold uppercase text-ink">
                      {copy.r16Label} (#{branch.r16.matchNumber}) ·{" "}
                      {formatScheduleDate(branch.r16.dateIso, undefined, lang)} · {branch.r16.kickoffBrt} BRT
                      {r16Local ? (
                        <span
                          dir="ltr"
                          className="ms-1.5 inline-block rounded border border-emerald-500/35 bg-emerald-500/10 px-1 py-0.5 text-[10px] font-bold text-emerald-400 tabular-nums"
                        >
                          {r16Local}
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-1 font-semibold text-accentText">
                      {copy.vsGroupSlot(branch.opposingPositionLabel, branch.opposingGroup)}
                    </p>
                    <Link
                      href={`${wwcHref("/womens-world-cup-2027/stadiums")}#${branch.r16.stadiumSlug}`}
                      className="mt-0.5 inline-block text-muted hover:text-ink hover:underline"
                    >
                      {branch.r16.stadium}, {localizeBrazilCity(branch.r16.city, lang)}
                    </Link>
                    <p className="mt-1.5 text-[11px] text-faint">
                      {copy.candidatesLabel}{" "}
                      <span className="text-muted">
                        {branch.candidateOpponents.map(formatSimTeam).join(", ")}
                      </span>
                    </p>
                  </div>

                  <div className="rounded border border-line/70 bg-surface px-3 py-2">
                    <p className="font-heading text-[11px] font-extrabold uppercase text-ink">
                      {copy.qfLabel} (#{branch.qf.matchNumber}) ·{" "}
                      {formatScheduleDate(branch.qf.dateIso, undefined, lang)} · {branch.qf.kickoffBrt} BRT
                    </p>
                    <Link
                      href={`${wwcHref("/womens-world-cup-2027/stadiums")}#${branch.qf.stadiumSlug}`}
                      className="mt-0.5 inline-block text-muted hover:text-ink hover:underline"
                    >
                      {branch.qf.stadium}, {localizeBrazilCity(branch.qf.city, lang)}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

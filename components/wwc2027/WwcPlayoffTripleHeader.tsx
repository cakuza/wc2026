"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import { useTimezone } from "@/components/TimezoneProvider";
import type { Lang } from "@/lib/i18n";
import { PLAYOFF_PATHS, type PlayoffPathId } from "@/lib/wwc2027/bracketPredictor";
import { getOfficialWwcDraw, type SimGroupLetter } from "@/lib/wwc2027/drawSimulator";
import {
  WWC2027_GROUP_FIXTURES,
  formatScheduleDate,
  localizeBrazilCity,
} from "@/lib/wwc2027/groupsScheduleData";
import { wwcCountryName } from "@/lib/wwc2027/i18n";
import {
  extractLangFromPathname,
  localizedWwcHref,
} from "@/lib/wwc2027/multilingualSeo";

interface RabatMatchSpec {
  pathId: PlayoffPathId;
  pathNumber: 1 | 2 | 3;
  utcIso: string;
  utcTime: "13:00" | "16:30" | "20:00";
  pitchNumber: 2 | 3;
  targetGroup: SimGroupLetter;
  targetSlotIndex: 0 | 1 | 2 | 3;
  targetSlotLabel: string;
  debutType: "guaranteed" | "possible" | "veterans";
}

const TZ_PRESET_LABELS: Record<
  Lang,
  {
    utc: string;
    brasilia: string;
    cet: string;
    istanbul: string;
    eastern: string;
    tokyo: string;
  }
> = {
  en: {
    utc: "Rabat / UTC (UTC+0)",
    brasilia: "Brasília (BRT · UTC-3)",
    cet: "Central Europe (CET · UTC+1)",
    istanbul: "İstanbul (TRT · UTC+3)",
    eastern: "US Eastern (EST · UTC-5)",
    tokyo: "Tokyo (JST · UTC+9)",
  },
  tr: {
    utc: "Rabat / UTC (UTC+0)",
    brasilia: "Brezilya (BRT · UTC-3)",
    cet: "Orta Avrupa (CET · UTC+1)",
    istanbul: "İstanbul (TRT · UTC+3)",
    eastern: "ABD Doğu (EST · UTC-5)",
    tokyo: "Tokyo (JST · UTC+9)",
  },
  pt: {
    utc: "Rabat / UTC (UTC+0)",
    brasilia: "Brasília (BRT · UTC-3)",
    cet: "Europa Central (CET · UTC+1)",
    istanbul: "Istambul (TRT · UTC+3)",
    eastern: "EUA Leste (EST · UTC-5)",
    tokyo: "Tóquio (JST · UTC+9)",
  },
  es: {
    utc: "Rabat / UTC (UTC+0)",
    brasilia: "Brasilia (BRT · UTC-3)",
    cet: "Europa Central (CET · UTC+1)",
    istanbul: "Estambul (TRT · UTC+3)",
    eastern: "Este de EE. UU. (EST · UTC-5)",
    tokyo: "Tokio (JST · UTC+9)",
  },
  fr: {
    utc: "Rabat / UTC (UTC+0)",
    brasilia: "Brasilia (BRT · UTC-3)",
    cet: "Europe centrale (CET · UTC+1)",
    istanbul: "Istanbul (TRT · UTC+3)",
    eastern: "Est des É.-U. (EST · UTC-5)",
    tokyo: "Tokyo (JST · UTC+9)",
  },
  de: {
    utc: "Rabat / UTC (UTC+0)",
    brasilia: "Brasília (BRT · UTC-3)",
    cet: "Mitteleuropa (MEZ · UTC+1)",
    istanbul: "Istanbul (TRT · UTC+3)",
    eastern: "US-Ostküste (EST · UTC-5)",
    tokyo: "Tokio (JST · UTC+9)",
  },
  ar: {
    utc: "الرباط / UTC (UTC+0)",
    brasilia: "برازيليا (BRT · UTC-3)",
    cet: "وسط أوروبا (CET · UTC+1)",
    istanbul: "إسطنبول (TRT · UTC+3)",
    eastern: "شرق أمريكا (EST · UTC-5)",
    tokyo: "طوكيو (JST · UTC+9)",
  },
  ja: {
    utc: "ラバト / UTC (UTC+0)",
    brasilia: "ブラジリア (BRT · UTC-3)",
    cet: "中央ヨーロッパ (CET · UTC+1)",
    istanbul: "イスタンブール (TRT · UTC+3)",
    eastern: "米国東部 (EST · UTC-5)",
    tokyo: "東京 (JST · UTC+9)",
  },
};

const RABAT_TRIPLE_HEADER: readonly RabatMatchSpec[] = [
  {
    pathId: "po-path-2",
    pathNumber: 2,
    utcIso: "2027-02-26T13:00:00Z",
    utcTime: "13:00",
    pitchNumber: 3,
    targetGroup: "D",
    targetSlotIndex: 3,
    targetSlotLabel: "D4",
    debutType: "possible",
  },
  {
    pathId: "po-path-1",
    pathNumber: 1,
    utcIso: "2027-02-26T16:30:00Z",
    utcTime: "16:30",
    pitchNumber: 2,
    targetGroup: "A",
    targetSlotIndex: 3,
    targetSlotLabel: "A4",
    debutType: "guaranteed",
  },
  {
    pathId: "po-path-3",
    pathNumber: 3,
    utcIso: "2027-02-26T20:00:00Z",
    utcTime: "20:00",
    pitchNumber: 3,
    targetGroup: "E",
    targetSlotIndex: 1,
    targetSlotLabel: "E2",
    debutType: "veterans",
  },
];

interface PlayoffTripleCopy {
  eyebrow: string;
  heading: string;
  sub: string;
  venueBadge: string;
  tzLabel: string;
  tzViewer: string;
  pathLabel: (n: 1 | 2 | 3) => string;
  pitchLabel: (n: 2 | 3) => string;
  slotPrizeLabel: (group: SimGroupLetter, slot: string) => string;
  tapHint: string;
  selectedPill: string;
  previewPill: string;
  vsPrefix: (oppName: string) => string;
  debutGuaranteed: string;
  debutPossible: string;
  debutVeterans: string;
  brazilPathHeading: (winnerName: string, slot: string) => string;
  openGroupCta: (group: SimGroupLetter) => string;
  scoutingGuideCta: string;
}

const COPY: Record<Lang, PlayoffTripleCopy> = {
  en: {
    eyebrow: "FIFA Inter-Confederation Play-Off Finals · Fri, Feb 26, 2027",
    heading: "Rabat Single-Day Triple-Header (Final 3 World Cup Spots)",
    sub: "Three single-leg knockout finals at Complexe Mohammed VI de Football in Rabat, Morocco lock Spots 30, 31, and 32 into Groups D, A, and E. Choose either nation on a card to see its exact 3-match Brazil 2027 group schedule.",
    venueBadge: "Rabat, Morocco · Local = UTC",
    tzLabel: "Kickoff Timezone",
    tzViewer: "Your Local Time",
    pathLabel: (n) => `Path ${n} Final`,
    pitchLabel: (n) => `Pitch ${n}`,
    slotPrizeLabel: (g, s) => `Winner → Group ${g} (${s})`,
    tapHint: "Choose a finalist to preview Brazil matches:",
    selectedPill: "✓ Previewing",
    previewPill: "○ Preview",
    vsPrefix: (opp) => `vs. ${opp}`,
    debutGuaranteed: "Guarantees 4th WWC Debutant",
    debutPossible: "Venezuela Debut Bid vs 2023 R16",
    debutVeterans: "2023 Debutants vs 3× WWC Veterans",
    brazilPathHeading: (w, s) => `If ${w} wins (${s}) · Brazil Schedule`,
    openGroupCta: (g) => `Open Group ${g} Table →`,
    scoutingGuideCta: "Full Rabat Play-Offs Scouting Guide: 6 Teams, Coaches & Key Players →",
  },
  tr: {
    eyebrow: "FIFA Kıtalararası Play-Off Finalleri · 26 Şubat 2027 Cuma",
    heading: "Rabat Tek Günlük Üçlü Final (Son 3 Dünya Kupası Bileti)",
    sub: "Fas'ın Rabat kentindeki Muhammed VI Futbol Kompleksi'nde oynanacak tek maçlık 3 final; D, A ve E gruplarındaki son 3 ülkeyi (30, 31 ve 32. takımlar) belirler. Brezilya'daki 3 grup maçını görmek için aşağıdan bir ülke seçin.",
    venueBadge: "Rabat, Fas · Yerel = UTC",
    tzLabel: "Saat Dilimi",
    tzViewer: "Cihaz Saatiniz",
    pathLabel: (n) => `Yol ${n} Finali`,
    pitchLabel: (n) => `Saha ${n}`,
    slotPrizeLabel: (g, s) => `Kazanan → ${g} Grubu (${s})`,
    tapHint: "Brezilya maçlarını görmek için finalist seçin:",
    selectedPill: "✓ Seçili",
    previewPill: "○ Seç",
    vsPrefix: (opp) => `– ${opp}`,
    debutGuaranteed: "4. İlk Kez Katılan Ülke Garanti",
    debutPossible: "Venezuela İlk Katılım Peşinde",
    debutVeterans: "2023 Katılımcısı vs 3× Dünya Kupası",
    brazilPathHeading: (w, s) => `${w} kazanırsa (${s}) · Brezilya Maçları`,
    openGroupCta: (g) => `${g} Grubu Tablosunu Aç →`,
    scoutingGuideCta: "Rabat Play-Off Tam Analiz Rehberi: 6 Takım, Teknik Direktörler & Yıldızlar (EN) →",
  },
  pt: {
    eyebrow: "Finais da Repescagem Mundial FIFA · Sex, 26 Fev 2027",
    heading: "Rodada Tripla em Rabat (As 3 Últimas Vagas da Copa)",
    sub: "Três finais em jogo único no Complexo Mohammed VI em Rabat, Marrocos, definem as vagas 30, 31 e 32 nos Grupos D, A e E. Selecione qualquer país abaixo para ver seus 3 jogos no Brasil.",
    venueBadge: "Rabat, Marrocos · Local = UTC",
    tzLabel: "Fuso Horário",
    tzViewer: "Seu Horário Local",
    pathLabel: (n) => `Final Caminho ${n}`,
    pitchLabel: (n) => `Campo ${n}`,
    slotPrizeLabel: (g, s) => `Vencedor → Grupo ${g} (${s})`,
    tapHint: "Escolha uma finalista para ver os jogos no Brasil:",
    selectedPill: "✓ Selecionada",
    previewPill: "○ Simular",
    vsPrefix: (opp) => `× ${opp}`,
    debutGuaranteed: "Garante 4ª Seleção Estreante",
    debutPossible: "Estreia da Venezuela vs Oitavas 2023",
    debutVeterans: "Estreante de 2023 vs 3× Copas",
    brazilPathHeading: (w, s) => `Se ${w} vencer (${s}) · Jogos no Brasil`,
    openGroupCta: (g) => `Ver Grupo ${g} →`,
    scoutingGuideCta: "Guia Completo da Repescagem em Rabat: 6 Seleções, Técnicos e Craques (EN) →",
  },
  es: {
    eyebrow: "Finales del Repechaje Mundial Femenino 2027 · Vie, 26 Feb 2027",
    heading: "Triple Jornada en Rabat (Los 3 Últimos Cupos al Mundial)",
    sub: "Tres finales a partido único en el Complejo Mohammed VI de Rabat (Marruecos) definen los cupos 30, 31 y 32 rumbo a los Grupos D, A y E. Elige una selección en cada tarjeta para ver sus 3 sedes en Brasil.",
    venueBadge: "Rabat, Marruecos · Local = UTC",
    tzLabel: "Zona Horaria",
    tzViewer: "Tu Hora Local",
    pathLabel: (n) => `Final Ruta ${n}`,
    pitchLabel: (n) => `Campo ${n}`,
    slotPrizeLabel: (g, s) => `Ganadora → Grupo ${g} (${s})`,
    tapHint: "Elige finalista para ver su calendario en Brasil:",
    selectedPill: "✓ Activa",
    previewPill: "○ Probar",
    vsPrefix: (opp) => `vs. ${opp}`,
    debutGuaranteed: "Garantiza 4ª Debutante Mundialista",
    debutPossible: "Venezuela Busca Debut vs Octavos 2023",
    debutVeterans: "Debutante 2023 vs 3× Mundialista",
    brazilPathHeading: (w, s) => `Si gana ${w} (${s}) · Sedes en Brasil`,
    openGroupCta: (g) => `Ir al Grupo ${g} →`,
    scoutingGuideCta: "Guía Táctica del Repechaje en Rabat: 6 Selecciones, Técnicos y Figuras (EN) →",
  },
  fr: {
    eyebrow: "Finales des Barrages Intercontinentaux FIFA · Ven. 26 Fév. 2027",
    heading: "Triple Affiche à Rabat (Les 3 Derniers Billets pour le Brésil)",
    sub: "Trois finales sèches au Complexe Mohammed VI de Rabat (Maroc) attribuent les places 30, 31 et 32 dans les Groupes D, A et E. Sélectionnez une nation pour afficher ses 3 matchs de poule au Brésil.",
    venueBadge: "Rabat, Maroc · Heure locale = UTC",
    tzLabel: "Fuseau Horaire",
    tzViewer: "Votre Heure Locale",
    pathLabel: (n) => `Finale Voie ${n}`,
    pitchLabel: (n) => `Terrain ${n}`,
    slotPrizeLabel: (g, s) => `Vainqueure → Groupe ${g} (${s})`,
    tapHint: "Choisissez une finaliste pour voir ses matchs au Brésil :",
    selectedPill: "✓ Choisie",
    previewPill: "○ Tester",
    vsPrefix: (opp) => `contre ${opp}`,
    debutGuaranteed: "4e Nation Néophyte Garantie",
    debutPossible: "Débuts du Venezuela vs 8es 2023",
    debutVeterans: "Néophyte 2023 vs 3× Mondialiste",
    brazilPathHeading: (w, s) => `Si ${w} gagne (${s}) · Matchs au Brésil`,
    openGroupCta: (g) => `Voir le Groupe ${g} →`,
    scoutingGuideCta: "Guide Tactique des Barrages à Rabat : 6 Équipes, Sélectionneurs et Stars (EN) →",
  },
  de: {
    eyebrow: "Interkontinentale FIFA-Playoff-Finals · Fr., 26. Feb. 2027",
    heading: "Dreifach-Entscheidung in Rabat (Die letzten 3 WM-Tickets)",
    sub: "Drei K.-o.-Endspiele im Mohammed-VI.-Fußballkomplex in Rabat (Marokko) vergeben die Startplätze 30, 31 und 32 für die Gruppen D, A und E. Wählen Sie ein Team, um seine 3 Gruppenspiele in Brasilien zu prüfen.",
    venueBadge: "Rabat, Marokko · Ortszeit = UTC",
    tzLabel: "Zeitzone",
    tzViewer: "Ihre Ortszeit",
    pathLabel: (n) => `Pfad ${n} Finale`,
    pitchLabel: (n) => `Platz ${n}`,
    slotPrizeLabel: (g, s) => `Sieger → Gruppe ${g} (${s})`,
    tapHint: "Finalisten wählen, um Brasilien-Termine zu sehen:",
    selectedPill: "✓ Gewählt",
    previewPill: "○ Testen",
    vsPrefix: (opp) => `gg. ${opp}`,
    debutGuaranteed: "Garantiert 4. WM-Debütanten",
    debutPossible: "Venezuelas WM-Debütchance",
    debutVeterans: "WM-Debüt 2023 vs. 3× WM-Erfahrung",
    brazilPathHeading: (w, s) => `Bei Sieg ${w} (${s}) · Spielplan`,
    openGroupCta: (g) => `Zur Gruppe ${g} →`,
    scoutingGuideCta: "Rabat-Playoffs Scouting-Guide: Alle 6 Teams, Trainer & Schlüsselspielerinnen (EN) →",
  },
  ar: {
    eyebrow: "نهائيات الملحق العالمي للفيفا · الجمعة 26 فبراير 2027",
    heading: "ثلاثية الرباط الحاسمة (المقاعد الثلاثة الأخيرة لكأس العالم)",
    sub: "ثلاث مباريات نهائية فاصلة في مركب محمد السادس لكرة القدم بالرباط تحسم المقاعد 30 و31 و32 مباشرة إلى المجموعات D وA وE. اختر أي منتخب أدناه لمعاينة مبارياته الثلاث في البرازيل.",
    venueBadge: "الرباط، المغرب · التوقيت المحلي = UTC",
    tzLabel: "المنطقة الزمنية",
    tzViewer: "توقيتك المحلي",
    pathLabel: (n) => `نهائي المسار ${n}`,
    pitchLabel: (n) => `الملعب ${n}`,
    slotPrizeLabel: (g, s) => `الفائز ← المجموعة ${g} (${s})`,
    tapHint: "اختر أحد المنتخبين لمعاينة جدول البرازيل:",
    selectedPill: "✓ المختار",
    previewPill: "○ معاينة",
    vsPrefix: (opp) => `ضد ${opp}`,
    debutGuaranteed: "يضمن رابع منتخب يشارك لأول مرة",
    debutPossible: "حلم ظهور فنزويلا الأول ضد ثمن نهائي 2023",
    debutVeterans: "ظهور 2023 ضد خبرة 3 مشاركات",
    brazilPathHeading: (w, s) => `في حال فوز ${w} (${s}) · جدول البرازيل`,
    openGroupCta: (g) => `فتح المجموعة ${g} ←`,
    scoutingGuideCta: "دليل تحليل ملحق الرباط الكامل: المنتخبات الـ6 والمدربون وأبرز النجمات (EN) ←",
  },
  ja: {
    eyebrow: "FIFA大陸間プレーオフ決勝 · 2027年2月26日（金）",
    heading: "ラバト1日3連戦（残り3枠の最終決戦カード）",
    sub: "モロッコ・ラバトのムハンマド6世フットボールコンプレックスで行われる一発勝負の3決勝により、グループD・A・Eに入る最後の3カ国（30〜32枠目）が決定。国ボタンを押すとブラジル本大会の3試合日程を確認できます。",
    venueBadge: "モロッコ・ラバト · 現地時間 = UTC",
    tzLabel: "表示タイムゾーン",
    tzViewer: "あなたの現地時間",
    pathLabel: (n) => `パス${n} 決勝`,
    pitchLabel: (n) => `ピッチ${n}`,
    slotPrizeLabel: (g, s) => `勝者 → グループ${g} (${s})`,
    tapHint: "国を選択してブラジルでの3試合を表示：",
    selectedPill: "✓ 表示中",
    previewPill: "○ 試す",
    vsPrefix: (opp) => `対 ${opp}`,
    debutGuaranteed: "W杯初出場国が必ず誕生",
    debutPossible: "ベネズエラ初出場挑戦 vs 2023ベスト16",
    debutVeterans: "2023初出場 vs W杯3度出場国",
    brazilPathHeading: (w, s) => `${w} 勝利時 (${s}) · 本大会3試合`,
    openGroupCta: (g) => `グループ${g}順位表へ →`,
    scoutingGuideCta: "ラバト大陸間プレーオフ完全ガイド：出場6カ国・監督・注目選手分析 (EN) →",
  },
};

function formatUtcInZone(utcIso: string, timeZone: string, lang: Lang): string {
  try {
    const dt = new Date(utcIso);
    const locale = lang === "ar" ? "en-GB" : lang;
    const dayInTarget = new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(dt);
    const timeStr = new Intl.DateTimeFormat(locale, {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZoneName: "short",
    }).format(dt);

    if (dayInTarget !== "2027-02-26") {
      const shortDate = new Intl.DateTimeFormat(locale, {
        timeZone,
        month: "short",
        day: "numeric",
      }).format(dt);
      return `${shortDate} · ${timeStr}`;
    }
    return timeStr;
  } catch {
    return `${utcIso.slice(11, 16)} UTC`;
  }
}

export function WwcPlayoffTripleHeader() {
  const { lang } = useLang();
  const { timeZone: sharedTz, setTimeZone: setSharedTz } = useTimezone();
  const pathname = usePathname();
  const routeLang = extractLangFromPathname(pathname);
  const groupsHref = routeLang
    ? localizedWwcHref("/womens-world-cup-2027/groups", routeLang)
    : "/womens-world-cup-2027/groups";
  const copy = COPY[lang];

  const [mounted, setMounted] = useState(false);
  const [viewerTz, setViewerTz] = useState("UTC");
  const [selectedTz, setSelectedTz] = useState<string>("VIEWER");
  const [pickedContender, setPickedContender] = useState<Record<PlayoffPathId, 0 | 1>>({
    "po-path-2": 0,
    "po-path-1": 0,
    "po-path-3": 0,
  });

  useEffect(() => {
    setMounted(true);
    try {
      const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (detected) setViewerTz(detected);
    } catch {
      // keep UTC fallback
    }
  }, []);

  const officialDraw = useMemo(() => getOfficialWwcDraw(), []);
  const activeTimeZone = selectedTz === "VIEWER" ? (sharedTz || viewerTz) : selectedTz;

  return (
    <section
      id="rabat-playoff-finals"
      aria-labelledby="wwc-rabat-triple-heading"
      className="mt-8 scroll-mt-28 overflow-hidden rounded-xl border border-lineStrong border-t-2 border-t-accent bg-surface"
    >
      {/* Broadcast Header Bar (Clean Timezone Switcher Only — No Confusing .ics Download Trap) */}
      <div className="border-b border-line bg-surfaceRaised px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Flag code="ma" name={wwcCountryName("morocco", lang, "Morocco")} width={20} height={14} />
              <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.18em]">
                {copy.eyebrow}
              </p>
              <span className="rounded border border-lineStrong bg-surface px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider text-muted">
                {copy.venueBadge}
              </span>
            </div>
            <h2
              id="wwc-rabat-triple-heading"
              className="mt-1.5 font-heading text-xl font-black uppercase tracking-wide text-ink sm:text-2xl"
            >
              {copy.heading}
            </h2>
            <p className="mt-1.5 max-w-[76ch] text-xs leading-[1.6] text-muted sm:text-sm">
              {copy.sub}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-1 lg:items-end">
            <label
              htmlFor="rabat-tz-select"
              className="font-heading text-[10px] font-bold uppercase tracking-widest text-faint"
            >
              {copy.tzLabel}
            </label>
            <select
              id="rabat-tz-select"
              value={selectedTz}
              onChange={(e) => {
                const val = e.target.value;
                setSelectedTz(val);
                if (val !== "VIEWER") {
                  setSharedTz(val);
                }
              }}
              className="rounded-md border border-lineStrong bg-surface px-3 py-2 text-xs font-semibold text-ink focus:border-accent focus:outline-none"
            >
              <option value="VIEWER">
                {copy.tzViewer} {mounted ? `(${sharedTz || viewerTz})` : "(UTC)"}
              </option>
              <option value="UTC">{TZ_PRESET_LABELS[lang].utc}</option>
              <option value="America/Sao_Paulo">{TZ_PRESET_LABELS[lang].brasilia}</option>
              <option value="Europe/Paris">{TZ_PRESET_LABELS[lang].cet}</option>
              <option value="Europe/Istanbul">{TZ_PRESET_LABELS[lang].istanbul}</option>
              <option value="America/New_York">{TZ_PRESET_LABELS[lang].eastern}</option>
              <option value="Asia/Tokyo">{TZ_PRESET_LABELS[lang].tokyo}</option>
            </select>
          </div>
        </div>
      </div>

      {/* 3 Chronological Match Cards */}
      <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-3">
        {RABAT_TRIPLE_HEADER.map((match) => {
          const pathSpec = PLAYOFF_PATHS.find((p) => p.id === match.pathId)!;
          const activeChoice = pickedContender[match.pathId];
          const chosenTeam = pathSpec.options[activeChoice];
          const chosenName = chosenTeam.names[lang] ?? chosenTeam.names.en;
          const localTimeBadge = mounted
            ? formatUtcInZone(match.utcIso, activeTimeZone, lang)
            : `${match.utcTime} UTC`;

          const targetGroupObj = officialDraw.groups.find((g) => g.group === match.targetGroup);
          const slotFixtures = WWC2027_GROUP_FIXTURES.filter(
            (fx) =>
              fx.group === match.targetGroup &&
              (fx.homeSlot === match.targetSlotIndex || fx.awaySlot === match.targetSlotIndex),
          );

          const debutText =
            match.debutType === "guaranteed"
              ? copy.debutGuaranteed
              : match.debutType === "possible"
                ? copy.debutPossible
                : copy.debutVeterans;

          return (
            <article
              key={match.pathId}
              className="flex flex-col justify-between rounded-xl border border-line bg-surfaceRaised/60 p-4 transition hover:border-lineStrong"
            >
              <div>
                {/* Top Strip: Path + Pitch + UTC & Viewer Kickoff */}
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded bg-accent/15 px-2 py-0.5 font-heading text-[10px] font-extrabold uppercase tracking-wider text-accentText">
                      {copy.pathLabel(match.pathNumber)}
                    </span>
                    <span className="rounded border border-line bg-surface px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider text-muted">
                      {copy.pitchLabel(match.pitchNumber)}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <time
                      dateTime={match.utcIso}
                      dir="ltr"
                      className="rounded border border-lineStrong bg-surface px-2 py-0.5 font-heading text-[11px] font-extrabold text-ink tabular-nums"
                    >
                      {match.utcTime} UTC
                    </time>
                    {mounted && activeTimeZone !== "UTC" ? (
                      <span
                        dir="ltr"
                        className="rounded border border-emerald-500/35 bg-emerald-500/10 px-1.5 py-0.5 font-heading text-[10.5px] font-bold text-emerald-400 tabular-nums"
                      >
                        {localTimeBadge}
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Debut / Context Pill */}
                <p className="wwc-emerald-text mt-2.5 font-heading text-[10.5px] font-extrabold uppercase tracking-wider">
                  {debutText}
                </p>

                {/* Clear Interactive Prompt */}
                <p className="mt-1 text-xs font-semibold text-muted">{copy.tapHint}</p>

                {/* Interactive Contender Radio Buttons with Clear ○ / ✓ Affordance */}
                <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label={copy.tapHint}>
                  {pathSpec.options.map((opt, idx) => {
                    const choiceIdx = idx as 0 | 1;
                    const isSelected = activeChoice === choiceIdx;
                    const optName = opt.names[lang] ?? opt.names.en;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => {
                          setPickedContender((prev) => ({
                            ...prev,
                            [match.pathId]: choiceIdx,
                          }));
                        }}
                        className={`flex cursor-pointer flex-col items-start justify-between rounded-lg border p-2.5 text-start transition ${
                          isSelected
                            ? "border-accent bg-accent/10 ring-1 ring-accent"
                            : "border-lineStrong bg-surface hover:border-accent/60 hover:bg-hover"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-1.5">
                          <Flag code={opt.code} name={optName} width={28} height={19} />
                          <div className="flex items-center gap-1">
                            <span className="font-heading text-[9px] font-bold uppercase tracking-wider text-faint">
                              {opt.confed}
                            </span>
                            <span dir="ltr" className="rounded bg-surfaceRaised px-1.5 py-0.5 font-heading text-[9.5px] font-bold uppercase text-faint tabular-nums">
                              #{opt.rank}
                            </span>
                          </div>
                        </div>
                        <div className="mt-2 min-w-0 w-full">
                          <p className="truncate font-heading text-xs font-black uppercase tracking-wide text-ink">
                            {optName}
                          </p>
                          <span
                            className={`mt-1.5 block w-full truncate whitespace-nowrap rounded px-1.5 py-0.5 text-center font-heading text-[9.5px] font-extrabold uppercase tracking-wider ${
                              isSelected
                                ? "bg-accent text-onAccent"
                                : "border border-lineStrong bg-surfaceRaised text-muted"
                            }`}
                          >
                            {isSelected ? copy.selectedPill : copy.previewPill}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Brazil 2027 Group Destination & 3-Match Preview */}
              <div className="mt-3.5 rounded-lg border border-line border-s-2 border-s-accent bg-surface p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-[10.5px] font-extrabold uppercase tracking-wider text-accentText">
                    {copy.slotPrizeLabel(match.targetGroup, match.targetSlotLabel)}
                  </span>
                  <Flag code={chosenTeam.code} name={chosenName} width={18} height={12} />
                </div>
                <p className="mt-1 font-heading text-xs font-extrabold uppercase text-ink">
                  {copy.brazilPathHeading(chosenName, match.targetSlotLabel)}
                </p>

                <ul className="mt-2 space-y-1.5 border-t border-line/70 pt-2 text-[11px]">
                  {slotFixtures.map((fx) => {
                    const oppSlot =
                      fx.homeSlot === match.targetSlotIndex ? fx.awaySlot : fx.homeSlot;
                    const oppTeam = targetGroupObj?.teams[oppSlot];
                    const oppName = oppTeam
                      ? wwcCountryName(oppTeam.key, lang, oppTeam.name)
                      : "TBD";
                    const city = fx.lockedVenueCity
                      ? localizeBrazilCity(fx.lockedVenueCity, lang)
                      : "";
                    return (
                      <li
                        key={fx.id}
                        className="flex items-center justify-between gap-2 text-muted"
                      >
                        <span className="flex min-w-0 items-center gap-1.5 font-semibold text-ink">
                          {oppTeam?.code ? (
                            <Flag code={oppTeam.code} name={oppName} width={15} height={10} />
                          ) : null}
                          <span className="truncate">{copy.vsPrefix(oppName)}</span>
                        </span>
                        <span className="shrink-0 text-[10.5px] text-faint tabular-nums">
                          {formatScheduleDate(fx.dateIso, undefined, lang)} · {city}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <Link
                  href={`${groupsHref}#group-${match.targetGroup.toLowerCase()}`}
                  className="mt-2.5 inline-block font-heading text-[11px] font-extrabold uppercase tracking-wider text-accentText hover:underline"
                >
                  {copy.openGroupCta(match.targetGroup)}
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {!pathname?.endsWith("/playoffs") ? (
        <div className="flex items-center justify-between gap-3 border-t border-line bg-surfaceRaised px-4 py-3 sm:px-6">
          <Link
            href="/womens-world-cup-2027/playoffs"
            hrefLang={lang === "en" ? undefined : "en"}
            className="font-heading text-xs font-extrabold uppercase tracking-wider text-accentText hover:underline sm:text-[13px]"
          >
            {copy.scoutingGuideCta}
          </Link>
        </div>
      ) : null}
    </section>
  );
}

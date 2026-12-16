"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import { countryName, type Lang } from "@/lib/i18n";
import { TEAMS, slugFor } from "@/lib/teams";
import {
  WWC2027_CONFEDERATIONS,
  WWC2027_QUALIFIED_TEAMS,
  WWC2027_STADIUMS,
} from "@/lib/wwc2027/data";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import { localizePlayoffContender } from "@/lib/wwc2027/localizedData";
import { localizedWwcHref } from "@/lib/wwc2027/multilingualSeo";

const GLOBAL_PO_CODES: Record<string, string> = {
  Austria: "at",
  "El Salvador": "sv",
  Ghana: "gh",
  Haiti: "ht",
  "South Africa": "za",
  Venezuela: "ve",
};

type SearchCopy = {
  button: string;
  placeholder: string;
  empty: string;
  close: string;
  catTool: string;
  catTeam27: string;
  catStadium27: string;
  catMatch26: string;
  catTeam26: string;
  hint: string;
  drawSim: string;
  potCalc: string;
  final26: string;
  third26: string;
  topScorers26: string;
  bracket26: string;
  compare26: string;
  subDrawSim: string;
  subPotCalc: string;
  subFinal26: string;
  subThird26: string;
  subScorers26: string;
  subBracket26: string;
  subCompare26: string;
  subUefa27: string;
  subGroup26: (g: string) => string;
};

const SEARCH_COPY: Record<Lang, SearchCopy> = {
  en: {
    button: "Search",
    placeholder: "Search teams, stadiums, 2026 final, draw simulator...",
    empty: "No matching team, stadium, or page.",
    close: "Close search",
    catTool: "Tools",
    catTeam27: "2027 Team",
    catStadium27: "2027 Stadium",
    catMatch26: "2026 Match",
    catTeam26: "2026 Team",
    hint: "↑↓ navigate · Enter open · Esc close",
    drawSim: "Dec 11 Draw & Knockout Simulator",
    potCalc: "Dec 5 UEFA Play-Off Results (29/32)",
    final26: "2026 Final: Spain 1–0 Argentina (106' Ferran Torres)",
    third26: "2026 Third Place: France 4–6 England",
    topScorers26: "2026 Golden Boot & Top Scorers (Mbappé)",
    bracket26: "2026 Complete Knockout Bracket",
    compare26: "2026 Team Comparison Tool",
    subDrawSim: "2027 Brazil · Groups A–H & Knockout Elo",
    subPotCalc: "2027 Brazil · 7 Direct + Austria Global PO",
    subFinal26: "2026 Vault · MetLife Stadium",
    subThird26: "2026 Vault · Hard Rock Stadium",
    subScorers26: "2026 Vault · Golden Boot",
    subBracket26: "2026 Vault · R32 to Final",
    subCompare26: "2026 Vault · Head-to-Head",
    subUefa27: "2027 · UEFA Play-Off Results",
    subGroup26: (g) => `2026 · Group ${g}`,
  },
  tr: {
    button: "Ara",
    placeholder: "Takım, stadyum, 2026 finali, kura simülatörü ara...",
    empty: "Eşleşen takım, stadyum veya sayfa bulunamadı.",
    close: "Aramayı kapat",
    catTool: "Araç",
    catTeam27: "2027 Takım",
    catStadium27: "2027 Stadyum",
    catMatch26: "2026 Maç",
    catTeam26: "2026 Takım",
    hint: "↑↓ seç · Enter aç · Esc kapat",
    drawSim: "11 Aralık Kura & Eleme Simülatörü",
    potCalc: "5 Aralık UEFA Play-Off Sonuçları (29/32)",
    final26: "2026 Finali: İspanya 1–0 Arjantin (106' Ferran Torres)",
    third26: "2026 Üçüncülük: Fransa 4–6 İngiltere",
    topScorers26: "2026 Gol Krallığı (Kylian Mbappé)",
    bracket26: "2026 Tam Eleme Ağacı",
    compare26: "2026 Takım Kıyaslama Aracı",
    subDrawSim: "2027 Brezilya · A–H Grupları & Eleme Elo",
    subPotCalc: "2027 Brezilya · 7 Doğrudan + Avusturya Play-Off",
    subFinal26: "2026 Arşiv · MetLife Stadyumu",
    subThird26: "2026 Arşiv · Hard Rock Stadyumu",
    subScorers26: "2026 Arşiv · Altın Ayakkabı",
    subBracket26: "2026 Arşiv · Son 32'den Finale",
    subCompare26: "2026 Arşiv · Karşılaştırma",
    subUefa27: "2027 · UEFA Play-Off Sonucu",
    subGroup26: (g) => `2026 · ${g} Grubu`,
  },
  es: {
    button: "Buscar",
    placeholder: "Buscar equipos, estadios, final 2026, simulador...",
    empty: "No hay resultados.",
    close: "Cerrar búsqueda",
    catTool: "Herramienta",
    catTeam27: "Equipo 2027",
    catStadium27: "Estadio 2027",
    catMatch26: "Partido 2026",
    catTeam26: "Equipo 2026",
    hint: "↑↓ mover · Enter abrir · Esc cerrar",
    drawSim: "Simulador de Sorteo 11 Dic",
    potCalc: "Resultados Playoffs UEFA 5 Dic (29/32)",
    final26: "Final 2026: España 1–0 Argentina (106' Ferran Torres)",
    third26: "Tercer puesto 2026: Francia 4–6 Inglaterra",
    topScorers26: "Bota de Oro y Goleadores 2026",
    bracket26: "Cuadro Eliminatorio 2026",
    compare26: "Comparador de Equipos 2026",
    subDrawSim: "Brasil 2027 · Grupos A–H y Elo",
    subPotCalc: "Brasil 2027 · 7 Directas + Austria Repechaje",
    subFinal26: "Archivo 2026 · MetLife Stadium",
    subThird26: "Archivo 2026 · Hard Rock Stadium",
    subScorers26: "Archivo 2026 · Bota de Oro",
    subBracket26: "Archivo 2026 · Eliminatorias",
    subCompare26: "Archivo 2026 · Cara a cara",
    subUefa27: "2027 · Resultados Playoff UEFA",
    subGroup26: (g) => `2026 · Grupo ${g}`,
  },
  fr: {
    button: "Rechercher",
    placeholder: "Équipes, stades, finale 2026, simulateur de tirage...",
    empty: "Aucun résultat.",
    close: "Fermer",
    catTool: "Outil",
    catTeam27: "Équipe 2027",
    catStadium27: "Stade 2027",
    catMatch26: "Match 2026",
    catTeam26: "Équipe 2026",
    hint: "↑↓ naviguer · Entrée ouvrir · Échap fermer",
    drawSim: "Simulateur de Tirage 11 Déc",
    potCalc: "Résultats Barrages UEFA 5 Déc (29/32)",
    final26: "Finale 2026 : Espagne 1–0 Argentine (106' Ferran Torres)",
    third26: "3e place 2026 : France 4–6 Angleterre",
    topScorers26: "Meilleurs buteurs 2026 (Mbappé)",
    bracket26: "Tableau final 2026",
    compare26: "Comparateur d'équipes 2026",
    subDrawSim: "Brésil 2027 · Groupes A–H & Elo",
    subPotCalc: "Brésil 2027 · 7 Directes + Autriche Barrage",
    subFinal26: "Archives 2026 · MetLife Stadium",
    subThird26: "Archives 2026 · Hard Rock Stadium",
    subScorers26: "Archives 2026 · Soulier d'Or",
    subBracket26: "Archives 2026 · Phase finale",
    subCompare26: "Archives 2026 · Face-à-face",
    subUefa27: "2027 · Résultat Barrage UEFA",
    subGroup26: (g) => `2026 · Groupe ${g}`,
  },
  de: {
    button: "Suchen",
    placeholder: "Teams, Stadien, Finale 2026, Auslosungssimulator...",
    empty: "Keine Treffer gefunden.",
    close: "Suche schließen",
    catTool: "Tool",
    catTeam27: "2027 Team",
    catStadium27: "2027 Stadion",
    catMatch26: "2026 Spiel",
    catTeam26: "2026 Team",
    hint: "↑↓ wählen · Enter öffnen · Esc schließen",
    drawSim: "Auslosungs- & K.o.-Simulator (11. Dez.)",
    potCalc: "UEFA-Playoff-Ergebnisse 5. Dez. (29/32)",
    final26: "Finale 2026: Spanien 1–0 Argentinien (106' Ferran Torres)",
    third26: "Spiel um Platz 3: Frankreich 4–6 England",
    topScorers26: "Torschützenliste 2026 (Mbappé)",
    bracket26: "K.o.-Baum 2026",
    compare26: "Team-Vergleich 2026",
    subDrawSim: "Brasilien 2027 · Gruppen A–H & Elo",
    subPotCalc: "Brasilien 2027 · 7 Direkt + Österreich Playoff",
    subFinal26: "Archiv 2026 · MetLife Stadium",
    subThird26: "Archiv 2026 · Hard Rock Stadium",
    subScorers26: "Archiv 2026 · Goldener Schuh",
    subBracket26: "Archiv 2026 · K.o.-Runde",
    subCompare26: "Archiv 2026 · Direktvergleich",
    subUefa27: "2027 · UEFA-Playoff-Ergebnis",
    subGroup26: (g) => `2026 · Gruppe ${g}`,
  },
  pt: {
    button: "Buscar",
    placeholder: "Seleções, estádios, final 2026, simulador do sorteio...",
    empty: "Nenhum resultado encontrado.",
    close: "Fechar busca",
    catTool: "Ferramenta",
    catTeam27: "Seleção 2027",
    catStadium27: "Estádio 2027",
    catMatch26: "Jogo 2026",
    catTeam26: "Seleção 2026",
    hint: "↑↓ navegar · Enter abrir · Esc fechar",
    drawSim: "Simulador do Sorteio 11 Dez",
    potCalc: "Resultados Playoffs UEFA 5 Dez (29/32)",
    final26: "Final 2026: Espanha 1–0 Argentina (106' Ferran Torres)",
    third26: "3º Lugar 2026: França 4–6 Inglaterra",
    topScorers26: "Artilharia 2026 (Mbappé)",
    bracket26: "Chaveamento 2026",
    compare26: "Comparar Seleções 2026",
    subDrawSim: "Brasil 2027 · Grupos A–H e Elo",
    subPotCalc: "Brasil 2027 · 7 Diretas + Áustria Repescagem",
    subFinal26: "Arquivo 2026 · MetLife Stadium",
    subThird26: "Arquivo 2026 · Hard Rock Stadium",
    subScorers26: "Arquivo 2026 · Chuteira de Ouro",
    subBracket26: "Arquivo 2026 · Mata-mata",
    subCompare26: "Arquivo 2026 · Confronto direto",
    subUefa27: "2027 · Resultado Playoff UEFA",
    subGroup26: (g) => `2026 · Grupo ${g}`,
  },
  ar: {
    button: "بحث",
    placeholder: "ابحث عن المنتخبات والملاعب ونهائي 2026 ومحاكي القرعة...",
    empty: "لا توجد نتائج مطابقة.",
    close: "إغلاق البحث",
    catTool: "أداة",
    catTeam27: "منتخب 2027",
    catStadium27: "ملعب 2027",
    catMatch26: "مباراة 2026",
    catTeam26: "منتخب 2026",
    hint: "↑↓ تنقل · Enter فتح · Esc إغلاق",
    drawSim: "محاكي قرعة 11 ديسمبر",
    potCalc: "نتائج ملحق أوروبا 5 ديسمبر (29/32)",
    final26: "نهائي 2026: إسبانيا 1–0 الأرجنتين",
    third26: "المركز الثالث 2026: فرنسا 4–6 إنجلترا",
    topScorers26: "هدافو كأس العالم 2026",
    bracket26: "مسار الأدوار الإقصائية 2026",
    compare26: "مقارنة المنتخبات 2026",
    subDrawSim: "البرازيل 2027 · المجموعات A–H",
    subPotCalc: "البرازيل 2027 · 7 متأهلين + النمسا للملحق",
    subFinal26: "أرشيف 2026 · ملعب ميتلايف",
    subThird26: "أرشيف 2026 · ملعب هارد روك",
    subScorers26: "أرشيف 2026 · الحذاء الذهبي",
    subBracket26: "أرشيف 2026 · الأدوار الإقصائية",
    subCompare26: "أرشيف 2026 · مقارنة المنتخبات",
    subUefa27: "2027 · نتائج ملحق أوروبا",
    subGroup26: (g) => `2026 · المجموعة ${g}`,
  },
  ja: {
    button: "検索",
    placeholder: "代表チーム、スタジアム、2026決勝、抽選シミュレーター...",
    empty: "該当する結果が見つかりません。",
    close: "検索を閉じる",
    catTool: "ツール",
    catTeam27: "2027 代表",
    catStadium27: "2027 会場",
    catMatch26: "2026 試合",
    catTeam26: "2026 代表",
    hint: "↑↓ 選択 · Enter 開く · Esc 閉じる",
    drawSim: "12月11日 組み合わせ抽選シミュレーター",
    potCalc: "12月5日 欧州プレーオフ結果 (29/32)",
    final26: "2026 決勝: スペイン 1–0 アルゼンチン",
    third26: "2026 3位決定戦: フランス 4–6 イングランド",
    topScorers26: "2026 得点王ランキング",
    bracket26: "2026 決勝トーナメント表",
    compare26: "2026 チーム比較ツール",
    subDrawSim: "ブラジル2027 · グループA–H & Elo",
    subPotCalc: "ブラジル2027 · 直接出場7カ国＋オーストリアPO",
    subFinal26: "2026アーカイブ · メットライフ",
    subThird26: "2026アーカイブ · ハードロック",
    subScorers26: "2026アーカイブ · ゴールデンブーツ",
    subBracket26: "2026アーカイブ · 決勝トーナメント",
    subCompare26: "2026アーカイブ · チーム比較",
    subUefa27: "2027 · 欧州プレーオフ結果",
    subGroup26: (g) => `2026 · グループ${g}`,
  },
};

type SearchItem = {
  id: string;
  label: string;
  sub: string;
  href: string;
  edition: "2027" | "2026";
  category: string;
  flagCode?: string;
  keywords: string;
};

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function QuickSearch({ fullWidth = false }: { fullWidth?: boolean } = {}) {
  const { lang, locale, country } = useLang();
  const router = useRouter();
  const copy = SEARCH_COPY[lang] ?? SEARCH_COPY.en;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  const items = useMemo<SearchItem[]>(() => {
    const wwc = getWwcCopy(lang);
    const scheduleHref = localizedWwcHref("/womens-world-cup-2027/schedule", lang);
    const groupsHref = localizedWwcHref("/womens-world-cup-2027/groups", lang);
    const bracketHref = localizedWwcHref("/womens-world-cup-2027/bracket", lang);
    const watchHref = localizedWwcHref("/womens-world-cup-2027/how-to-watch", lang);
    const drawHref = localizedWwcHref("/womens-world-cup-2027/draw", lang);
    const teamsHref = localizedWwcHref("/womens-world-cup-2027/teams", lang);
    const stadiumsHref = localizedWwcHref("/womens-world-cup-2027/stadiums", lang);
    const ticketsHref = localizedWwcHref("/womens-world-cup-2027/tickets", lang);
    const list: SearchItem[] = [
      // Core interactive tools & landmark pages
      {
        id: "tool-schedule-27",
        label: `${wwc.navLabel} — ${wwc.crumbSchedule}`,
        sub: "Jun 24 – Jul 25, 2027 · .ics & Printable A4",
        href: scheduleHref,
        edition: "2027",
        category: copy.catTool,
        flagCode: "br",
        keywords: "schedule fikstur tabela calendario calendrier spielplan 64 matches printable a4 wallchart ics calendar dates",
      },
      {
        id: "tool-bracket-27",
        label: `${wwc.navLabel} — ${wwc.crumbBracket}`,
        sub: "R16 to Jul 25 Maracanã Final · Top-4 & PNG",
        href: bracketHref,
        edition: "2027",
        category: copy.catTool,
        flagCode: "br",
        keywords: "bracket knockout wallchart eleme agaci chaveamento cuadro tableau turnierbaum predictor simulator 2027",
      },
      {
        id: "tool-watch-27",
        label: `${wwc.navLabel} — ${wwc.crumbWatch}`,
        sub: "Netflix · BBC & ITV · Globo · CazéTV · RTVE · M6",
        href: watchHref,
        edition: "2027",
        category: copy.catTool,
        flagCode: "br",
        keywords: "how to watch tv stream broadcast channel netflix bbc itv globo cazetv sportv rtve m6 paramount network 10 hangi kanalda onde assistir donde ver",
      },
      {
        id: "tool-groups-27",
        label: `${wwc.navLabel} — ${wwc.subGroups} (A–H)`,
        sub: "Official Dec 11 Rio Final Draw Standings",
        href: groupsHref,
        edition: "2027",
        category: copy.catTool,
        flagCode: "br",
        keywords: "groups gruplar grupos groupes gruppen a b c d e f g h draw",
      },
      {
        id: "tool-draw-sim",
        label: copy.drawSim,
        sub: copy.subDrawSim,
        href: `${drawHref}#draw-simulator`,
        edition: "2027",
        category: copy.catTool,
        flagCode: "br",
        keywords: "draw simulator kura simulatoru pot torba rio mam elo zanara",
      },
      {
        id: "tool-tickets-27",
        label: `${wwc.navLabel} — ${wwc.crumbTickets}`,
        sub: "FIFA.com/tickets · 1M+ Sold · BRL & PIX",
        href: ticketsHref,
        edition: "2027",
        category: copy.catTool,
        flagCode: "br",
        keywords: "tickets ingressos bilet entradas billets fifa visa presale brazil currency brl real travel zanara mascot",
      },
      {
        id: "tool-pot-calc",
        label: copy.potCalc,
        sub: copy.subPotCalc,
        href: `${teamsHref}#uefa-playoffs`,
        edition: "2027",
        category: copy.catTool,
        keywords: "uefa playoff results 29 england sweden netherlands iceland ireland austria",
      },
      {
        id: "match-104",
        label: copy.final26,
        sub: copy.subFinal26,
        href: "/matches/match-104",
        edition: "2026",
        category: copy.catMatch26,
        flagCode: "es",
        keywords: "final spain argentina ispanya arjantin ferran torres 106 champion sampiyon",
      },
      {
        id: "match-103",
        label: copy.third26,
        sub: copy.subThird26,
        href: "/matches/match-103",
        edition: "2026",
        category: copy.catMatch26,
        flagCode: "gb-eng",
        keywords: "third place france england fransa ingiltere saka mbappe bellingham 6-4 4-6",
      },
      {
        id: "tool-scorers-26",
        label: copy.topScorers26,
        sub: copy.subScorers26,
        href: "/stats/top-scorers",
        edition: "2026",
        category: copy.catTool,
        keywords: "top scorers golden boot gol kralligi mbappe saka ferran torres",
      },
      {
        id: "tool-bracket-26",
        label: copy.bracket26,
        sub: copy.subBracket26,
        href: "/bracket",
        edition: "2026",
        category: copy.catTool,
        keywords: "bracket knockout eleme agaci tur tablosu",
      },
      {
        id: "tool-compare-26",
        label: copy.compare26,
        sub: copy.subCompare26,
        href: "/stats/compare",
        edition: "2026",
        category: copy.catTool,
        keywords: "compare kiyasla head to head stats istatistik",
      },
    ];

    // 2027 Brazil stadiums
    for (const st of WWC2027_STADIUMS) {
      list.push({
        id: `st27-${st.slug}`,
        label: `${st.name} (${st.city})`,
        sub: `${st.capacity.toLocaleString(locale)} · ${st.avgTempC}°C`,
        href: `${stadiumsHref}#${st.slug}`,
        edition: "2027",
        category: copy.catStadium27,
        flagCode: "br",
        keywords: `${st.name} ${st.officialTournamentName} ${st.city} ${st.state} stadium stadyum brazil brezilya`,
      });
    }

    // 2027 qualified teams (all 29 confirmed)
    for (const t of WWC2027_QUALIFIED_TEAMS) {
      const loc = wwcCountryName(t.key, lang, t.name);
      list.push({
        id: `t27-${t.key}`,
        label: loc,
        sub: `2027 · ${t.confederation}`,
        href: `${teamsHref}#team-${t.key}`,
        edition: "2027",
        category: copy.catTeam27,
        flagCode: t.code,
        keywords: `${loc} ${t.name} ${t.key} ${t.confederation} 2027 women kadinlar`,
      });
    }

    // 2027 Global Play-Off finalists (all 6 teams competing for the final 3 spots in Feb–Mar 2027)
    const contenders = WWC2027_CONFEDERATIONS.find((c) => c.id === "PLAYOFF")?.activeContenders ?? [];
    for (const name of contenders) {
      const loc = localizePlayoffContender(name, lang);
      list.push({
        id: `gp27-${name.toLowerCase().replace(/\s+/g, "-")}`,
        label: loc,
        sub: `2027 · ${wwc.statusGlobalPlayoff}`,
        href: teamsHref,
        edition: "2027",
        category: copy.catTeam27,
        flagCode: GLOBAL_PO_CODES[name],
        keywords: `${loc} ${name} playoff global inter-confederation 2027`,
      });
    }

    // 2026 Vault teams (all 48)
    for (const t of TEAMS) {
      const enName = countryName(t.key, "en");
      const loc = lang === "en" ? enName : country(t.key);
      list.push({
        id: `t26-${t.key}`,
        label: loc,
        sub: copy.subGroup26(t.group),
        href: `/teams/${slugFor(t.key)}`,
        edition: "2026",
        category: copy.catTeam26,
        flagCode: t.code,
        keywords: `${loc} ${enName} ${t.key} ${t.featuredPlayer ?? ""} ${t.coach ?? ""} group ${t.group} 2026`,
      });
    }

    return list;
  }, [copy, lang, locale, country]);

  const filtered = useMemo(() => {
    const q = normalizeText(query.trim());
    if (!q) return items.slice(0, 8);
    const terms = q.split(/\s+/).filter(Boolean);
    return items
      .filter((item) => {
        const hay = normalizeText(`${item.label} ${item.sub} ${item.keywords}`);
        return terms.every((term) => hay.includes(term));
      })
      .slice(0, 10);
  }, [items, query]);

  const navigate = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router],
  );

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      navigate(filtered[activeIndex].href);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={copy.button}
        className={`flex items-center gap-2 rounded-md border border-line bg-surfaceRaised text-xs font-semibold text-muted transition hover:border-lineStrong hover:text-ink ${
          fullWidth ? "h-10 w-full justify-between px-3" : "h-9 px-2 sm:px-2.5"
        }`}
      >
        <span className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 shrink-0"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className={fullWidth ? "inline" : "hidden xl:inline"}>{copy.button}</span>
        </span>
        {!fullWidth ? (
          <kbd className="hidden rounded border border-line bg-canvas px-1.5 py-0.5 font-sans text-[10px] font-bold text-faint xl:inline">
            Ctrl K
          </kbd>
        ) : (
          <span className="text-[11px] text-faint" aria-hidden="true">›</span>
        )}
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-canvas/75 px-3 pt-16 backdrop-blur-sm sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label={copy.button}
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-xl border border-lineStrong bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0 text-faint"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onInputKeyDown}
                placeholder={copy.placeholder}
                className="w-full bg-transparent text-sm text-ink placeholder:text-faint focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={copy.close}
                className="rounded border border-line px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider text-muted hover:text-ink"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-line">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-muted">{copy.empty}</p>
              ) : (
                filtered.map((item, idx) => {
                  const isSel = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => navigate(item.href)}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-start transition ${
                        isSel ? "bg-hover" : "hover:bg-hover/70"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        {item.flagCode ? (
                          <Flag code={item.flagCode} width={20} height={14} className="shrink-0" />
                        ) : (
                          <span className="inline-flex h-4 w-5 shrink-0 items-center justify-center rounded bg-surfaceRaised text-[10px] font-bold text-faint">
                            #
                          </span>
                        )}
                        <span className="min-w-0">
                          <span className="block truncate font-heading text-sm font-extrabold tracking-tight text-ink">
                            {item.label}
                          </span>
                          <span className="block truncate text-xs text-muted">{item.sub}</span>
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        <span
                          className={`rounded px-1.5 py-0.5 font-heading text-[10px] font-extrabold uppercase tracking-wider ${
                            item.edition === "2027"
                              ? "bg-accent/15 text-accentText"
                              : "bg-surfaceRaised text-muted"
                          }`}
                        >
                          {item.category}
                        </span>
                        <span className="text-faint" aria-hidden="true">›</span>
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line bg-surfaceRaised px-4 py-2 text-[11px] text-faint">
              <span>{copy.hint}</span>
              <span className="font-heading font-bold uppercase tracking-wider">2027 · 2026</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

import type { Lang } from "@/lib/i18n";
import type { BrazilMacroRegion } from "./brazilMapPaths";

export interface VaultHomeCopy {
  eyebrowComplete: string;
  eyebrowFinalWeekend: string;
  h1Complete: string;
  h1FinalWeekend: string;
  link104Results: string;
  linkBracket: string;
  linkTopScorers: string;
  link48Teams: string;
  summaryBeat: (champ: string, runnerUp: string, hs: number, as: number) => string;
  summaryFallback: string;
  tournamentComplete: string;
  finalWeekend: string;
  completeBracketCta: string;
  stageFinal: string;
  stageThirdPlace: string;
  goalSingle: string;
  goalPlural: string;
  matchReportCta: string;
  fullArchiveBanner: string;
  resultsAndBracket: string;
  finalStandings: string;
  semifinalResults: string;
  vaultDirectoryHeading: string;
  dirHub: string;
  dirFinalLabel: (champ: string, hs: number, as: number, runnerUp: string) => string;
  dirFinalFallback: string;
  dirFullResults: string;
  dirBracket: string;
  dirStats: string;
  dirTopScorers: string;
  dirTeams: string;
  dirGroups: string;
  dirSchedule: string;
  recapChampSub: (w: string, l: string) => string;
  recapThirdSub: (w: string, l: string) => string;
  recapChampWin: (w: string, ws: number, ls: number) => string;
  recapThirdWin: (w: string, ws: number, ls: number) => string;
  recapChampPens: (w: string, wp: number, lp: number, ws: number, ls: number) => string;
  recapThirdPens: (w: string, wp: number, lp: number, ws: number, ls: number) => string;
}

const VAULT_COPY: Record<Lang, VaultHomeCopy> = {
  en: {
    eyebrowComplete: "2026 FIFA World Cup · Complete Archive",
    eyebrowFinalWeekend: "2026 World Cup · Final Weekend",
    h1Complete: "THE 2026 WORLD CUP VAULT",
    h1FinalWeekend: "World Cup 2026 Final Weekend",
    link104Results: "104 Results",
    linkBracket: "Bracket",
    linkTopScorers: "Top Scorers",
    link48Teams: "48 Teams",
    summaryBeat: (c, r, hs, as) =>
      `${c} beat ${r} ${hs}–${as} in the final. Complete 2026 FIFA World Cup record: all 104 results, final standings, knockout bracket, statistics and match reports.`,
    summaryFallback:
      "Complete 2026 FIFA World Cup record: all 104 results, final standings, knockout bracket, statistics and match reports.",
    tournamentComplete: "Tournament Complete",
    finalWeekend: "Final Weekend",
    completeBracketCta: "Complete bracket →",
    stageFinal: "FINAL",
    stageThirdPlace: "THIRD-PLACE PLAYOFF",
    goalSingle: "Goal: ",
    goalPlural: "Goals: ",
    matchReportCta: "Match report →",
    fullArchiveBanner: "Full 2026 Archive · 104 / 104 Matches",
    resultsAndBracket: "Results & Bracket →",
    finalStandings: "Final Standings →",
    semifinalResults: "Semifinal results",
    vaultDirectoryHeading: "2026 World Cup Vault Directory",
    dirHub: "2026 Vault Hub",
    dirFinalLabel: (c, hs, as, r) => `Final: ${c} ${hs}–${as} ${r}`,
    dirFinalFallback: "2026 Final Report",
    dirFullResults: "Full Results",
    dirBracket: "Bracket",
    dirStats: "Statistics",
    dirTopScorers: "Top Scorers",
    dirTeams: "Teams",
    dirGroups: "Groups",
    dirSchedule: "2026 Schedule",
    recapChampSub: (w, l) => `${w} Champion · ${l} Runner-up`,
    recapThirdSub: (w, l) => `${w} third · ${l} fourth`,
    recapChampWin: (w, ws, ls) => `${w} secured the World Cup title with a ${ws}–${ls} victory.`,
    recapThirdWin: (w, ws, ls) => `${w} secured third place with a ${ws}–${ls} victory.`,
    recapChampPens: (w, wp, lp, ws, ls) =>
      `${w} secured the World Cup title with a ${wp}–${lp} penalty shootout victory after a ${ws}–${ls} draw.`,
    recapThirdPens: (w, wp, lp, ws, ls) =>
      `${w} secured third place with a ${wp}–${lp} penalty shootout victory after a ${ws}–${ls} draw.`,
  },
  tr: {
    eyebrowComplete: "2026 FIFA Dünya Kupası · Tam Arşiv",
    eyebrowFinalWeekend: "2026 Dünya Kupası · Final Haftası",
    h1Complete: "2026 DÜNYA KUPASI ARŞİVİ",
    h1FinalWeekend: "2026 Dünya Kupası Final Haftası",
    link104Results: "104 Maç Sonucu",
    linkBracket: "Eleme Ağacı",
    linkTopScorers: "Gol Krallığı",
    link48Teams: "48 Takım",
    summaryBeat: (c, r, hs, as) =>
      `${c}, finalde ${r}'i ${hs}–${as} yenerek şampiyon oldu. 2026 FIFA Dünya Kupası'nın tüm 104 maçı, puan durumları, eleme ağacı, istatistikler ve maç raporları.`,
    summaryFallback:
      "2026 FIFA Dünya Kupası'nın tüm 104 maçı, puan durumları, eleme ağacı, istatistikler ve maç raporları.",
    tournamentComplete: "Turnuva Tamamlandı",
    finalWeekend: "Final Haftası",
    completeBracketCta: "Tam eleme ağacı →",
    stageFinal: "FİNAL",
    stageThirdPlace: "ÜÇÜNCÜLÜK MAÇI",
    goalSingle: "Gol: ",
    goalPlural: "Goller: ",
    matchReportCta: "Maç raporu →",
    fullArchiveBanner: "Tam 2026 Arşivi · 104 / 104 Maç",
    resultsAndBracket: "Sonuçlar ve Ağaç →",
    finalStandings: "Puan Durumları →",
    semifinalResults: "Yarı Final Sonuçları",
    vaultDirectoryHeading: "2026 Dünya Kupası Arşiv Dizini",
    dirHub: "2026 Arşiv Merkezi",
    dirFinalLabel: (c, hs, as, r) => `Final: ${c} ${hs}–${as} ${r}`,
    dirFinalFallback: "2026 Final Raporu",
    dirFullResults: "Tüm Sonuçlar",
    dirBracket: "Eleme Ağacı",
    dirStats: "İstatistikler",
    dirTopScorers: "Gol Krallığı",
    dirTeams: "Takımlar",
    dirGroups: "Gruplar",
    dirSchedule: "2026 Fikstürü",
    recapChampSub: (w, l) => `${w} Şampiyon · ${l} İkinci`,
    recapThirdSub: (w, l) => `${w} Üçüncü · ${l} Dördüncü`,
    recapChampWin: (w, ws, ls) => `${w}, ${ws}–${ls}'lik galibiyetle Dünya Kupası şampiyonu oldu.`,
    recapThirdWin: (w, ws, ls) => `${w}, ${ws}–${ls}'lik galibiyetle turnuvayı üçüncü tamamladı.`,
    recapChampPens: (w, wp, lp, ws, ls) =>
      `${w}, ${ws}–${ls} biten finalin ardından penaltılarda ${wp}–${lp} kazanarak şampiyon oldu.`,
    recapThirdPens: (w, wp, lp, ws, ls) =>
      `${w}, ${ws}–${ls} biten maçın ardından penaltılarda ${wp}–${lp} kazanarak üçüncü oldu.`,
  },
  es: {
    eyebrowComplete: "Copa Mundial FIFA 2026 · Archivo Completo",
    eyebrowFinalWeekend: "Mundial 2026 · Fin de Semana Final",
    h1Complete: "ARCHIVO DEL MUNDIAL 2026",
    h1FinalWeekend: "Fin de Semana Final del Mundial 2026",
    link104Results: "104 Resultados",
    linkBracket: "Cuadro",
    linkTopScorers: "Goleadores",
    link48Teams: "48 Selecciones",
    summaryBeat: (c, r, hs, as) =>
      `${c} venció a ${r} ${hs}–${as} en la final. Registro completo del Mundial FIFA 2026: los 104 resultados, tablas, cuadro final, estadísticas y crónicas.`,
    summaryFallback:
      "Registro completo del Mundial FIFA 2026: los 104 resultados, tablas, cuadro final, estadísticas y crónicas.",
    tournamentComplete: "Torneo Finalizado",
    finalWeekend: "Fin de Semana Final",
    completeBracketCta: "Cuadro completo →",
    stageFinal: "FINAL",
    stageThirdPlace: "TERCER PUESTO",
    goalSingle: "Gol: ",
    goalPlural: "Goles: ",
    matchReportCta: "Crónica del partido →",
    fullArchiveBanner: "Archivo 2026 Completo · 104 / 104 Partidos",
    resultsAndBracket: "Resultados y Cuadro →",
    finalStandings: "Tablas Finales →",
    semifinalResults: "Resultados de Semifinales",
    vaultDirectoryHeading: "Directorio del Archivo Mundial 2026",
    dirHub: "Centro Archivo 2026",
    dirFinalLabel: (c, hs, as, r) => `Final: ${c} ${hs}–${as} ${r}`,
    dirFinalFallback: "Crónica de la Final 2026",
    dirFullResults: "Todos los Resultados",
    dirBracket: "Cuadro",
    dirStats: "Estadísticas",
    dirTopScorers: "Goleadores",
    dirTeams: "Selecciones",
    dirGroups: "Grupos",
    dirSchedule: "Calendario 2026",
    recapChampSub: (w, l) => `${w} Campeón · ${l} Subcampeón`,
    recapThirdSub: (w, l) => `${w} Tercero · ${l} Cuarto`,
    recapChampWin: (w, ws, ls) => `${w} conquistó el título mundial con una victoria por ${ws}–${ls}.`,
    recapThirdWin: (w, ws, ls) => `${w} aseguró el tercer puesto con una victoria por ${ws}–${ls}.`,
    recapChampPens: (w, wp, lp, ws, ls) =>
      `${w} ganó el título en penaltis (${wp}–${lp}) tras empatar ${ws}–${ls}.`,
    recapThirdPens: (w, wp, lp, ws, ls) =>
      `${w} logró el tercer puesto en penaltis (${wp}–${lp}) tras empatar ${ws}–${ls}.`,
  },
  fr: {
    eyebrowComplete: "Coupe du Monde FIFA 2026 · Archives Complètes",
    eyebrowFinalWeekend: "Mondial 2026 · Week-end Final",
    h1Complete: "ARCHIVES DU MONDIAL 2026",
    h1FinalWeekend: "Week-end Final du Mondial 2026",
    link104Results: "104 Résultats",
    linkBracket: "Tableau",
    linkTopScorers: "Buteurs",
    link48Teams: "48 Équipes",
    summaryBeat: (c, r, hs, as) =>
      `${c} a battu ${r} ${hs}–${as} en finale. Archives complètes de la Coupe du Monde 2026 : les 104 résultats, classements, tableau final, stats et résumés.`,
    summaryFallback:
      "Archives complètes de la Coupe du Monde 2026 : les 104 résultats, classements, tableau final, stats et résumés.",
    tournamentComplete: "Tournoi Terminé",
    finalWeekend: "Week-end Final",
    completeBracketCta: "Tableau complet →",
    stageFinal: "FINALE",
    stageThirdPlace: "MATCH POUR LA 3E PLACE",
    goalSingle: "But : ",
    goalPlural: "Buts : ",
    matchReportCta: "Résumé du match →",
    fullArchiveBanner: "Archives 2026 · 104 / 104 Matchs",
    resultsAndBracket: "Résultats & Tableau →",
    finalStandings: "Classements Finaux →",
    semifinalResults: "Résultats des Demi-finales",
    vaultDirectoryHeading: "Répertoire des Archives Mondial 2026",
    dirHub: "Hub Archives 2026",
    dirFinalLabel: (c, hs, as, r) => `Finale : ${c} ${hs}–${as} ${r}`,
    dirFinalFallback: "Résumé Finale 2026",
    dirFullResults: "Tous les Résultats",
    dirBracket: "Tableau",
    dirStats: "Statistiques",
    dirTopScorers: "Meilleurs Buteurs",
    dirTeams: "Équipes",
    dirGroups: "Groupes",
    dirSchedule: "Calendrier 2026",
    recapChampSub: (w, l) => `${w} Champion · ${l} Finaliste`,
    recapThirdSub: (w, l) => `${w} 3e · ${l} 4e`,
    recapChampWin: (w, ws, ls) => `${w} a remporté le titre mondial grâce à une victoire ${ws}–${ls}.`,
    recapThirdWin: (w, ws, ls) => `${w} a décroché la troisième place avec une victoire ${ws}–${ls}.`,
    recapChampPens: (w, wp, lp, ws, ls) =>
      `${w} a remporté le titre aux tirs au but (${wp}–${lp}) après un match nul ${ws}–${ls}.`,
    recapThirdPens: (w, wp, lp, ws, ls) =>
      `${w} a pris la troisième place aux tirs au but (${wp}–${lp}) après un nul ${ws}–${ls}.`,
  },
  de: {
    eyebrowComplete: "FIFA Weltmeisterschaft 2026 · Komplettarchiv",
    eyebrowFinalWeekend: "WM 2026 · Finalwochenende",
    h1Complete: "DAS WM-2026-ARCHIV",
    h1FinalWeekend: "WM 2026 Finalwochenende",
    link104Results: "104 Ergebnisse",
    linkBracket: "Turnierbaum",
    linkTopScorers: "Torjäger",
    link48Teams: "48 Teams",
    summaryBeat: (c, r, hs, as) =>
      `${c} besiegte ${r} im Finale mit ${hs}–${as}. Vollständiges WM-2026-Archiv: alle 104 Ergebnisse, Tabellen, K.-o.-Baum, Statistiken und Spielberichte.`,
    summaryFallback:
      "Vollständiges WM-2026-Archiv: alle 104 Ergebnisse, Tabellen, K.-o.-Baum, Statistiken und Spielberichte.",
    tournamentComplete: "Turnier Beendet",
    finalWeekend: "Finalwochenende",
    completeBracketCta: "Kompletter Turnierbaum →",
    stageFinal: "FINALE",
    stageThirdPlace: "SPIEL UM PLATZ 3",
    goalSingle: "Tor: ",
    goalPlural: "Tore: ",
    matchReportCta: "Spielbericht →",
    fullArchiveBanner: "Komplettes 2026-Archiv · 104 / 104 Spiele",
    resultsAndBracket: "Ergebnisse & Baum →",
    finalStandings: "Abschlusstabellen →",
    semifinalResults: "Halbfinal-Ergebnisse",
    vaultDirectoryHeading: "WM-2026-Archiv Verzeichnis",
    dirHub: "2026 Archiv-Hub",
    dirFinalLabel: (c, hs, as, r) => `Finale: ${c} ${hs}–${as} ${r}`,
    dirFinalFallback: "WM-2026-Finalbericht",
    dirFullResults: "Alle Ergebnisse",
    dirBracket: "Turnierbaum",
    dirStats: "Statistiken",
    dirTopScorers: "Torjäger",
    dirTeams: "Teams",
    dirGroups: "Gruppen",
    dirSchedule: "Spielplan 2026",
    recapChampSub: (w, l) => `${w} Weltmeister · ${l} Vizeweltmeister`,
    recapThirdSub: (w, l) => `${w} Dritter · ${l} Vierter`,
    recapChampWin: (w, ws, ls) => `${w} gewann den WM-Titel mit einem ${ws}–${ls}-Sieg.`,
    recapThirdWin: (w, ws, ls) => `${w} sicherte sich Platz drei mit einem ${ws}–${ls}-Sieg.`,
    recapChampPens: (w, wp, lp, ws, ls) =>
      `${w} gewann den Titel im Elfmeterschießen (${wp}–${lp}) nach einem ${ws}–${ls}.`,
    recapThirdPens: (w, wp, lp, ws, ls) =>
      `${w} holte Platz drei im Elfmeterschießen (${wp}–${lp}) nach einem ${ws}–${ls}.`,
  },
  pt: {
    eyebrowComplete: "Copa do Mundo FIFA 2026 · Arquivo Completo",
    eyebrowFinalWeekend: "Copa 2026 · Fim de Semana Final",
    h1Complete: "ARQUIVO DA COPA 2026",
    h1FinalWeekend: "Fim de Semana Final da Copa 2026",
    link104Results: "104 Resultados",
    linkBracket: "Chaveamento",
    linkTopScorers: "Artilharia",
    link48Teams: "48 Seleções",
    summaryBeat: (c, r, hs, as) =>
      `${c} venceu ${r} por ${hs}–${as} na final. Registro completo da Copa FIFA 2026: todos os 104 resultados, classificações, mata-mata, estatísticas e relatórios.`,
    summaryFallback:
      "Registro completo da Copa FIFA 2026: todos os 104 resultados, classificações, mata-mata, estatísticas e relatórios.",
    tournamentComplete: "Torneio Concluído",
    finalWeekend: "Fim de Semana Final",
    completeBracketCta: "Chaveamento completo →",
    stageFinal: "FINAL",
    stageThirdPlace: "DISPUTA DE 3º LUGAR",
    goalSingle: "Gol: ",
    goalPlural: "Gols: ",
    matchReportCta: "Relatório do jogo →",
    fullArchiveBanner: "Arquivo 2026 Completo · 104 / 104 Jogos",
    resultsAndBracket: "Resultados e Chave →",
    finalStandings: "Classificação Final →",
    semifinalResults: "Resultados das Semifinais",
    vaultDirectoryHeading: "Diretório do Arquivo Copa 2026",
    dirHub: "Hub Arquivo 2026",
    dirFinalLabel: (c, hs, as, r) => `Final: ${c} ${hs}–${as} ${r}`,
    dirFinalFallback: "Relatório da Final 2026",
    dirFullResults: "Todos os Resultados",
    dirBracket: "Chaveamento",
    dirStats: "Estatísticas",
    dirTopScorers: "Artilharia",
    dirTeams: "Seleções",
    dirGroups: "Grupos",
    dirSchedule: "Tabela 2026",
    recapChampSub: (w, l) => `${w} Campeã · ${l} Vice`,
    recapThirdSub: (w, l) => `${w} 3º lugar · ${l} 4º lugar`,
    recapChampWin: (w, ws, ls) => `${w} garantiu o título mundial com vitória por ${ws}–${ls}.`,
    recapThirdWin: (w, ws, ls) => `${w} garantiu o terceiro lugar com vitória por ${ws}–${ls}.`,
    recapChampPens: (w, wp, lp, ws, ls) =>
      `${w} conquistou o título nos pênaltis (${wp}–${lp}) após empate em ${ws}–${ls}.`,
    recapThirdPens: (w, wp, lp, ws, ls) =>
      `${w} ficou em terceiro nos pênaltis (${wp}–${lp}) após empate em ${ws}–${ls}.`,
  },
  ar: {
    eyebrowComplete: "كأس العالم FIFA 2026 · الأرشيف الكامل",
    eyebrowFinalWeekend: "كأس العالم 2026 · عطلة النهائي",
    h1Complete: "أرشيف كأس العالم 2026",
    h1FinalWeekend: "عطلة النهائي لكأس العالم 2026",
    link104Results: "104 نتائج",
    linkBracket: "جدول الإقصائيات",
    linkTopScorers: "الهدافون",
    link48Teams: "48 منتخباً",
    summaryBeat: (c, r, hs, as) =>
      `تغلب منتخب ${c} على ${r} بنتيجة ${hs}–${as} في النهائي. السجل الكامل لكأس العالم 2026: جميع الـ104 مباريات والترتيب النهائي والأدوار الإقصائية والإحصائيات.`,
    summaryFallback:
      "السجل الكامل لكأس العالم 2026: جميع الـ104 مباريات والترتيب النهائي والأدوار الإقصائية والإحصائيات.",
    tournamentComplete: "انتهت البطولة",
    finalWeekend: "عطلة النهائي",
    completeBracketCta: "جدول الإقصائيات الكامل ←",
    stageFinal: "النهائي",
    stageThirdPlace: "مباراة المركز الثالث",
    goalSingle: "الهدف: ",
    goalPlural: "الأهداف: ",
    matchReportCta: "تقرير المباراة ←",
    fullArchiveBanner: "أرشيف 2026 الكامل · 104 / 104 مباراة",
    resultsAndBracket: "النتائج والإقصائيات ←",
    finalStandings: "الترتيب النهائي ←",
    semifinalResults: "نتائج نصف النهائي",
    vaultDirectoryHeading: "دليل أرشيف كأس العالم 2026",
    dirHub: "مركز أرشيف 2026",
    dirFinalLabel: (c, hs, as, r) => `النهائي: ${c} ${hs}–${as} ${r}`,
    dirFinalFallback: "تقرير نهائي 2026",
    dirFullResults: "جميع النتائج",
    dirBracket: "الإقصائيات",
    dirStats: "الإحصائيات",
    dirTopScorers: "الهدافون",
    dirTeams: "المنتخبات",
    dirGroups: "المجموعات",
    dirSchedule: "جدول 2026",
    recapChampSub: (w, l) => `${w} البطل · ${l} الوصيف`,
    recapThirdSub: (w, l) => `${w} الثالث · ${l} الرابع`,
    recapChampWin: (w, ws, ls) => `تُوّج منتخب ${w} بلقب كأس العالم بالفوز ${ws}–${ls}.`,
    recapThirdWin: (w, ws, ls) => `حقق منتخب ${w} المركز الثالث بالفوز ${ws}–${ls}.`,
    recapChampPens: (w, wp, lp, ws, ls) =>
      `تُوّج منتخب ${w} باللقب بركلات الترجيح (${wp}–${lp}) بعد التعادل ${ws}–${ls}.`,
    recapThirdPens: (w, wp, lp, ws, ls) =>
      `حقق منتخب ${w} المركز الثالث بركلات الترجيح (${wp}–${lp}) بعد التعادل ${ws}–${ls}.`,
  },
  ja: {
    eyebrowComplete: "2026 FIFA ワールドカップ · 完全アーカイブ",
    eyebrowFinalWeekend: "2026 ワールドカップ · 決勝ウィークエンド",
    h1Complete: "2026 ワールドカップ アーカイブ",
    h1FinalWeekend: "2026 ワールドカップ 決勝ウィークエンド",
    link104Results: "全104試合結果",
    linkBracket: "トーナメント表",
    linkTopScorers: "得点ランキング",
    link48Teams: "出場48カ国",
    summaryBeat: (c, r, hs, as) =>
      `決勝で${c}が${r}を${hs}–${as}で破り優勝。2026年大会の全104試合結果、最終順位、決勝トーナメント表、統計データと試合レポートを網羅。`,
    summaryFallback:
      "2026年大会の全104試合結果、最終順位、決勝トーナメント表、統計データと試合レポートを網羅。",
    tournamentComplete: "大会終了",
    finalWeekend: "決勝ウィークエンド",
    completeBracketCta: "トーナメント表を見る →",
    stageFinal: "決勝",
    stageThirdPlace: "3位決定戦",
    goalSingle: "得点: ",
    goalPlural: "得点: ",
    matchReportCta: "試合レポート →",
    fullArchiveBanner: "2026 完全アーカイブ · 104 / 104 試合",
    resultsAndBracket: "結果とトーナメント表 →",
    finalStandings: "最終順位表 →",
    semifinalResults: "準決勝の結果",
    vaultDirectoryHeading: "2026 ワールドカップ アーカイブ一覧",
    dirHub: "2026 アーカイブTOP",
    dirFinalLabel: (c, hs, as, r) => `決勝: ${c} ${hs}–${as} ${r}`,
    dirFinalFallback: "2026 決勝レポート",
    dirFullResults: "全試合結果",
    dirBracket: "トーナメント表",
    dirStats: "大会統計",
    dirTopScorers: "得点ランキング",
    dirTeams: "出場国",
    dirGroups: "グループ順位",
    dirSchedule: "2026 日程",
    recapChampSub: (w, l) => `${w} 優勝 · ${l} 準優勝`,
    recapThirdSub: (w, l) => `${w} 3位 · ${l} 4位`,
    recapChampWin: (w, ws, ls) => `${w}が${ws}–${ls}で勝利しワールドカップ制覇を達成。`,
    recapThirdWin: (w, ws, ls) => `${w}が${ws}–${ls}で勝利し3位入賞。`,
    recapChampPens: (w, wp, lp, ws, ls) =>
      `${ws}–${ls}の引き分け後、PK戦(${wp}–${lp})で${w}が優勝。`,
    recapThirdPens: (w, wp, lp, ws, ls) =>
      `${ws}–${ls}の引き分け後、PK戦(${wp}–${lp})で${w}が3位。`,
  },
};

export function getVaultHomeCopy(lang: Lang): VaultHomeCopy {
  return VAULT_COPY[lang] ?? VAULT_COPY.en;
}

export interface WwcInteractiveCopy {
  // Spotlight additions
  simDrawCta: string;
  uefaWireTitle: string;
  uefaAllTies: string;
  activeLeadTag: string;
  activeDeskCaption: string;

  // Draw Simulator + Knockout + Share
  simEyebrow: string;
  simHeading: string;
  simLead: string;
  simBtnFull: string;
  simBtnRedraw: string;
  simBtnStep: string;
  simBtnNextPot: (p: number) => string;
  simBtnCopyText: string;
  simBtnCopyLink: string;
  simBtnLinkCopied: string;
  simBtnCopied: string;
  simBtnDownloadCard: string;
  simBtnReset: string;
  simTrackTeam: string;
  simVerifiedBanner: (count: number, seed: number) => string;
  simToughestBanner: (group: string, power: number) => string;
  simToughestBadge: string;
  simGroupLabel: (g: string) => string;
  simPotSlot: (p: number) => string;
  simAdvOddsLabel: string;
  simFootnote: string;
  simPlayoffWinnerPrefix: string;
  // Knockout simulator
  koBtnRun: string;
  koBtnRerun: string;
  koBtnHide: string;
  koTitle: string;
  koChampionLabel: string;
  koRunnerUpLabel: string;
  koThirdPlaceLabel: string;
  koRoundR16: string;
  koRoundQF: string;
  koRoundSF: string;
  koRoundFinal: string;
  koRoundThird: string;

  // Brazil Map + Climate Matrix
  mapTitle: string;
  mapSubtitle: string;
  mapLegendHostRegion: string;
  mapLegendNorthZero: string;
  mapCapacityLabel: string;
  mapRoleLabel: string;
  mapClimateLabel: string;
  mapElevationLabel: string;
  mapPhotoCredit: string;
  mapAllCitiesLabel: string;
  climateHeading: string;
  climateSub: string;
  climateFrom: string;
  climateTo: string;
  climateDistance: string;
  climateFlightEst: string;
  climateTempSwing: string;
  climateElevDelta: string;
  climateColCity: string;
  climateColRegion: string;
  climateColTemp: string;
  climateColHumidity: string;
  climateColElev: string;

  // UEFA Playoff Drawers
  uefaOpen: string;
  uefaClose: string;
  uefaEqLabel: string;
  uefaEqSentence: (winner: string, runnerUp: string, agg: string, secondLeg: string, isDirect: boolean) => string;
  uefaRuleNote: string;
  uefaTestSimCta: string;

  // Per-Stadium Confirmed Match Schedules & Post-Draw Group Storylines
  stadiumMatchesHeading: (count: number) => string;
  stadiumMatchesHint: string;
  groupStorylinesHeading: string;
  groupStorylinesSub: string;
  storylineJumpLabel: string;
  groupStorylines: readonly {
    badge: string;
    title: string;
    body: string;
    anchorGroup: "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H";
  }[];
}

const INTERACTIVE_COPY: Record<Lang, WwcInteractiveCopy> = {
  en: {
    simDrawCta: "Official Groups & Knockout Sim →",
    uefaWireTitle: "Dec 5 UEFA Play-Off Results",
    uefaAllTies: "All 8 results →",
    activeLeadTag: "OFFICIAL GROUPS A–H · DEC 11",
    activeDeskCaption: "Estádio do Maracanã · Brazil vs New Zealand Opener & Final",

    simEyebrow: "Official Dec 11 MAM Rio Results · Groups A–H + Knockout Simulator",
    simHeading: "Official Groups A–H & Knockout Bracket Simulator",
    simLead:
      "Official Groups A–H as drawn on December 11, 2026 at MAM Rio (all 32 slots A1–H4 with Elo Top-2 advancement odds). Click 'Simulate Knockout Bracket' below to project the Round of 16 through the Maracanã Final from the real groups, or run an alternate FIFA-rule what-if draw.",
    simBtnFull: "Simulate Full Draw",
    simBtnRedraw: "Simulate What-If Draw",
    simBtnStep: "Step by Pot (1–4)",
    simBtnNextPot: (p) => `Draw Pot ${p}`,
    simBtnCopyText: "Copy Text",
    simBtnCopyLink: "Copy Share Link",
    simBtnLinkCopied: "Link Copied ✓",
    simBtnCopied: "Copied ✓",
    simBtnDownloadCard: "Download PNG Card",
    simBtnReset: "Official Groups A–H",
    simTrackTeam: "Track team:",
    simVerifiedBanner: (c, seed) =>
      c === 0
        ? "✓ Official Dec 11 MAM Rio Final Draw · Groups A–H Confirmed"
        : `What-If Draw #${c} · Seed ${seed} · FIFA rules verified (0 clashes)`,
    simToughestBanner: (g, p) => `Toughest Group (Top-3 Power): Group ${g} (${p} Elo)`,
    simToughestBadge: "Toughest",
    simGroupLabel: (g) => `Group ${g}`,
    simPotSlot: (p) => `Pot ${p}`,
    simAdvOddsLabel: "Adv%",
    simFootnote:
      "Uses the official Dec 7, 2026 FIFA Women's World Ranking pots (29 confirmed teams + 3 Pot 4 play-off spots). Each % is a team's Elo rating probability of finishing in the top 2 of its 4-team group (two qualifiers advance per group, so the four odds total 200%).",
    simPlayoffWinnerPrefix: "Play-Off Winner",

    koBtnRun: "Simulate Knockout Bracket →",
    koBtnRerun: "Re-Simulate Knockout",
    koBtnHide: "Hide Bracket",
    koTitle: "Simulated Knockout Stage (Top 2 From Each Group)",
    koChampionLabel: "Projected Champion",
    koRunnerUpLabel: "Runner-Up",
    koThirdPlaceLabel: "Third Place",
    koRoundR16: "Round of 16",
    koRoundQF: "Quarter-Finals",
    koRoundSF: "Semi-Finals",
    koRoundFinal: "Final · Maracanã",
    koRoundThird: "3rd Place · São Paulo",

    mapTitle: "Brazil 2027 Host Map · 8 Cities Across 4 Regions",
    mapSubtitle: "Select a city pin to inspect venue photo, climate & role",
    mapLegendHostRegion: "8 Host States across 4 Regions (NE · CW · SE · S)",
    mapLegendNorthZero: "North (0 host venues)",
    mapCapacityLabel: "Capacity",
    mapRoleLabel: "Tournament Role",
    mapClimateLabel: "June–July Climate",
    mapElevationLabel: "Elevation",
    mapPhotoCredit: "Photo:",
    mapAllCitiesLabel: "All 8 Host Cities",
    climateHeading: "Brazil Travel Distance & June–July Weather Guide",
    climateSub:
      "Pick any two host cities below to compare direct flight time and June–July temperatures. Flying from cool Porto Alegre (14°C) to warm Fortaleza (29°C) is a 15°C jump over 3,200+ km.",
    climateFrom: "Origin City",
    climateTo: "Destination City",
    climateDistance: "Flight Distance",
    climateFlightEst: "Est. Direct Flight",
    climateTempSwing: "Temp Swing (Jun–Jul)",
    climateElevDelta: "Elevation Change",
    climateColCity: "Host City",
    climateColRegion: "Region",
    climateColTemp: "Jun–Jul Avg",
    climateColHumidity: "Humidity",
    climateColElev: "Elevation",

    uefaOpen: "Details ▾",
    uefaClose: "Close ▴",
    uefaEqLabel: "Final outcome:",
    uefaEqSentence: (w, _l, agg, sl, direct) =>
      direct
        ? `${w} won ${agg} on aggregate (Dec 5 2nd leg: ${sl}) and qualified directly for Brazil 2027.`
        : `${w} won ${agg} on aggregate (Dec 5 2nd leg: ${sl}) and entered the Feb 26, 2027 Rabat inter-confederation play-off final as UEFA's 8th-ranked winner.`,
    uefaRuleNote:
      "Top 7 UEFA play-off winners qualified directly for Brazil 2027; 8th-ranked winner Austria advanced to the Feb 26, 2027 global play-off final in Rabat.",
    uefaTestSimCta: "Official Groups & Knockout Sim →",
    stadiumMatchesHeading: (count) => `${count} Official Matches at This Stadium`,
    stadiumMatchesHint: "All confirmed 2027 fixtures with Brasília (BRT) & local kickoff times",
    groupStorylinesHeading: "Post-Draw Storylines & Key Group Matchups",
    groupStorylinesSub: "How the December 11 MAM Rio Final Draw shaped the headline battles across Groups A–H.",
    storylineJumpLabel: "Jump to Group →",
    groupStorylines: [
      {
        badge: "Group H · Rivalry Renewed",
        title: "USA vs. Sweden Meet for an 8th World Cup",
        body: "Four-time champions USA face familiar foe Sweden on July 8 in Brasília (#47), following games against the Philippines (Jun 28, Porto Alegre) and Republic of Ireland (Jul 4, São Paulo).",
        anchorGroup: "H",
      },
      {
        badge: "Groups B & C · Title Heavyweights",
        title: "Holders Spain vs. Australia & England's Depth Test",
        body: "World No. 1 Spain open against Australia on June 26 in Belo Horizonte before facing Argentina, while Euro 2025 winners England meet Morocco, Linda Caicedo's Colombia, and Denmark.",
        anchorGroup: "C",
      },
      {
        badge: "Groups A & G · Hosts & Four-Continent Clash",
        title: "Brazil's Maracanã Opener & Japan–Netherlands Battle",
        body: "Brazil launch the tournament vs. New Zealand at Maracanã (Jun 24) and also face North Korea, while Group G pairs 2011 winners Japan with Mexico, the Netherlands, and debutant Algeria.",
        anchorGroup: "A",
      },
      {
        badge: "Groups D, E & F · Historic Debuts & Play-Offs",
        title: "First-Timers Algeria, Iceland & Malawi Join France & Germany",
        body: "CONCACAF winners Canada (#8) lead Group D alongside China and Italy; Germany (#3) and Norway meet in Group E; while Algeria, Iceland, and Malawi debut and three Play-Off winners arrive from Rabat on February 26.",
        anchorGroup: "F",
      },
    ],
  },
  tr: {
    simDrawCta: "Resmi A–H Grupları ve Simülatör →",
    uefaWireTitle: "5 Aralık UEFA Play-Off Sonuçları",
    uefaAllTies: "Tüm 8 sonuç →",
    activeLeadTag: "RESMİ A–H GRUPLARI · 11 ARALIK",
    activeDeskCaption: "Estádio do Maracanã · Brezilya – Yeni Zelanda Açılışı ve Final",

    simEyebrow: "11 Aralık MAM Rio Resmi Sonuçları · A–H Grupları + Eleme Simülatörü",
    simHeading: "Resmi A–H Grupları ve Eleme Ağacı Simülatörü",
    simLead:
      "11 Aralık 2026'da MAM Rio'da çekilen resmi A–H grupları (A1–H4 yerleşimleri ve Elo ilk 2 tur olasılıkları) aşağıda yüklüdür. Gerçek gruplardan Maracanã Finaline uzanan Eleme Ağacını simüle edebilir veya alternatif senaryo kurası çekebilirsiniz.",
    simBtnFull: "Tam Kura Çek",
    simBtnRedraw: "Alternatif Kura Simüle Et",
    simBtnStep: "Torba Torba Çek",
    simBtnNextPot: (p) => `${p}. Torbayı Çek`,
    simBtnCopyText: "Metni Kopyala",
    simBtnCopyLink: "Linki Kopyala",
    simBtnLinkCopied: "Link Kopyalandı ✓",
    simBtnCopied: "Kopyalandı ✓",
    simBtnDownloadCard: "PNG Kart İndir",
    simBtnReset: "Resmi A–H Grupları",
    simTrackTeam: "Takım Takibi:",
    simVerifiedBanner: (c, seed) =>
      c === 0
        ? "✓ 11 Aralık MAM Rio Resmi Kurası · A–H Grupları Kesinleşti"
        : `Alternatif Simülasyon #${c} · Kod ${seed} · FIFA kuralları doğrulandı (0 çakışma)`,
    simToughestBanner: (g, p) => `En Zorlu Grup (İlk 3 Güç): ${g} Grubu (${p} Elo)`,
    simToughestBadge: "Ölüm Grubu",
    simGroupLabel: (g) => `${g} Grubu`,
    simPotSlot: (p) => `${p}. Torba`,
    simAdvOddsLabel: "Tur%",
    simFootnote:
      "7 Aralık 2026 resmi FIFA Kadınlar Dünya Sıralaması torbalarıyla çalışır (29 kesinleşen takım + 4. Torba'da 3 play-off kontenjanı). Her % oranı takımın Elo güç puanına göre 4'lü grupta ilk 2'ye girme olasılığını gösterir (her gruptan 2 takım çıktığı için dört oranın toplamı %200 eder).",
    simPlayoffWinnerPrefix: "Play-Off Galibi",

    koBtnRun: "Bu Kuradan Eleme Ağacını Simüle Et →",
    koBtnRerun: "Eleme Ağacını Yeniden Simüle Et",
    koBtnHide: "Ağacı Gizle",
    koTitle: "Simüle Edilen Eleme Aşaması (Her Gruptan İlk 2)",
    koChampionLabel: "Simüle Şampiyon",
    koRunnerUpLabel: "Finalist",
    koThirdPlaceLabel: "Üçüncü",
    koRoundR16: "Son 16 Turu",
    koRoundQF: "Çeyrek Final",
    koRoundSF: "Yarı Final",
    koRoundFinal: "Final · Maracanã",
    koRoundThird: "Üçüncülük · São Paulo",

    mapTitle: "Brezilya 2027 Stadyum Haritası · 4 Bölgede 8 Şehir",
    mapSubtitle: "Stadyum fotoğrafı, iklim ve maç rolü için şehir pini seçin",
    mapLegendHostRegion: "8 Ev Sahibi Eyalet · 4 Bölge (KD · OB · GD · G)",
    mapLegendNorthZero: "Kuzey (0 ev sahibi şehir)",
    mapCapacityLabel: "Kapasite",
    mapRoleLabel: "Turnuva Rolü",
    mapClimateLabel: "Haziran–Temmuz İklimi",
    mapElevationLabel: "Rakım",
    mapPhotoCredit: "Fotoğraf:",
    mapAllCitiesLabel: "8 Ev Sahibi Şehir",
    climateHeading: "Brezilya 4 Bölge Uçuş Mesafesi & Haziran–Temmuz İklim Matrisi",
    climateSub:
      "İki ev sahibi şehir arasındaki uçuş mesafesini ve kış/tropikal hava farkını karşılaştırın. Porto Alegre (14°C) ile Fortaleza (29°C) arasında 3.200+ km ve 15°C sıcaklık farkı var.",
    climateFrom: "Kalkış Şehri",
    climateTo: "Varış Şehri",
    climateDistance: "Uçuş Mesafesi",
    climateFlightEst: "Tahmini Direkt Uçuş",
    climateTempSwing: "Sıcaklık Farkı (Haz–Tem)",
    climateElevDelta: "Rakım Değişimi",
    climateColCity: "Ev Sahibi Şehir",
    climateColRegion: "Bölge",
    climateColTemp: "Haz–Tem Ort.",
    climateColHumidity: "Nem",
    climateColElev: "Rakım",

    uefaOpen: "Detay ▾",
    uefaClose: "Kapat ▴",
    uefaEqLabel: "Kesin sonuç:",
    uefaEqSentence: (w, _l, agg, sl, direct) =>
      direct
        ? `${w}, toplamda ${agg} kazanarak (5 Aralık rövanşı: ${sl}) doğrudan Brezilya 2027 biletini aldı.`
        : `${w}, toplamda ${agg} kazanarak (5 Aralık rövanşı: ${sl}) 8. sıradaki UEFA galibi olarak 26 Şubat 2027 Rabat kıtalararası play-off finaline yükseldi.`,
    uefaRuleNote:
      "En yüksek sıradaki 7 UEFA galibi doğrudan Brezilya 2027'ye gitti; 8. sıradaki Avusturya 26 Şubat 2027'de Rabat'ta oynanacak kıtalararası play-off finaline kaldı.",
    uefaTestSimCta: "Resmi A–H Grupları ve Simülatör →",
    stadiumMatchesHeading: (count) => `Bu Stadyumda ${count} Resmi Maç`,
    stadiumMatchesHint: "Brezilya (BRT) ve yerel saatinizle kesinleşen tüm 2027 maçları",
    groupStorylinesHeading: "Kura Sonrası Öne Çıkan Grup Hikayeleri ve Dev Eşleşmeler",
    groupStorylinesSub: "11 Aralık MAM Rio Kurası'nın A–H gruplarında ortaya çıkardığı en kritik rekabetler.",
    storylineJumpLabel: "Gruba Git →",
    groupStorylines: [
      {
        badge: "H Grubu · Klasik Rekabet",
        title: "ABD ve İsveç 8. Kez Dünya Kupası'nda Karşılaşacak",
        body: "4 kez şampiyon ABD, Porto Alegre'de Filipinler (28 Haz) ve São Paulo'da İrlanda (4 Tem) maçlarının ardından 8 Temmuz'da Brasília'da (#47) yine İsveç ile karşılaşacak.",
        anchorGroup: "H",
      },
      {
        badge: "B & C Grupları · Şampiyonluk Adayları",
        title: "Son Şampiyon İspanya–Avustralya ve İngiltere'nin Zorlu Grubu",
        body: "FIFA 1 numarası İspanya 26 Haziran'da Belo Horizonte'de Avustralya ile açıp Arjantin ile oynayacak; İngiltere ise Fas, Kolombiya ve Danimarka karşısında ter dökecek.",
        anchorGroup: "C",
      },
      {
        badge: "A & G Grupları · Ev Sahibi ve 4 Kıta Çarpışması",
        title: "Brezilya'nın Maracanã Açılışı ve Japonya–Hollanda Randevusu",
        body: "Brezilya 24 Haziran'da Maracanã'da Yeni Zelanda ile perdeyi açıp Kuzey Kore ile karşılaşırken, G Grubu'nda Japonya, Meksika, Hollanda ve Cezayir bir arada.",
        anchorGroup: "A",
      },
      {
        badge: "D, E & F Grupları · İlk Kez Katılanlar ve Play-Off'lar",
        title: "Cezayir, İzlanda ve Malavi Tarihinde İlk Kez Sahne Alıyor",
        body: "Cezayir, İzlanda ve Malavi tarihlerindeki ilk Kadınlar Dünya Kupası biletini alırken, CONCACAF şampiyonu Kanada D Grubu'nda, Almanya ve Norveç ise E Grubu'nda buluştu.",
        anchorGroup: "F",
      },
    ],
  },
  es: {
    simDrawCta: "Grupos Oficiales y Simulador →",
    uefaWireTitle: "Resultados Playoffs UEFA (5 Dic)",
    uefaAllTies: "Los 8 resultados →",
    activeLeadTag: "GRUPOS OFICIALES A–H · 11 DIC",
    activeDeskCaption: "Estádio do Maracanã · Inauguración Brasil vs Nueva Zelanda y Final",

    simEyebrow: "Resultados Oficiales MAM Río (11 Dic) · Grupos A–H + Cuadro Final",
    simHeading: "Grupos Oficiales A–H y Simulador Eliminatorio",
    simLead:
      "Grupos oficiales A–H sorteados el 11 de diciembre de 2026 en el MAM Río (posiciones A1–H4 y probabilidades Elo de clasificación). Simula el cuadro eliminatorio desde octavos hasta la Final del Maracaná con los grupos reales o prueba un sorteo alternativo.",
    simBtnFull: "Simular Sorteo Completo",
    simBtnRedraw: "Simular Sorteo Alternativo",
    simBtnStep: "Bombo a Bombo (1–4)",
    simBtnNextPot: (p) => `Sortear Bombo ${p}`,
    simBtnCopyText: "Copiar Texto",
    simBtnCopyLink: "Copiar Enlace",
    simBtnLinkCopied: "Enlace Copiado ✓",
    simBtnCopied: "Copiado ✓",
    simBtnDownloadCard: "Descargar Tarjeta PNG",
    simBtnReset: "Grupos Oficiales A–H",
    simTrackTeam: "Seguir selección:",
    simVerifiedBanner: (c, seed) =>
      c === 0
        ? "✓ Sorteo Oficial 11 Dic MAM Río · Grupos A–H Confirmados"
        : `Sorteo Alternativo #${c} · Código ${seed} · Reglas FIFA verificadas (0 conflictos)`,
    simToughestBanner: (g, p) => `Grupo Más Difícil (Top-3): Grupo ${g} (${p} Elo)`,
    simToughestBadge: "Grupo de la Muerte",
    simGroupLabel: (g) => `Grupo ${g}`,
    simPotSlot: (p) => `Bombo ${p}`,
    simAdvOddsLabel: "Pase%",
    simFootnote:
      "Usa los bombos oficiales del Ranking Femenino FIFA del 7 dic 2026 (29 selecciones confirmadas + 3 plazas del repechaje en el Bombo 4). El % de clasificación usa fuerza Elo (top 2 suman 200%).",
    simPlayoffWinnerPrefix: "Ganadora Repechaje",

    koBtnRun: "Simular Cuadro Eliminatorio →",
    koBtnRerun: "Re-simular Eliminatorias",
    koBtnHide: "Ocultar Cuadro",
    koTitle: "Fase Eliminatoria Simulada (Top 2 de Cada Grupo)",
    koChampionLabel: "Campeona Simulada",
    koRunnerUpLabel: "Subcampeona",
    koThirdPlaceLabel: "Tercer Puesto",
    koRoundR16: "Octavos de Final",
    koRoundQF: "Cuartos de Final",
    koRoundSF: "Semifinales",
    koRoundFinal: "Final · Maracaná",
    koRoundThird: "3er Puesto · São Paulo",

    mapTitle: "Mapa Sede Brasil 2027 · 8 Ciudades en 4 Regiones",
    mapSubtitle: "Elige una ciudad para ver foto, clima y partidos clave",
    mapLegendHostRegion: "4 Regiones Sede (NE · CO · SE · S)",
    mapLegendNorthZero: "Norte (0 sedes)",
    mapCapacityLabel: "Capacidad",
    mapRoleLabel: "Papel en el Torneo",
    mapClimateLabel: "Clima Junio–Julio",
    mapElevationLabel: "Altitud",
    mapPhotoCredit: "Foto:",
    mapAllCitiesLabel: "Las 8 Ciudades Sede",
    climateHeading: "Matriz de Viajes y Clima en 4 Regiones de Brasil (Jun–Jul)",
    climateSub:
      "Compara distancias aéreas y cambios térmicos entre cualquier par de sedes 2027. Pasar de Porto Alegre (14°C) a Fortaleza (29°C) supone un salto de 15°C y más de 3.200 km.",
    climateFrom: "Ciudad de Origen",
    climateTo: "Ciudad de Destino",
    climateDistance: "Distancia Aérea",
    climateFlightEst: "Vuelo Directo Est.",
    climateTempSwing: "Cambio Térmico",
    climateElevDelta: "Diferencia de Altitud",
    climateColCity: "Ciudad Sede",
    climateColRegion: "Región",
    climateColTemp: "Media Jun–Jul",
    climateColHumidity: "Humedad",
    climateColElev: "Altitud",

    uefaOpen: "Detalles ▾",
    uefaClose: "Cerrar ▴",
    uefaEqLabel: "Resultado final:",
    uefaEqSentence: (w, _l, agg, sl, direct) =>
      direct
        ? `${w} ganó ${agg} en el global (vuelta 5 dic: ${sl}) y clasificó directo a Brasil 2027.`
        : `${w} ganó ${agg} en el global (vuelta 5 dic: ${sl}) y pasa al repechaje intercontinental del 26 feb 2027 en Rabat como 8ª ganadora UEFA.`,
    uefaRuleNote:
      "Las 7 ganadoras mejor ubicadas clasificaron directo a Brasil 2027; Austria (8ª) avanzó al repechaje intercontinental del 26 feb 2027 en Rabat.",
    uefaTestSimCta: "Grupos Oficiales y Simulador →",
    stadiumMatchesHeading: (count) => `${count} Partidos Oficiales en Este Estadio`,
    stadiumMatchesHint: "Todos los encuentros confirmados con hora de Brasilia (BRT) y tu hora local",
    groupStorylinesHeading: "Historias Clave y Grandes Duelos Tras el Sorteo",
    groupStorylinesSub: "Los cruces y rivalidades que dejó el Sorteo del 11 de diciembre en Río en los Grupos A–H.",
    storylineJumpLabel: "Ir al Grupo →",
    groupStorylines: [
      {
        badge: "Grupo H · Duelo Histórico",
        title: "EE. UU. y Suecia Se Miden por 8ª Vez en un Mundial",
        body: "Tras debutar ante Filipinas (28 jun) e Irlanda (4 jul), EE. UU. cerrará ante Suecia el 8 de julio en Brasilia (#47) reeditando el duelo de octavos de 2023.",
        anchorGroup: "H",
      },
      {
        badge: "Grupos B y C · Campeonas y Candidatas",
        title: "España Ante Australia y Argentina; Inglaterra Frente a Colombia",
        body: "La campeona España arranca el 26 jun en Belo Horizonte ante Australia y cierra el grupo frente a Argentina; Inglaterra se mide a Colombia, Dinamarca y Marruecos.",
        anchorGroup: "C",
      },
      {
        badge: "Grupos A y G · Anfitriona y Choque de Estilos",
        title: "Brasil Abre en Maracaná y México Reta a Japón y Países Bajos",
        body: "Brasil inaugura el 24 jun contra Nueva Zelanda en Río, mientras el Grupo G reúne a México, Japón (campeona 2011), Países Bajos y la debutante Argelia.",
        anchorGroup: "A",
      },
      {
        badge: "Grupos D, E y F · Estrenos Históricos y Repechaje",
        title: "Argelia, Islandia y Malaui Debutarán Mientras Faltan 3 Plazas",
        body: "Canadá lidera el Grupo D ante China e Italia, Alemania y Noruega chocan en el E, Francia encabeza el F y tres plazas del repechaje se definen el 26 feb en Rabat.",
        anchorGroup: "F",
      },
    ],
  },
  fr: {
    simDrawCta: "Groupes Officiels & Simulateur →",
    uefaWireTitle: "Résultats Barrages UEFA (5 Déc)",
    uefaAllTies: "Les 8 résultats →",
    activeLeadTag: "GROUPES OFFICIELS A–H · 11 DÉC",
    activeDeskCaption: "Estádio do Maracanã · Ouverture Brésil–Nouvelle-Zélande et Finale",

    simEyebrow: "Tirage Officiel MAM Rio (11 Déc) · Groupes A–H + Phase Finale",
    simHeading: "Groupes Officiels A–H et Simulateur de Phase Finale",
    simLead:
      "Groupes officiels A–H tirés le 11 décembre 2026 au MAM Rio (positions A1–H4 et probabilités Elo de qualification). Simulez le tableau final des huitièmes jusqu'à la Finale du Maracanã à partir des vrais groupes, ou lancez un tirage alternatif.",
    simBtnFull: "Simuler le Tirage Complet",
    simBtnRedraw: "Simuler un Autre Tirage",
    simBtnStep: "Chapeau par Chapeau",
    simBtnNextPot: (p) => `Tirer le Chapeau ${p}`,
    simBtnCopyText: "Copier le Texte",
    simBtnCopyLink: "Copier le Lien",
    simBtnLinkCopied: "Lien Copié ✓",
    simBtnCopied: "Copié ✓",
    simBtnDownloadCard: "Télécharger Carte PNG",
    simBtnReset: "Groupes Officiels A–H",
    simTrackTeam: "Suivre une équipe :",
    simVerifiedBanner: (c, seed) =>
      c === 0
        ? "✓ Tirage Officiel 11 Déc. MAM Rio · Groupes A–H Confirmés"
        : `Tirage Alternatif #${c} · Code ${seed} · Règles FIFA vérifiées (0 conflit)`,
    simToughestBanner: (g, p) => `Groupe le Plus Relevé (Top 3) : Groupe ${g} (${p} Elo)`,
    simToughestBadge: "Groupe de la Mort",
    simGroupLabel: (g) => `Groupe ${g}`,
    simPotSlot: (p) => `Chapeau ${p}`,
    simAdvOddsLabel: "Qualif%",
    simFootnote:
      "Utilise les chapeaux officiels du classement FIFA féminin du 7 déc. 2026 (29 nations qualifiées + 3 barrages dans le Chapeau 4). Les % dérivent du classement FIFA (somme top 2 = 200%).",
    simPlayoffWinnerPrefix: "Vainqueur Barrage",

    koBtnRun: "Simuler la Phase Finale →",
    koBtnRerun: "Relancer la Phase Finale",
    koBtnHide: "Masquer le Tableau",
    koTitle: "Phase Finale Simulée (Top 2 de Chaque Groupe)",
    koChampionLabel: "Championne Simulée",
    koRunnerUpLabel: "Finaliste",
    koThirdPlaceLabel: "Troisième",
    koRoundR16: "Huitièmes de finale",
    koRoundQF: "Quarts de finale",
    koRoundSF: "Demi-finales",
    koRoundFinal: "Finale · Maracanã",
    koRoundThird: "3e place · São Paulo",

    mapTitle: "Carte Brésil 2027 · 8 Villes dans 4 Régions",
    mapSubtitle: "Cliquez sur une ville pour voir photo, climat et rôle",
    mapLegendHostRegion: "4 Régions Hôtes (NE · CO · SE · S)",
    mapLegendNorthZero: "Nord (0 stade hôte)",
    mapCapacityLabel: "Capacité",
    mapRoleLabel: "Rôle dans le Tournoi",
    mapClimateLabel: "Climat Juin–Juillet",
    mapElevationLabel: "Altitude",
    mapPhotoCredit: "Photo :",
    mapAllCitiesLabel: "Les 8 Villes Hôtes",
    climateHeading: "Matrice Vols & Climat des 4 Régions du Brésil (Juin–Juil)",
    climateSub:
      "Comparez les distances aériennes et écarts thermiques entre deux villes hôtes. Passer de Porto Alegre (14°C) à Fortaleza (29°C) représente 15°C d'écart sur 3 200+ km.",
    climateFrom: "Ville de Départ",
    climateTo: "Ville d'Arrivée",
    climateDistance: "Distance Aérienne",
    climateFlightEst: "Vol Direct Est.",
    climateTempSwing: "Écart Thermique",
    climateElevDelta: "Dénivelé Altitude",
    climateColCity: "Ville Hôte",
    climateColRegion: "Région",
    climateColTemp: "Moy. Juin–Juil",
    climateColHumidity: "Humidité",
    climateColElev: "Altitude",

    uefaOpen: "Détails ▾",
    uefaClose: "Fermer ▴",
    uefaEqLabel: "Résultat final :",
    uefaEqSentence: (w, _l, agg, sl, direct) =>
      direct
        ? `${w} s'impose ${agg} sur l'ensemble des deux matchs (retour 5 déc. : ${sl}) et se qualifie directement pour Brésil 2027.`
        : `${w} s'impose ${agg} au cumul (retour 5 déc. : ${sl}) et accède aux barrages intercontinentaux du 26 fév. 2027 à Rabat en tant que 8e vainqueur UEFA.`,
    uefaRuleNote:
      "Les 7 vainqueurs les mieux classés sont qualifiés directement pour Brésil 2027 ; l'Autriche (8e) dispute la finale des barrages le 26 fév. 2027 à Rabat.",
    uefaTestSimCta: "Groupes Officiels & Simulateur →",
    stadiumMatchesHeading: (count) => `${count} Matchs Officiels dans Ce Stade`,
    stadiumMatchesHint: "Toutes les affiches 2027 confirmées en heure de Brasília (BRT) et heure locale",
    groupStorylinesHeading: "Affiches Phares & Enjeux des Groupes A–H",
    groupStorylinesSub: "Les grands chocs et premières historiques issus du tirage officiel du 11 décembre à Rio.",
    storylineJumpLabel: "Voir le Groupe →",
    groupStorylines: [
      {
        badge: "Groupe H · Classique Mondial",
        title: "États-Unis – Suède pour la 8e Fois en Coupe du Monde",
        body: "Après les Philippines (28 juin) et l'Irlande (4 juil.), l'USWNT retrouve la Suède le 8 juillet à Brasília (#47), trois ans après leur huitième de finale 2023.",
        anchorGroup: "H",
      },
      {
        badge: "Groupes B & C · Chocs des Favorites",
        title: "L'Espagne face à l'Australie et l'Angleterre devant la Colombie",
        body: "Tenante du titre, l'Espagne débute contre l'Australie le 26 juin à Belo Horizonte, tandis que l'Angleterre croise la Colombie, le Danemark et le Maroc.",
        anchorGroup: "C",
      },
      {
        badge: "Groupes A & G · Pays Hôte & 4 Confédérations",
        title: "Ouverture du Brésil au Maracanã et Duel Japon – Pays-Bas",
        body: "Le Brésil lance le tournoi face à la Nouvelle-Zélande au Maracanã (24 juin) avant la Corée du Nord ; le Japon affronte les Pays-Bas, le Mexique et l'Algérie dans le G.",
        anchorGroup: "A",
      },
      {
        badge: "Groupes D, E & F · Bleues, Débutantes & Barrages",
        title: "La France avec l'Islande, le Cameroun et la Jamaïque",
        body: "La France ouvre le 27 juin à Salvador face à l'Islande néophyte ; l'Algérie et le Malawi vivent aussi leur 1re phase finale, et 3 places se jouent le 26 fév. à Rabat.",
        anchorGroup: "F",
      },
    ],
  },
  de: {
    simDrawCta: "Offizielle Gruppen & K.-o.-Sim →",
    uefaWireTitle: "UEFA-Playoff-Ergebnisse (5. Dez)",
    uefaAllTies: "Alle 8 Ergebnisse →",
    activeLeadTag: "OFFIZIELLE GRUPPEN A–H · 11. DEZ",
    activeDeskCaption: "Estádio do Maracanã · Eröffnung Brasilien–Neuseeland & Finale",

    simEyebrow: "Offizielle Auslosung MAM Rio (11. Dez.) · Gruppen A–H + K.-o.-Baum",
    simHeading: "Offizielle Gruppen A–H & K.-o.-Runden-Simulator",
    simLead:
      "Offizielle Gruppen A–H der Auslosung vom 11. Dezember 2026 im MAM Rio (Positionen A1–H4 inkl. Elo-Weiterkommenschancen). Simuliere aus den echten Gruppen die K.-o.-Phase bis zum Finale im Maracanã oder teste eine Alternativ-Auslosung.",
    simBtnFull: "Komplette Auslosung",
    simBtnRedraw: "Alternativ-Auslosung",
    simBtnStep: "Topf für Topf (1–4)",
    simBtnNextPot: (p) => `Topf ${p} ziehen`,
    simBtnCopyText: "Text kopieren",
    simBtnCopyLink: "Link kopieren",
    simBtnLinkCopied: "Link kopiert ✓",
    simBtnCopied: "Kopiert ✓",
    simBtnDownloadCard: "PNG-Karte laden",
    simBtnReset: "Offizielle Gruppen A–H",
    simTrackTeam: "Team hervorheben:",
    simVerifiedBanner: (c, seed) =>
      c === 0
        ? "✓ Offizielle Auslosung 11. Dez. MAM Rio · Gruppen A–H bestätigt"
        : `Alternativ-Auslosung #${c} · Code ${seed} · FIFA-Regeln geprüft (0 Konflikte)`,
    simToughestBanner: (g, p) => `Stärkste Gruppe (Top-3): Gruppe ${g} (${p} Elo)`,
    simToughestBadge: "Todesgruppe",
    simGroupLabel: (g) => `Gruppe ${g}`,
    simPotSlot: (p) => `Topf ${p}`,
    simAdvOddsLabel: "Weiter%",
    simFootnote:
      "Nutzt die offiziellen Lostöpfe der FIFA-Frauen-Weltrangliste vom 7. Dez. 2026 (29 qualifizierte Teams + 3 Playoff-Plätze in Topf 4). Weiterkommens-% basiert auf Elo-Stärke (Top 2 = 200%).",
    simPlayoffWinnerPrefix: "Playoff-Sieger",

    koBtnRun: "K.-o.-Runde simulieren →",
    koBtnRerun: "K.-o.-Runde neu simulieren",
    koBtnHide: "Turnierbaum ausblenden",
    koTitle: "Simulierte K.-o.-Phase (Top 2 jeder Gruppe)",
    koChampionLabel: "Simulierter Weltmeister",
    koRunnerUpLabel: "Vizeweltmeister",
    koThirdPlaceLabel: "Platz 3",
    koRoundR16: "Achtelfinale",
    koRoundQF: "Viertelfinale",
    koRoundSF: "Halbfinale",
    koRoundFinal: "Finale · Maracanã",
    koRoundThird: "Platz 3 · São Paulo",

    mapTitle: "Brasilien 2027 Spielorte · 8 Städte in 4 Regionen",
    mapSubtitle: "Wähle eine Stadt für Stadionfoto, Klima & Rolle",
    mapLegendHostRegion: "4 Gastgeber-Regionen (NO · ZW · SO · S)",
    mapLegendNorthZero: "Norden (0 Spielorte)",
    mapCapacityLabel: "Kapazität",
    mapRoleLabel: "Turnier-Rolle",
    mapClimateLabel: "Klima Juni–Juli",
    mapElevationLabel: "Höhenlage",
    mapPhotoCredit: "Foto:",
    mapAllCitiesLabel: "Alle 8 Spielorte",
    climateHeading: "Brasilien 4-Regionen Flugdistanz- & Klima-Matrix (Jun–Jul)",
    climateSub:
      "Vergleiche Flugstrecken und Temperaturunterschiede zwischen allen 8 WM-Städten. Zwischen Porto Alegre (14°C) und Fortaleza (29°C) liegen 15°C Unterschied und über 3.200 km.",
    climateFrom: "Abflugstadt",
    climateTo: "Zielstadt",
    climateDistance: "Flugdistanz",
    climateFlightEst: "Direktflug (ca.)",
    climateTempSwing: "Temperatur-Delta",
    climateElevDelta: "Höhenunterschied",
    climateColCity: "Spielort",
    climateColRegion: "Region",
    climateColTemp: "Ø Jun–Jul",
    climateColHumidity: "Luftfeuchte",
    climateColElev: "Höhe",

    uefaOpen: "Details ▾",
    uefaClose: "Schließen ▴",
    uefaEqLabel: "Endergebnis:",
    uefaEqSentence: (w, _l, agg, sl, direct) =>
      direct
        ? `${w} gewann insgesamt ${agg} (Rückspiel 5. Dez.: ${sl}) und qualifizierte sich direkt für Brasilien 2027.`
        : `${w} gewann insgesamt ${agg} (Rückspiel 5. Dez.: ${sl}) und zieht als 8. UEFA-Sieger ins globale Playoff-Finale am 26. Feb. 2027 in Rabat ein.`,
    uefaRuleNote:
      "Die 7 bestplatzierten UEFA-Sieger qualifizierten sich direkt für Brasilien 2027; Österreich (8.) spielt im globalen Playoff-Finale am 26. Feb. 2027 in Rabat.",
    uefaTestSimCta: "Offizielle Gruppen & K.-o.-Sim →",
    stadiumMatchesHeading: (count) => `${count} Offizielle Spiele in diesem Stadion`,
    stadiumMatchesHint: "Alle bestätigten Partien 2027 in Brasília-Zeit (BRT) & Deiner Ortszeit",
    groupStorylinesHeading: "Auslosungs-Highlights & Top-Duelle der Gruppen A–H",
    groupStorylinesSub: "Was die Auslosung vom 11. Dezember in Rio für Deutschland, Titelverteidiger Spanien & Co. bedeutet.",
    storylineJumpLabel: "Zur Gruppe →",
    groupStorylines: [
      {
        badge: "Gruppe E · DFB-Weg",
        title: "Deutschland trifft auf Norwegen, Südkorea & Playoff-Pfad 3",
        body: "DFB-Frauen (#3) starten am 27. Juni in Recife gegen Haiti/Ghana, spielen am 2. Juli in Fortaleza gegen Südkorea und am 7. Juli in Belo Horizonte gegen Norwegen.",
        anchorGroup: "E",
      },
      {
        badge: "Gruppe H · WM-Dauerbrenner",
        title: "USA vs. Schweden zum 8. Mal bei einer Frauen-WM",
        body: "Rekordweltmeister USA trifft nach Spielen gegen die Philippinen und Irland am 8. Juli in Brasília (#47) erneut auf Achtelfinal-Bezwinger Schweden.",
        anchorGroup: "H",
      },
      {
        badge: "Gruppen B & C · Topfavoriten",
        title: "Spanien startet gegen Australien, England fordert Kolumbien",
        body: "Weltmeister Spanien (#1) beginnt am 26. Juni in Belo Horizonte gegen Australien; Europameister England trifft auf Marokko, Kolumbien und Dänemark.",
        anchorGroup: "C",
      },
      {
        badge: "Gruppen A & G · Gastgeber & Debütanten",
        title: "Brasilien eröffnet im Maracanã; Algerien, Island & Malawi erstmals dabei",
        body: "Brasilien empfängt am 24. Juni Neuseeland im Maracanã. Algerien, Island und Malawi feiern ihre WM-Premiere; die letzten 3 Teams stehen am 26. Feb. in Rabat fest.",
        anchorGroup: "A",
      },
    ],
  },
  pt: {
    simDrawCta: "Grupos Oficiais e Mata-Mata →",
    uefaWireTitle: "Resultados Playoffs UEFA (5 Dez)",
    uefaAllTies: "Todos os 8 resultados →",
    activeLeadTag: "GRUPOS OFICIAIS A–H · 11 DEZ",
    activeDeskCaption: "Estádio do Maracanã · Abertura Brasil x Nova Zelândia e Final",

    simEyebrow: "Resultado Oficial MAM Rio (11 Dez) · Grupos A–H + Simulador Mata-Mata",
    simHeading: "Grupos Oficiais A–H e Simulador do Mata-Mata",
    simLead:
      "Grupos oficiais A–H sorteados em 11 de dezembro de 2026 no MAM Rio (posições A1–H4 e probabilidades Elo de avançar às oitavas). Simule o chaveamento do mata-mata até a Final no Maracanã a partir dos grupos reais ou teste um sorteio alternativo.",
    simBtnFull: "Simular Sorteio Completo",
    simBtnRedraw: "Simular Outro Sorteio",
    simBtnStep: "Pote a Pote (1–4)",
    simBtnNextPot: (p) => `Sortear Pote ${p}`,
    simBtnCopyText: "Copiar Texto",
    simBtnCopyLink: "Copiar Link",
    simBtnLinkCopied: "Link Copiado ✓",
    simBtnCopied: "Copiado ✓",
    simBtnDownloadCard: "Baixar Cartão PNG",
    simBtnReset: "Grupos Oficiais A–H",
    simTrackTeam: "Destacar seleção:",
    simVerifiedBanner: (c, seed) =>
      c === 0
        ? "✓ Sorteio Oficial 11 Dez MAM Rio · Grupos A–H Confirmados"
        : `Simulação Alternativa #${c} · Código ${seed} · Regras FIFA verificadas (0 conflitos)`,
    simToughestBanner: (g, p) => `Grupo Mais Difícil (Top-3): Grupo ${g} (${p} Elo)`,
    simToughestBadge: "Grupo da Morte",
    simGroupLabel: (g) => `Grupo ${g}`,
    simPotSlot: (p) => `Pote ${p}`,
    simAdvOddsLabel: "Class%",
    simFootnote:
      "Usa os potes oficiais do Ranking Feminino da FIFA de 7 dez 2026 (29 seleções confirmadas + 3 vagas da repescagem no Pote 4). As chances de avançar às oitavas usam força Elo (soma = 200%).",
    simPlayoffWinnerPrefix: "Vencedora Repescagem",

    koBtnRun: "Simular Mata-Mata deste Sorteio →",
    koBtnRerun: "Simular Mata-Mata de Novo",
    koBtnHide: "Ocultar Mata-Mata",
    koTitle: "Mata-Mata Simulado (Top 2 de Cada Grupo)",
    koChampionLabel: "Campeã Simulada",
    koRunnerUpLabel: "Vice-Campeã",
    koThirdPlaceLabel: "3º Lugar",
    koRoundR16: "Oitavas de Final",
    koRoundQF: "Quartas de Final",
    koRoundSF: "Semifinais",
    koRoundFinal: "Final · Maracanã",
    koRoundThird: "3º Lugar · São Paulo",

    mapTitle: "Mapa Brasil 2027 · 8 Cidades em 4 Regiões",
    mapSubtitle: "Escolha uma cidade para ver foto, clima e jogos",
    mapLegendHostRegion: "4 Regiões-Sede (NE · CO · SE · S)",
    mapLegendNorthZero: "Norte (0 cidades-sede)",
    mapCapacityLabel: "Capacidade",
    mapRoleLabel: "Jogos no Torneio",
    mapClimateLabel: "Clima Junho–Julho",
    mapElevationLabel: "Altitude",
    mapPhotoCredit: "Foto:",
    mapAllCitiesLabel: "Todas as 8 Cidades-Sede",
    climateHeading: "Matriz de Voos & Clima nas 4 Regiões do Brasil (Jun–Jul)",
    climateSub:
      "Compare distâncias aéreas e choque térmico entre quaisquer duas sedes de 2027. Viajar de Porto Alegre (14°C) a Fortaleza (29°C) exige cruzar 3.200+ km com 15°C de diferença.",
    climateFrom: "Cidade de Origem",
    climateTo: "Cidade de Destino",
    climateDistance: "Distância Aérea",
    climateFlightEst: "Voo Direto Est.",
    climateTempSwing: "Variação Térmica",
    climateElevDelta: "Diferença de Altitude",
    climateColCity: "Cidade-Sede",
    climateColRegion: "Região",
    climateColTemp: "Média Jun–Jul",
    climateColHumidity: "Umidade",
    climateColElev: "Altitude",

    uefaOpen: "Detalhes ▾",
    uefaClose: "Fechar ▴",
    uefaEqLabel: "Resultado final:",
    uefaEqSentence: (w, _l, agg, sl, direct) =>
      direct
        ? `${w} venceu por ${agg} no agregado (volta 5 dez: ${sl}) e garantiu vaga direta no Brasil 2027.`
        : `${w} venceu por ${agg} no agregado (volta 5 dez: ${sl}) e avançou à repescagem mundial de 26 fev 2027 em Rabat como 8ª vencedora UEFA.`,
    uefaRuleNote:
      "As 7 vencedoras mais bem ranqueadas garantiram vaga direta no Brasil 2027; a Áustria (8ª) disputa a repescagem mundial em 26 fev 2027 em Rabat.",
    uefaTestSimCta: "Grupos Oficiais e Mata-Mata →",
    stadiumMatchesHeading: (count) => `${count} Jogos Oficiais neste Estádio`,
    stadiumMatchesHint: "Todas as partidas confirmadas de 2027 no Horário de Brasília (BRT) e local",
    groupStorylinesHeading: "Destaques e Grandes Clássicos Definidos no Sorteio",
    groupStorylinesSub: "Os caminhos de Brasil, Espanha, EUA e Inglaterra após o Sorteio de 11 de dezembro no MAM Rio.",
    storylineJumpLabel: "Ver Grupo →",
    groupStorylines: [
      {
        badge: "Grupo A · Caminho do Brasil",
        title: "Estreia no Maracanã e Duelo Contra a Coreia do Norte em SP",
        body: "O Brasil abre em 24 jun no Maracanã contra a Nova Zelândia, joga em 29 jun na Arena Itaquera (SP) contra a Coreia do Norte e fecha o grupo em 4 jul em Brasília (#34).",
        anchorGroup: "A",
      },
      {
        badge: "Grupo H · Clássico Mundial",
        title: "Estados Unidos x Suécia pela 8ª Vez na História das Copas",
        body: "Após encarar Filipinas (28 jun) e Irlanda (4 jul), as americanas encerram a fase em 8 jul no Mané Garrincha diante da Suécia em duelo direto pelo 1º lugar.",
        anchorGroup: "H",
      },
      {
        badge: "Grupos B e C · Campeãs em Campo",
        title: "Espanha Encara Austrália e Argentina; Inglaterra Pega Colômbia",
        body: "A atual campeã Espanha abre em Belo Horizonte contra a Austrália (26 jun) e enfrenta a Argentina em 5 jul; a Inglaterra mede forças com Marrocos, Colômbia e Dinamarca.",
        anchorGroup: "C",
      },
      {
        badge: "Grupos D, F e G · Estreias Históricas",
        title: "Argélia, Islândia e Malaui Fazem Sua 1ª Copa; 3 Vagas na Repescagem",
        body: "A Seleção Japonesa enfrenta México, Holanda e a estreante Argélia no G; França encara a estreante Islândia no F; e as 3 últimas vagas saem em 26 fev 2027 em Rabat.",
        anchorGroup: "G",
      },
    ],
  },
  ar: {
    simDrawCta: "المجموعات الرسمية ومحاكي الإقصائيات ←",
    uefaWireTitle: "نتائج ملحق أوروبا (5 ديسمبر)",
    uefaAllTies: "جميع النتائج الـ8 ←",
    activeLeadTag: "المجموعات الرسمية A–H · 11 ديسمبر",
    activeDeskCaption: "ملعب ماراكانا · افتتاح البرازيل ونيوزيلندا والنهائي",

    simEyebrow: "نتائج قرعة MAM ريو الرسمية (11 ديسمبر) · المجموعات A–H + الإقصائيات",
    simHeading: "المجموعات الرسمية A–H ومحاكي الأدوار الإقصائية",
    simLead:
      "المجموعات الرسمية A–H كما سُحبت يوم 11 ديسمبر 2026 في ريو (المراكز A1–H4 مع نسب التأهل Elo). يمكنك محاكاة الأدوار الإقصائية من دور الـ16 حتى نهائي ماراكانا انطلاقاً من المجموعات الرسمية أو تجربة سحب افتراضي بديل.",
    simBtnFull: "محاكاة القرعة الكاملة",
    simBtnRedraw: "محاكاة قرعة افتراضية",
    simBtnStep: "وعاء تلو وعاء (1–4)",
    simBtnNextPot: (p) => `سحب الوعاء ${p}`,
    simBtnCopyText: "نسخ النص",
    simBtnCopyLink: "نسخ رابط المشاركة",
    simBtnLinkCopied: "تم نسخ الرابط ✓",
    simBtnCopied: "تم النسخ ✓",
    simBtnDownloadCard: "تحميل بطاقة PNG",
    simBtnReset: "المجموعات الرسمية A–H",
    simTrackTeam: "تتبّع منتخب:",
    simVerifiedBanner: (c, seed) =>
      c === 0
        ? "✓ قرعة 11 ديسمبر الرسمية (MAM ريو) · اعتماد المجموعات A–H"
        : `محاكاة بديلة #${c} · رمز ${seed} · تم التحقق من قواعد الفيفا (0 تعارض)`,
    simToughestBanner: (g, p) => `أصعب مجموعة (قوة أول 3): المجموعة ${g} (${p} Elo)`,
    simToughestBadge: "مجموعة الموت",
    simGroupLabel: (g) => `المجموعة ${g}`,
    simPotSlot: (p) => `الوعاء ${p}`,
    simAdvOddsLabel: "تأهل%",
    simFootnote:
      "يعتمد الأوعية الرسمية الصادرة بتصنيف الفيفا للسيدات في 7 ديسمبر 2026 (29 منتخباً متأهلاً + 3 مقاعد للملحق في الوعاء الرابع). نسب التأهل مشتقة من تصنيف الفيفا (مجموع أول منتخبين 200%).",
    simPlayoffWinnerPrefix: "الفائز من الملحق",

    koBtnRun: "محاكاة الأدوار الإقصائية ←",
    koBtnRerun: "إعادة محاكاة الإقصائيات",
    koBtnHide: "إخفاء الجدول",
    koTitle: "الأدوار الإقصائية المحاكاة (أول منتخبين من كل مجموعة)",
    koChampionLabel: "البطل المتوقع",
    koRunnerUpLabel: "الوصيف",
    koThirdPlaceLabel: "المركز الثالث",
    koRoundR16: "دور الـ16",
    koRoundQF: "ربع النهائي",
    koRoundSF: "نصف النهائي",
    koRoundFinal: "النهائي · ماراكانا",
    koRoundThird: "المركز الثالث · ساو باولو",

    mapTitle: "خريطة ملاعب البرازيل 2027 · 8 مدن في 4 أقاليم",
    mapSubtitle: "اختر مدينة لعرض صورة الملعب والمناخ والدور",
    mapLegendHostRegion: "4 أقاليم مستضيفة (شمال شرق · وسط غرب · جنوب شرق · جنوب)",
    mapLegendNorthZero: "الشمال (0 ملاعب مستضيفة)",
    mapCapacityLabel: "السعة",
    mapRoleLabel: "الدور في البطولة",
    mapClimateLabel: "مناخ يونيو–يوليو",
    mapElevationLabel: "الارتفاع",
    mapPhotoCredit: "الصورة:",
    mapAllCitiesLabel: "جميع المدن الـ8 المستضيفة",
    climateHeading: "مصفوفة السفر والمناخ عبر أقاليم البرازيل الـ4 (يونيو–يوليو)",
    climateSub:
      "قارن مسافات الطيران والفارق الحراري بين أي مدينتين مستضيفتين. الانتقال بين بورتو أليغري (14°م) وفورتاليزا (29°م) يعني فارق 15°م وأكثر من 3,200 كم.",
    climateFrom: "مدينة المغادرة",
    climateTo: "مدينة الوصول",
    climateDistance: "مسافة الطيران",
    climateFlightEst: "مدة الرحلة المباشرة",
    climateTempSwing: "فارق الحرارة",
    climateElevDelta: "فارق الارتفاع",
    climateColCity: "المدينة المستضيفة",
    climateColRegion: "الإقليم",
    climateColTemp: "متوسط يونيو–يوليو",
    climateColHumidity: "الرطوبة",
    climateColElev: "الارتفاع",

    uefaOpen: "التفاصيل ▾",
    uefaClose: "إغلاق ▴",
    uefaEqLabel: "النتيجة النهائية:",
    uefaEqSentence: (w, _l, agg, sl, direct) =>
      direct
        ? `تأهل منتخب ${w} مباشرة إلى البرازيل 2027 بعد الفوز بمجموع ${agg} (إياب 5 ديسمبر: ${sl}).`
        : `تأهل منتخب ${w} بمجموع ${agg} (إياب 5 ديسمبر: ${sl}) ليخوض نهائي الملحق العالمي في الرباط يوم 26 فبراير 2027 بصفته ثامن الفائزين أوروبياً.`,
    uefaRuleNote:
      "تأهل أفضل 7 فائزين أوروبيين مباشرة إلى البرازيل 2027، بينما انتقلت النمسا (الثامنة) إلى نهائي الملحق العالمي بالرباط يوم 26 فبراير 2027.",
    uefaTestSimCta: "المجموعات الرسمية ومحاكي الإقصائيات ←",
    stadiumMatchesHeading: (count) => `${count} مباريات رسمية في هذا الملعب`,
    stadiumMatchesHint: "جميع مباريات 2027 المؤكدة بتوقيت البرازيل (BRT) وتوقيتك المحلي",
    groupStorylinesHeading: "أبرز مواجهات وقصص المجموعات A–H بعد القرعة",
    groupStorylinesSub: "ماذا أسفرت قرعة 11 ديسمبر الرسمية في ريو لمنتخبات المغرب والجزائر والبرازيل وإسبانيا وأمريكا.",
    storylineJumpLabel: "الانتقال للمجموعة ←",
    groupStorylines: [
      {
        badge: "المجموعة B · طريق المغرب",
        title: "المغرب في مواجهة إنجلترا وكولومبيا والدنمارك",
        body: "يستهل منتخب المغرب مشواره يوم 25 يونيو في ساو باولو أمام إنجلترا، ثم يواجه الدنمارك في بورتو أليغري (30 يونيو) وكولومبيا في ريسيفي (5 يوليو).",
        anchorGroup: "B",
      },
      {
        badge: "المجموعة G · مشاركة تاريخية",
        title: "الجزائر في أول ظهور مونديالي أمام اليابان وهولندا والمكسيك",
        body: "تلعب الجزائر أول مباراة في تاريخها بكأس العالم للسيدات يوم 28 يونيو ضد هولندا في فورتاليزا، ثم المكسيك (3 يوليو) واليابان (8 يوليو).",
        anchorGroup: "G",
      },
      {
        badge: "المجموعة H · قمة تقليدية",
        title: "أمريكا والسويد في مواجهة ثامنة بتاريخ كأس العالم",
        body: "تلتقي الولايات المتحدة مع السويد يوم 8 يوليو في برازيليا (#47) بعد مواجهتي الفلبين وأيرلندا في أقوى ختام لدور المجموعات.",
        anchorGroup: "H",
      },
      {
        badge: "المجموعة A وC · البرازيل وإسبانيا",
        title: "افتتاح البرازيل في ماراكانا وحاملة اللقب إسبانيا أمام أستراليا",
        body: "تفتتح البرازيل البطولة ضد نيوزيلندا يوم 24 يونيو في ماراكانا، بينما تبدأ إسبانيا الدفاع عن لقبها أمام أستراليا يوم 26 يونيو في بيلو هوريزونتي.",
        anchorGroup: "A",
      },
    ],
  },
  ja: {
    simDrawCta: "公式グループ＆決勝T予測 →",
    uefaWireTitle: "12/5 UEFAプレーオフ結果",
    uefaAllTies: "全8試合の結果 →",
    activeLeadTag: "公式グループA–H · 12月11日確定",
    activeDeskCaption: "マラカナン · 開幕戦ブラジル対NZ＆決勝会場",

    simEyebrow: "12月11日 MAM Rio 公式抽選結果 · グループA–H＋決勝Tシミュレーター",
    simHeading: "公式グループA–H ＆ 決勝トーナメントシミュレーター",
    simLead:
      "2026年12月11日にリオ（MAM Rio）で確定した公式グループA〜H（A1〜H4の全32枠＋Elo突破確率）を表示中。実際の組み合わせからマラカナン決勝までの決勝トーナメントを予測できるほか、別パターンの仮想抽選も試せます。",
    simBtnFull: "全8組を一括抽選",
    simBtnRedraw: "仮想抽選を試す",
    simBtnStep: "ポット順に引く (1–4)",
    simBtnNextPot: (p) => `ポット ${p} を引く`,
    simBtnCopyText: "テキストコピー",
    simBtnCopyLink: "共有リンクをコピー",
    simBtnLinkCopied: "リンクをコピーしました ✓",
    simBtnCopied: "コピー済み ✓",
    simBtnDownloadCard: "PNG画像を保存",
    simBtnReset: "公式グループA–Hに戻す",
    simTrackTeam: "注目チーム:",
    simVerifiedBanner: (c, seed) =>
      c === 0
        ? "✓ 12月11日 MAM Rio 公式抽選結果 · 全グループA–H確定"
        : `仮想抽選 #${c} · Seed ${seed} · FIFA規則クリア (違反0件)`,
    simToughestBanner: (g, p) => `最激戦グループ (上位3強評価): グループ ${g} (${p} Elo)`,
    simToughestBadge: "死の組",
    simGroupLabel: (g) => `グループ ${g}`,
    simPotSlot: (p) => `ポット ${p}`,
    simAdvOddsLabel: "突破%",
    simFootnote:
      "2026年12月7日発表のFIFA女子世界ランキング公式ポットを使用（確定29カ国＋ポット4の大陸間PO3枠）。突破%は最新ランキング準拠のElo強度から算出（各組上位2カ国合計200%）。",
    simPlayoffWinnerPrefix: "大陸間PO勝者",

    koBtnRun: "この抽選から決勝Tをシミュレート →",
    koBtnRerun: "決勝Tを再シミュレート",
    koBtnHide: "トーナメント表を隠す",
    koTitle: "決勝トーナメント予想（各組上位2カ国）",
    koChampionLabel: "予想優勝国",
    koRunnerUpLabel: "準優勝",
    koThirdPlaceLabel: "3位",
    koRoundR16: "ラウンド16",
    koRoundQF: "準々決勝",
    koRoundSF: "準決勝",
    koRoundFinal: "決勝 · マラカナン",
    koRoundThird: "3位決定戦 · サンパウロ",

    mapTitle: "ブラジル2027開催マップ · 4地域8都市",
    mapSubtitle: "都市ピンをクリックして写真・気候・開催試合を表示",
    mapLegendHostRegion: "4開催地域 (北東・中西部・南東・南部)",
    mapLegendNorthZero: "北部（開催都市なし）",
    mapCapacityLabel: "収容人数",
    mapRoleLabel: "主要開催試合",
    mapClimateLabel: "6〜7月の気候",
    mapElevationLabel: "標高",
    mapPhotoCredit: "写真:",
    mapAllCitiesLabel: "全8開催都市",
    climateHeading: "ブラジル4地域 移動距離＆6〜7月気候ストレス比較",
    climateSub:
      "任意の2都市間の飛行距離と寒暖差を比較。南部の冬のポルトアレグレ(14°C)から熱帯のフォルタレザ(29°C)への移動は3,200km超・気温差15°Cに達します。",
    climateFrom: "出発都市",
    climateTo: "到着都市",
    climateDistance: "直線飛行距離",
    climateFlightEst: "直行便目安",
    climateTempSwing: "気温差 (6〜7月)",
    climateElevDelta: "標高差",
    climateColCity: "開催都市",
    climateColRegion: "地域",
    climateColTemp: "6〜7月平均",
    climateColHumidity: "湿度",
    climateColElev: "標高",

    uefaOpen: "詳細 ▾",
    uefaClose: "閉じる ▴",
    uefaEqLabel: "最終結果:",
    uefaEqSentence: (w, _l, agg, sl, direct) =>
      direct
        ? `${w}が2戦合計${agg}で勝利（12/5第2戦：${sl}）し、ブラジル2027本大会への直接出場を確定。`
        : `${w}が2戦合計${agg}で勝利（12/5第2戦：${sl}）し、UEFA8番目の勝者として2027年2月26日ラバト開催の大陸間プレーオフへ進出。`,
    uefaRuleNote:
      "上位7勝者がブラジル2027本大会へ直接出場確定。8番目の勝者オーストリアは2027年2月26日ラバト開催の大陸間プレーオフへ進みました。",
    uefaTestSimCta: "公式グループ＆決勝T予測 →",
    stadiumMatchesHeading: (count) => `このスタジアムの公式戦 ${count}試合`,
    stadiumMatchesHint: "ブラジル時間（BRT）および日本時間（JST等）の確定全日程",
    groupStorylinesHeading: "組み合わせ抽選後の注目カード＆大会ストーリー",
    groupStorylinesSub: "12月11日のMAM Rio公式抽選で決まったなでしこジャパン（G組）と強豪国の行方。",
    storylineJumpLabel: "グループを見る →",
    groupStorylines: [
      {
        badge: "グループG · なでしこジャパン",
        title: "日本はメキシコ・オランダ・初出場アルジェリアと対戦",
        body: "6/28にミネイロンでメキシコ、7/3にマラカナンでオランダ、7/8にイタケラでアルジェリアと激突。突破すれば7/12サルヴァドールまたは7/13ブラジリアへ進みます。",
        anchorGroup: "G",
      },
      {
        badge: "グループH · 因縁の再戦",
        title: "アメリカ対スウェーデンがW杯8度目の顔合わせ",
        body: "女王奪還を狙うアメリカはフィリピン、アイルランド戦を経て、7月8日ブラジリア最終戦（第47試合）で2023年R16敗戦相手のスウェーデンと対戦します。",
        anchorGroup: "H",
      },
      {
        badge: "グループB & C · 優勝候補の激突",
        title: "前回女王スペインはオーストラリアと同組、イングランドはB組",
        body: "スペイン（FIFA1位）は6/26にベロオリゾンテでオーストラリアと開幕戦を迎えアルゼンチンとも対戦。イングランドはモロッコ、コロンビア、デンマークと同組。",
        anchorGroup: "C",
      },
      {
        badge: "グループA & D/E/F · 開幕戦＆3カ国初出場",
        title: "開催国ブラジルはマラカナン開幕、アルジェリア・アイスランド・マラウイ初参戦",
        body: "6月24日の開幕戦でブラジルがニュージーランドと対戦。アルジェリア、アイスランド、マラウイが初出場を決め、残り3枠は2027年2月26日ラバトの大陸間POで決まります。",
        anchorGroup: "A",
      },
    ],
  },
};

export function getWwcInteractiveCopy(lang: Lang): WwcInteractiveCopy {
  return INTERACTIVE_COPY[lang] ?? INTERACTIVE_COPY.en;
}

const REGION_NAMES: Record<BrazilMacroRegion, Record<Lang, string>> = {
  north: {
    en: "North",
    tr: "Kuzey",
    es: "Norte",
    fr: "Nord",
    de: "Norden",
    pt: "Norte",
    ar: "الشمال",
    ja: "北部",
  },
  northeast: {
    en: "Northeast",
    tr: "Kuzeydoğu",
    es: "Noreste",
    fr: "Nord-Est",
    de: "Nordosten",
    pt: "Nordeste",
    ar: "الشمال الشرقي",
    ja: "北東部",
  },
  "central-west": {
    en: "Central-West",
    tr: "Orta-Batı",
    es: "Centro-Oeste",
    fr: "Centre-Ouest",
    de: "Zentralwesten",
    pt: "Centro-Oeste",
    ar: "الوسط الغربي",
    ja: "中西部",
  },
  southeast: {
    en: "Southeast",
    tr: "Güneydoğu",
    es: "Sureste",
    fr: "Sud-Est",
    de: "Südosten",
    pt: "Sudeste",
    ar: "الجنوب الشرقي",
    ja: "南東部",
  },
  south: {
    en: "South",
    tr: "Güney",
    es: "Sur",
    fr: "Sud",
    de: "Süden",
    pt: "Sul",
    ar: "الجنوب",
    ja: "南部",
  },
};

export function getBrazilRegionLabel(region: BrazilMacroRegion, lang: Lang): string {
  return REGION_NAMES[region]?.[lang] ?? REGION_NAMES[region].en;
}

export interface LocalizedStadiumCopy {
  keyMatches: string;
  description: string;
  womensFootballNote: string;
  climateNote: string;
}

const STADIUM_LOCALIZED: Record<string, Partial<Record<Lang, LocalizedStadiumCopy>>> = {
  "maracana-rio-de-janeiro": {
    tr: {
      keyMatches: "Açılış: Brezilya – Yeni Zelanda (24 Haz), Çeyrek/Yarı Final ve Final (25 Tem)",
      description: "Turnuvanın en büyük stadyumu olan Maracanã, 24 Haziran'daki Brezilya – Yeni Zelanda açılış maçına, çeyrek ve yarı finale ve 25 Temmuz Finaline ev sahipliği yapacak.",
      womensFootballNote: "2016 Rio Olimpiyatları kadın futbol finalini ve Brezilya'nın yarı finalini 70.000'den fazla seyirci önünde ağırladı.",
      climateNote: "20–26°C · Ilıman kıyı kışı, düşük yağış",
    },
    es: {
      keyMatches: "Inauguración: Brasil vs Nueva Zelanda (24 jun), Cuartos, Semifinal y Final (25 jul)",
      description: "El estadio más grande del torneo albergará el partido inaugural Brasil vs. Nueva Zelanda el 24 de junio, cuartos, una semifinal y la Final del 25 de julio.",
      womensFootballNote: "Fue sede de la final olímpica femenina de 2016 y de la semifinal de Brasil ante más de 70.000 espectadores.",
      climateNote: "20–26°C · Invierno costero templado",
    },
    fr: {
      keyMatches: "Ouverture : Brésil – Nouvelle-Zélande (24 juin), Quart, Demi-finale et Finale (25 juil)",
      description: "Plus grande enceinte du tournoi, le Maracanã accueillera le match d'ouverture Brésil – Nouvelle-Zélande le 24 juin, un quart de finale, une demi-finale et la finale du 25 juillet.",
      womensFootballNote: "A accueilli la finale olympique féminine 2016 devant plus de 70 000 spectateurs.",
      climateNote: "20–26°C · Hiver côtier doux",
    },
    de: {
      keyMatches: "Eröffnung: Brasilien – Neuseeland (24. Jun), Viertel-/Halbfinale & Finale (25. Jul)",
      description: "Das größte Turnierstadion ist Schauplatz des Eröffnungsspiels Brasilien – Neuseeland am 24. Juni, eines Viertel- und Halbfinales sowie des Finales am 25. Juli.",
      womensFootballNote: "Austragungsort des Olympischen Frauen-Finals 2016 vor über 70.000 Fans.",
      climateNote: "20–26°C · Milder Küstenwinter",
    },
    pt: {
      keyMatches: "Abertura: Brasil x Nova Zelândia (24 jun), Quartas, Semifinal e Final (25 jul)",
      description: "Maior estádio da Copa de 2027, receberá a abertura Brasil x Nova Zelândia em 24 de junho, quartas, uma semifinal e a Final em 25 de julho.",
      womensFootballNote: "Sediou a final olímpica feminina de 2016 e a semifinal do Brasil com público acima de 70 mil torcedores.",
      climateNote: "20–26°C · Inverno litorâneo ameno",
    },
    ar: {
      keyMatches: "الافتتاح: البرازيل ضد نيوزيلندا (24 يونيو)، ربع ونصف النهائي والنهائي (25 يوليو)",
      description: "أكبر ملاعب البطولة يستضيف مباراة الافتتاح بين البرازيل ونيوزيلندا في 24 يونيو، وربع النهائي، ونصف النهائي، والنهائي في 25 يوليو.",
      womensFootballNote: "استضاف نهائي أولمبياد ريو 2016 للسيدات أمام أكثر من 70 ألف متفرج.",
      climateNote: "20–26°م · شتاء ساحلي معتدل",
    },
    ja: {
      keyMatches: "開幕戦ブラジル対NZ (6/24)・準々決勝・準決勝・決勝 (7/25)",
      description: "大会最大の収容人数を誇り、6月24日のブラジル対ニュージーランド開幕戦、準々決勝、準決勝、7月25日の決勝を開催します。",
      womensFootballNote: "2016年リオ五輪女子サッカー決勝で7万人以上を動員した歴史的会場です。",
      climateNote: "20–26°C · 穏やかな海辺の冬",
    },
  },
  "arena-itaquera-sao-paulo": {
    tr: {
      keyMatches: "Brezilya – Kuzey Kore (29 Haz), Çeyrek/Yarı Final ve Üçüncülük Maçı",
      description: "São Paulo'nun doğusundaki 2014 Dünya Kupası stadyumu, sahaya çok yakın dik tribünleriyle bir çeyrek finale, bir yarı finale ve üçüncülük maçına ev sahipliği yapacak.",
      womensFootballNote: "Corinthians Feminino'nun iç saha stadyumu; Brasileirão Feminino maçlarında düzenli olarak 40.000'in üzerinde taraftar çekiyor.",
      climateNote: "14–23°C · Serin ve ferah akşamlar",
    },
    es: {
      keyMatches: "Brasil vs Corea del Norte (29 jun), Cuartos, Semifinal y Tercer puesto",
      description: "Sede del Mundial 2014 en el este de São Paulo, con gradas muy cerca del campo; albergará un partido de cuartos, una semifinal y el partido por el tercer puesto.",
      womensFootballNote: "Casa de Corinthians Feminino, habitual con entradas de más de 40.000 hinchas.",
      climateNote: "14–23°C · Noches frescas",
    },
    fr: {
      keyMatches: "Brésil – Corée du Nord (29 juin), Quart, Demi-finale et 3e place",
      description: "Construit pour 2014 à l'est de São Paulo, ce stade aux tribunes abruptes accueillera un quart de finale, une demi-finale et la petite finale.",
      womensFootballNote: "Stade de Corinthians Feminino, qui attire régulièrement plus de 40 000 supporters.",
      climateNote: "14–23°C · Soirées fraîches",
    },
    de: {
      keyMatches: "Brasilien – Nordkorea (29. Jun), Viertel-/Halbfinale & Spiel um Platz 3",
      description: "Das steile WM-2014-Stadion im Osten São Paulos richtet ein Viertel- und ein Halbfinale sowie das Spiel um Platz drei aus.",
      womensFootballNote: "Heimstätte von Corinthians Feminino mit regelmäßig über 40.000 Zuschauern.",
      climateNote: "14–23°C · Kühle Abende",
    },
    pt: {
      keyMatches: "Brasil x Coreia do Norte (29 jun), Quartas, Semifinal e 3º lugar",
      description: "Palco da Copa de 2014 na zona leste paulistana, com arquibancadas próximas ao gramado; receberá quartas de final, uma semifinal e a disputa de terceiro lugar.",
      womensFootballNote: "Casa do Corinthians Feminino, com recordes de público acima de 40 mil torcedores no Brasileirão Feminino.",
      climateNote: "14–23°C · Noites frescas",
    },
    ar: {
      keyMatches: "البرازيل ضد كوريا الشمالية (29 يونيو)، ربع النهائي، نصف النهائي والمركز الثالث",
      description: "ملعب مونديال 2014 في شرق ساو باولو بمدرجات قريبة من أرضية الملعب، يستضيف ربع نهائي ونصف نهائي ومباراة المركز الثالث.",
      womensFootballNote: "معقل نادي كورينثيانز للسيدات الذي يجذب بانتظام أكثر من 40 ألف مشجع.",
      climateNote: "14–23°م · أمسيات معتدلة باردة",
    },
    ja: {
      keyMatches: "ブラジル対北朝鮮 (6/29)・準々決勝・準決勝・3位決定戦",
      description: "サンパウロ東部の2014年W杯会場。ピッチに近い急勾配スタンドが特徴で、準々決勝、準決勝、3位決定戦を開催。",
      womensFootballNote: "コリンチャンス女子の本拠地で、国内戦でも4万人超の観客を集めます。",
      climateNote: "14–23°C · 涼しく快適な夜",
    },
  },
  "mane-garrincha-brasilia": {
    tr: {
      keyMatches: "Yol 1 – Brezilya (4 Tem), İsveç – ABD (8 Tem) ve Son 16 Turu",
      description: "72.788 kapasitesiyle turnuvanın ikinci en büyük stadı; 1.120 metre rakımda kuru Haziran–Temmuz havasında maçlara ev sahipliği yapacak.",
      womensFootballNote: "2016 Olimpiyatları kadın futbol maçları ve Brezilya A Milli Kadın Takımı karşılaşmalarına ev sahipliği yaptı.",
      climateNote: "15–26°C · Kuru, 1.120 m rakım",
    },
    es: {
      keyMatches: "Ruta 1 vs Brasil (4 jul), Suecia vs EE. UU. (8 jul) y Octavos de final",
      description: "Segundo estadio más grande de 2027, ubicado en Brasilia a 1.120 m de altitud con clima seco en junio y julio.",
      womensFootballNote: "Sede de partidos del torneo olímpico femenino 2016 y amistosos de Brasil.",
      climateNote: "15–26°C · Seco, 1.120 m altitud",
    },
    fr: {
      keyMatches: "Voie 1 – Brésil (4 juil), Suède – États-Unis (8 juil) et Huitièmes de finale",
      description: "Deuxième plus grande capacité du tournoi, situé à 1 120 m d'altitude à Brasília dans un climat sec en juin–juillet.",
      womensFootballNote: "A accueilli des matchs du tournoi olympique féminin 2016.",
      climateNote: "15–26°C · Sec, 1 120 m d'altitude",
    },
    de: {
      keyMatches: "Pfad 1 – Brasilien (4. Jul), Schweden – USA (8. Jul) & Achtelfinale",
      description: "Zweitgrößtes Stadion des Turniers auf 1.120 m Höhe in Brasília mit trockenem Juni–Juli-Wetter.",
      womensFootballNote: "Spielort des Olympischen Frauen-Turniers 2016.",
      climateNote: "15–26°C · Trocken, 1.120 m Höhe",
    },
    pt: {
      keyMatches: "Chave 1 x Brasil (4 jul), Suécia x EUA (8 jul) e Oitavas de final",
      description: "Segundo maior estádio da Copa de 2027, localizado no centro de Brasília a 1.120 m de altitude e clima seco em junho e julho.",
      womensFootballNote: "Recebeu jogos do torneio olímpico feminino de 2016 e amistosos da Seleção Brasileira.",
      climateNote: "15–26°C · Tempo seco, 1.120 m",
    },
    ar: {
      keyMatches: "المسار 1 ضد البرازيل (4 يوليو)، السويد ضد أمريكا (8 يوليو) ودور الـ16",
      description: "ثاني أكبر ملاعب 2027 على ارتفاع 1,120 متر في برازيليا مع طقس جاف خلال يونيو ويوليو.",
      womensFootballNote: "استضاف مباريات كرة القدم النسائية في أولمبياد 2016.",
      climateNote: "\u206615–26°م\u2069 · طقس جاف، ارتفاع 1,120 م",
    },
    ja: {
      keyMatches: "POパス1対ブラジル (7/4)・スウェーデン対アメリカ (7/8)・ラウンド16",
      description: "大会2番目の収容人数。標高1,120mのブラジリア中心部にあり、6〜7月は乾季で晴天が多い。",
      womensFootballNote: "2016年リオ五輪女子サッカーの試合を開催。",
      climateNote: "15–26°C · 乾燥、標高1,120m",
    },
  },
  "mineirao-belo-horizonte": {
    tr: {
      keyMatches: "Grup, Son 16 ve Çeyrek Final (16 Tem)",
      description: "Belo Horizonte'nin Pampulha bölgesindeki iki katlı Mineirão, Haziran ve Temmuz aylarında ılık ve kuru akşam koşulları sunuyor.",
      womensFootballNote: "2016 Olimpiyatları'nda Brezilya–Avustralya penaltılı çeyrek finali ve bir yarı finale ev sahipliği yaptı.",
      climateNote: "15–25°C · Kuru, 850 m rakım",
    },
    es: {
      keyMatches: "Grupos, Octavos y Cuartos de final (16 jul)",
      description: "Ubicado en Pampulha, Belo Horizonte, ofrece tardes suaves y secas en junio y julio.",
      womensFootballNote: "Albergó el Brasil–Australia de cuartos en los JJ. OO. 2016 y una semifinal.",
      climateNote: "15–25°C · Seco, 850 m altitud",
    },
    fr: {
      keyMatches: "Groupes, Huitièmes et Quart de finale (16 juil)",
      description: "Situé à Pampulha (Belo Horizonte), le Mineirão bénéficie de soirées douces et sèches en juin–juillet.",
      womensFootballNote: "Théâtre du quart de finale Brésil–Australie aux JO 2016.",
      climateNote: "15–25°C · Sec, 850 m",
    },
    de: {
      keyMatches: "Gruppenphase, Achtelfinale & Viertelfinale (16. Jul)",
      description: "Im Stadtteil Pampulha gelegen, bietet das Mineirão im Juni und Juli milde, trockene Abendbedingungen.",
      womensFootballNote: "Schauplatz des Olympia-Viertelfinals Brasilien–Australien 2016.",
      climateNote: "15–25°C · Trocken, 850 m",
    },
    pt: {
      keyMatches: "Grupos, Oitavas e Quartas de final (16 jul)",
      description: "Localizado na Pampulha, em Belo Horizonte, costuma ter noites secas e agradáveis em junho e julho.",
      womensFootballNote: "Sediou as quartas de final Brasil x Austrália e uma semifinal nos Jogos Olímpicos de 2016.",
      climateNote: "15–25°C · Seco, 850 m",
    },
    ar: {
      keyMatches: "المجموعات، دور الـ16 وربع النهائي (16 يوليو)",
      description: "يقع في حي بامبوليا ببيلو هوريزونتي ويوفر أجواء مسائية جافة ومعتدلة في يونيو ويوليو.",
      womensFootballNote: "استضاف ربع نهائي البرازيل وأستراليا ونصف نهائي أولمبياد 2016.",
      climateNote: "\u206615–25°م\u2069 · جاف، ارتفاع 850 م",
    },
    ja: {
      keyMatches: "グループ戦・ラウンド16・準々決勝 (7/16)",
      description: "ベロオリゾンテのパンプーリャ地区に位置し、6〜7月は乾燥して過ごしやすい夜間気候。",
      womensFootballNote: "2016年五輪のブラジル対オーストラリア準々決勝と準決勝を開催。",
      climateNote: "15–25°C · 乾燥、標高850m",
    },
  },
  "arena-castelao-fortaleza": {
    tr: {
      keyMatches: "Grup, Son 16 ve Çeyrek Final (17 Tem)",
      description: "63.903 kapasiteli Castelão, Kuzeydoğu Brezilya'nın en büyük turnuva stadı olup grup maçlarına sıcak ve nemli tropikal iklim getiriyor.",
      womensFootballNote: "Ceará eyaletine ilk kez FIFA Kadınlar Dünya Kupası maçlarını taşıyan üç kuzeydoğu stadından biri.",
      climateNote: "24–31°C · Sıcak tropikal kıyı, rüzgarlı",
    },
    es: {
      keyMatches: "Grupos, Octavos y Cuartos de final (17 jul)",
      description: "Con 63.903 asientos, es la sede más grande del noreste brasileño con clima tropical cálido y húmedo.",
      womensFootballNote: "Lleva la Copa Mundial Femenina de la FIFA al estado de Ceará.",
      climateNote: "24–31°C · Tropical cálido costero",
    },
    fr: {
      keyMatches: "Groupes, Huitièmes et Quart de finale (17 juil)",
      description: "Plus grand stade du Nord-Est (63 903 places), avec un climat tropical chaud et humide.",
      womensFootballNote: "Accueille la Coupe du Monde Féminine dans l'État du Ceará.",
      climateNote: "24–31°C · Tropical chaud et humide",
    },
    de: {
      keyMatches: "Gruppenphase, Achtelfinale & Viertelfinale (17. Jul)",
      description: "Größte Arena im Nordosten Brasiliens (63.903 Plätze) mit warm-feuchtem tropischem Küstenklima.",
      womensFootballNote: "Bringt die FIFA Frauen-WM erstmals in den Bundesstaat Ceará.",
      climateNote: "24–31°C · Warm-tropische Küste",
    },
    pt: {
      keyMatches: "Grupos, Oitavas e Quartas de final (17 jul)",
      description: "Maior arena do Nordeste na Copa 2027 (63.903 lugares), trazendo clima tropical quente e ventilado para a fase de grupos.",
      womensFootballNote: "Uma das três sedes nordestinas levando a Copa do Mundo Feminina ao Ceará.",
      climateNote: "24–31°C · Tropical litorâneo quente",
    },
    ar: {
      keyMatches: "المجموعات، دور الـ16 وربع النهائي (17 يوليو)",
      description: "أكبر ملاعب الشمال الشرقي بسعة 63,903 مقعداً مع طقس ساحلي استوائي دافئ ورطب.",
      womensFootballNote: "أحد الملاعب الثلاثة التي تنقل كأس العالم للسيدات إلى شمال شرق البرازيل.",
      climateNote: "\u206624–31°م\u2069 · استوائي ساحلي دافئ",
    },
    ja: {
      keyMatches: "グループ戦・ラウンド16・準々決勝 (7/17)",
      description: "北東部最大の63,903人収容。高温多湿な熱帯性海岸気候での厳しいタフな試合が予想されます。",
      womensFootballNote: "セアラー州でFIFA女子ワールドカップを開催する象徴的スタジアム。",
      climateNote: "24–31°C · 蒸し暑い熱帯海岸",
    },
  },
  "beira-rio-porto-alegre": {
    tr: {
      keyMatches: "ABD – Filipinler (28 Haz), Fransa – Kamerun (3 Tem) ve Son 16 Turu",
      description: "Porto Alegre'de Guaíba Gölü kıyısındaki Beira-Rio, Güney Yarımküre kışıyla turnuvanın en serin stadyumu olacak (10–19°C).",
      womensFootballNote: "Internacional Feminino'nun iç sahası; Rio Grande do Sul'da kadın futbolu finallerinin ana adresi.",
      climateNote: "10–19°C · Turnuvanın en serin şehri (kış)",
    },
    es: {
      keyMatches: "EE. UU. vs Filipinas (28 jun), Francia vs Camerún (3 jul) y Octavos de final",
      description: "Junto al lago Guaíba en Porto Alegre, Beira-Rio es la sede más fría del torneo en pleno invierno austral.",
      womensFootballNote: "Estadio del Internacional Feminino, referente del fútbol femenino del sur.",
      climateNote: "10–19°C · Sede más fría (invierno austral)",
    },
    fr: {
      keyMatches: "États-Unis – Philippines (28 juin), France – Cameroun (3 juil) et Huitièmes de finale",
      description: "Au bord du lac Guaíba à Porto Alegre, Beira-Rio est le stade le plus frais du tournoi en plein hiver austral.",
      womensFootballNote: "Stade de l'Internacional Feminino dans le Rio Grande do Sul.",
      climateNote: "10–19°C · Ville la plus fraîche (hiver)",
    },
    de: {
      keyMatches: "USA – Philippinen (28. Jun), Frankreich – Kamerun (3. Jul) & Achtelfinale",
      description: "Am Guaíba-See in Porto Alegre gelegen, ist das Beira-Rio der kühlste Spielort im Südhalbkugel-Winter.",
      womensFootballNote: "Heimat von Internacional Feminino in Rio Grande do Sul.",
      climateNote: "10–19°C · Kühlster Spielort (Winter)",
    },
    pt: {
      keyMatches: "EUA x Filipinas (28 jun), França x Camarões (3 jul) e Oitavas de final",
      description: "Às margens do Guaíba em Porto Alegre, o Beira-Rio é a sede mais fria do mapa, com inverno gaúcho na casa dos 10–19°C.",
      womensFootballNote: "Casa do Internacional Feminino e palco frequente de decisões no Rio Grande do Sul.",
      climateNote: "10–19°C · Sede mais fria (inverno)",
    },
    ar: {
      keyMatches: "أمريكا ضد الفلبين (28 يونيو)، فرنسا ضد الكاميرون (3 يوليو) ودور الـ16",
      description: "يقع على ضفاف بحيرة غوايبا في بورتو أليغري وهو الأبرد في البطولة خلال شتاء نصف الكرة الجنوبي.",
      womensFootballNote: "ملعب فريق إنترناسيونال للسيدات في جنوب البرازيل.",
      climateNote: "\u206610–19°م\u2069 · أبرد مدن البطولة (شتاء)",
    },
    ja: {
      keyMatches: "アメリカ対フィリピン (6/28)・フランス対カメルーン (7/3)・ラウンド16",
      description: "ポルトアレグレのグアイバ湖畔に立ち、南半球の冬にあたるため8都市中で最も涼しい会場です。",
      womensFootballNote: "インテルナシオナル女子の本拠地。",
      climateNote: "10–19°C · 最も涼しい冬の会場",
    },
  },
  "arena-de-pernambuco-recife": {
    tr: {
      keyMatches: "Yol 1 – Yeni Zelanda (29 Haz), Grup Maçları ve Son 16 Turu",
      description: "Recife dışındaki São Lourenço da Mata'da 2014 Dünya Kupası için inşa edilen 44.300 koltuklu stat, 8 stadyumun en kompaktı.",
      womensFootballNote: "Brezilya Kadın Milli Takımı'nın Pernambuco'daki uluslararası maçlarına ev sahipliği yaptı.",
      climateNote: "22–29°C · Tropikal nemli, mevsimsel sağanak",
    },
    es: {
      keyMatches: "Ruta 1 vs Nueva Zelanda (29 jun), Fase de grupos y Octavos de final",
      description: "Construido para el Mundial 2014 a las afueras de Recife, es el estadio más compacto de los ocho con 44.300 plazas.",
      womensFootballNote: "Ya recibió partidos internacionales de la selección femenina de Brasil.",
      climateNote: "22–29°C · Tropical húmedo con lluvias",
    },
    fr: {
      keyMatches: "Voie 1 – Nouvelle-Zélande (29 juin), Phase de groupes et Huitièmes",
      description: "Construit pour 2014 près de Recife, ce stade de 44 300 places est le plus compact des huit.",
      womensFootballNote: "A déjà accueilli des matchs internationaux de la Seleção féminine.",
      climateNote: "22–29°C · Tropical humide",
    },
    de: {
      keyMatches: "Pfad 1 – Neuseeland (29. Jun), Gruppenphase & Achtelfinale",
      description: "Für die WM 2014 nahe Recife erbaut, ist die Arena mit 44.300 Plätzen das kompakteste der acht Stadien.",
      womensFootballNote: "Früherer Spielort von Länderspielen der brasilianischen Frauen-Nationalelf.",
      climateNote: "22–29°C · Tropisch feucht",
    },
    pt: {
      keyMatches: "Chave 1 x Nova Zelândia (29 jun), Fase de grupos e Oitavas de final",
      description: "Construída para 2014 em São Lourenço da Mata (Grande Recife), é a arena mais compacta entre as oito (44.300 lugares).",
      womensFootballNote: "Já recebeu jogos oficiais da Seleção Brasileira Feminina em Pernambuco.",
      climateNote: "22–29°C · Tropical úmido com chuvas",
    },
    ar: {
      keyMatches: "المسار 1 ضد نيوزيلندا (29 يونيو)، المجموعات ودور الـ16",
      description: "شُيّد لمونديال 2014 قرب ريسيفي بسعة 44,300 مقعد وهو الأكثر إحكاماً بين الملاعب الثمانية.",
      womensFootballNote: "استضاف سابقاً مباريات دولية لمنتخب البرازيل للسيدات.",
      climateNote: "\u206622–29°م\u2069 · استوائي رطب",
    },
    ja: {
      keyMatches: "POパス1対NZ (6/29)・グループ戦・ラウンド16",
      description: "2014年W杯向けにレシフェ郊外に建設された44,300人収容の最もコンパクトな会場。",
      womensFootballNote: "ブラジル女子代表の国際親善試合を開催した実績があります。",
      climateNote: "22–29°C · 高温多湿・雨季",
    },
  },
  "arena-fonte-nova-salvador": {
    tr: {
      keyMatches: "K. Kore – Yol 1 (25 Haz) & Y. Zelanda – K. Kore (4 Tem), Grup ve Son 16",
      description: "Salvador merkezindeki Dique do Tororó gölü kıyısında bulunan Fonte Nova, göle bakan açık at nalı mimarisiyle dikkat çekiyor.",
      womensFootballNote: "7 kez Dünya Kupası'nda oynayan efsane Formiga'nın memleketi Bahia'da 2016 Olimpiyat maçlarını ağırladı.",
      climateNote: "22–28°C · Ilık kıyı rüzgarı, nemli",
    },
    es: {
      keyMatches: "Corea del Norte vs Ruta 1 (25 jun) y NZ vs Corea del Norte (4 jul), Grupos y Octavos",
      description: "Junto a la laguna Dique do Tororó en el centro de Salvador, destaca por su diseño abierto en herradura.",
      womensFootballNote: "Sede olímpica femenina en 2016, tierra natal de la legendaria Formiga.",
      climateNote: "22–28°C · Brisa costera cálida",
    },
    fr: {
      keyMatches: "Corée du Nord – Voie 1 (25 juin) & NZ – Corée du Nord (4 juil), Groupes et 8es",
      description: "Au bord du Dique do Tororó au cœur de Salvador, Fonte Nova possède une architecture ouverte en fer à cheval.",
      womensFootballNote: "A accueilli le tournoi olympique 2016 dans l'État natal de Formiga.",
      climateNote: "22–28°C · Brise côtière douce",
    },
    de: {
      keyMatches: "Nordkorea – Pfad 1 (25. Jun) & NZ – Nordkorea (4. Jul), Gruppe & Achtelfinale",
      description: "Direkt an der Lagune Dique do Tororó in Salvador gelegen, mit offener Hufeisen-Architektur.",
      womensFootballNote: "Olympia-Spielort 2016 in Bahia, Heimat der siebenfachen WM-Teilnehmerin Formiga.",
      climateNote: "22–28°C · Warme Küstenbrise",
    },
    pt: {
      keyMatches: "Coreia do Norte x Chave 1 (25 jun) e NZ x Coreia do Norte (4 jul), Grupos e Oitavas",
      description: "Ao lado do Dique do Tororó, no centro de Salvador, a Fonte Nova tem desenho aberto em ferradura voltado para a lagoa.",
      womensFootballNote: "Recebeu jogos olímpicos femininos em 2016 na terra da lendária Formiga (7 Copas).",
      climateNote: "22–28°C · Brisa litorânea quente",
    },
    ar: {
      keyMatches: "كوريا ش ضد مسار 1 (25 يونيو) ونيوزيلندا ضد كوريا ش (4 يوليو)، المجموعات ودور الـ16",
      description: "يقع بجوار بحيرة ديكي دو تورورو وسط سلفادور بتصميم مفتوح على شكل حدوة حصان.",
      womensFootballNote: "استضاف مباريات أولمبياد 2016 في ولاية أسطورة البرازيل فورميغا.",
      climateNote: "\u206622–28°م\u2069 · نسيم ساحلي دافئ",
    },
    ja: {
      keyMatches: "北朝鮮対パス1 (6/25)・NZ対北朝鮮 (7/4)・グループ戦・R16",
      description: "サルヴァドール中心部の湖畔に建ち、湖に開いた馬蹄形のデザインが特徴。",
      womensFootballNote: "W杯7回出場のレジェンド・フォルミガの故郷で、2016年五輪の試合を開催。",
      climateNote: "22–28°C · 暖かい海風・多湿",
    },
  },
};

export function getLocalizedStadiumCopy(
  slug: string,
  lang: Lang,
  fallback: { keyMatches: string; description: string; womensFootballNote: string; climateNote: string },
): LocalizedStadiumCopy {
  if (lang === "en") return fallback;
  return STADIUM_LOCALIZED[slug]?.[lang] ?? fallback;
}

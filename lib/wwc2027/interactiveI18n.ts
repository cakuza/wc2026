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

  // UEFA Playoff Drawers + Pot-Shift Calculator
  uefaOpen: string;
  uefaClose: string;
  uefaEqLabel: string;
  uefaEqSentence: (winner: string, runnerUp: string, agg: string, secondLeg: string, isDirect: boolean) => string;
  uefaRuleNote: string;
  uefaTestSimCta: string;
  calcEyebrow: string;
  calcTitle: string;
  calcSub: string;
  calcPresetChalk: string;
  calcPresetUpset: string;
  calcPresetChaos: string;
  calcDirect7Label: string;
  calcGlobal8thLabel: string;
  calcPot1Heading: string;
  calcPromotedBadge: string;
  calcUpsetBadge: string;
  calcFavoriteBadge: string;
  calcLaunchSimCta: string;
  calcUefaRankFootnote: string;
}

const INTERACTIVE_COPY: Record<Lang, WwcInteractiveCopy> = {
  en: {
    simDrawCta: "Simulate Dec 11 Draw →",
    uefaWireTitle: "Dec 5 UEFA Play-Off Results",
    uefaAllTies: "All 8 results →",
    activeLeadTag: "RIO FINAL DRAW · DEC 11",
    activeDeskCaption: "Estádio do Maracanã · Opening Match & Final",

    simEyebrow: "Interactive Draw Simulator · Official FIFA Rules & Ranking Odds",
    simHeading: "Simulate the December 11 Final Draw",
    simLead:
      "Click 'Simulate Full Draw' to preview the Dec 11 draw under FIFA rules: Brazil start in Group A, and no group can have 2 teams from the same continent (Europe max 2). Uses all 29 confirmed teams plus the 3 global play-off spots in Pot 4.",
    simBtnFull: "Simulate Full Draw",
    simBtnRedraw: "Redraw All 8 Groups",
    simBtnStep: "Step by Pot (1–4)",
    simBtnNextPot: (p) => `Draw Pot ${p}`,
    simBtnCopyText: "Copy Text",
    simBtnCopyLink: "Copy Share Link",
    simBtnLinkCopied: "Link Copied ✓",
    simBtnCopied: "Copied ✓",
    simBtnDownloadCard: "Download PNG Card",
    simBtnReset: "Reset",
    simTrackTeam: "Track team:",
    simVerifiedBanner: (c, seed) => `Draw #${c} · Seed ${seed} · FIFA rules verified (0 clashes)`,
    simToughestBanner: (g, p) => `Toughest Group (Top-3 Power): Group ${g} (${p} Elo)`,
    simToughestBadge: "Toughest",
    simGroupLabel: (g) => `Group ${g}`,
    simPotSlot: (p) => `Pot ${p}`,
    simAdvOddsLabel: "Adv%",
    simFootnote:
      "All 29 confirmed teams are locked after Dec 5; only the 3 Pot 4 play-off spots remain open. Each % is a team's chance to finish in the top 2 of its group (sum = 200%). Official pots lock Dec 7.",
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
        : `${w} won ${agg} on aggregate (Dec 5 2nd leg: ${sl}) and entered the Feb–Mar 2027 inter-confederation play-offs as UEFA's 8th-ranked winner.`,
    uefaRuleNote:
      "Top 7 UEFA play-off winners qualified directly for Brazil 2027; 8th-ranked winner Austria advanced to the Feb–Mar 2027 global play-offs.",
    uefaTestSimCta: "Test in Dec 11 Draw Simulator →",
    calcEyebrow: "Optional Interactive Tool · Dec 5 Scenarios",
    calcTitle: "UEFA Play-Off & Pot 1 Simulator",
    calcSub:
      "How to use: Tap any lower-ranked team below to test a surprise win on Dec 5. See which 7 winners qualify straight for Brazil, which 1 goes to the global play-offs, and who moves into Pot 1 (top 8 teams).",
    calcPresetChalk: "1st-Match Leaders Win",
    calcPresetUpset: "Scotland Beats Sweden (Canada → Pot 1)",
    calcPresetChaos: "England & Sweden Both Lose",
    calcDirect7Label: "7 Direct UEFA Qualifiers",
    calcGlobal8thLabel: "8th Winner → Global Play-Offs",
    calcPot1Heading: "Projected Pot 1 Under Your Picks",
    calcPromotedBadge: "↑ Moves to Pot 1",
    calcUpsetBadge: "Surprise win",
    calcFavoriteBadge: "Leading",
    calcLaunchSimCta: "Run Draw Simulator →",
    calcUefaRankFootnote: "How ranking works: UEFA ranks the 8 winners by their full qualifying table to pick the top 7 direct spots. Until Dec 5 matches finish, this tool uses FIFA World Rankings as a close guide.",
  },
  tr: {
    simDrawCta: "11 Aralık Kura Simülatörü →",
    uefaWireTitle: "5 Aralık UEFA Play-Off Sonuçları",
    uefaAllTies: "Tüm 8 sonuç →",
    activeLeadTag: "RİO FİNAL KURASI · 11 ARALIK",
    activeDeskCaption: "Estádio do Maracanã · Açılış Maçı ve Final",

    simEyebrow: "Etkileşimli Kura Motoru · FIFA Kuralları + Elo Olasılıkları",
    simHeading: "11 Aralık Grup Kurasını Simüle Et",
    simLead:
      "5 Aralık play-off'ları sonrası kesinleşen 29 takım ve 4. Torba'daki 3 kıtalararası play-off kontenjanıyla FIFA kurallarını (Brezilya A1 sabit, aynı kıtadan en fazla 1, UEFA en fazla 2) uygular. Tur olasılıkları, Eleme Ağacı, ?seed= linki ve PNG kart içerir.",
    simBtnFull: "Tam Kura Çek",
    simBtnRedraw: "Yeniden Çek",
    simBtnStep: "Torba Torba Çek",
    simBtnNextPot: (p) => `${p}. Torbayı Çek`,
    simBtnCopyText: "Metni Kopyala",
    simBtnCopyLink: "Linki Kopyala",
    simBtnLinkCopied: "Link Kopyalandı ✓",
    simBtnCopied: "Kopyalandı ✓",
    simBtnDownloadCard: "PNG Kart İndir",
    simBtnReset: "Sıfırla",
    simTrackTeam: "Takım Takibi:",
    simVerifiedBanner: (c, seed) => `Simülasyon #${c} · Kod ${seed} · FIFA kuralları doğrulandı (0 çakışma)`,
    simToughestBanner: (g, p) => `En Zorlu Grup (İlk 3 Güç): ${g} Grubu (${p} Elo)`,
    simToughestBadge: "Ölüm Grubu",
    simGroupLabel: (g) => `${g} Grubu`,
    simPotSlot: (p) => `${p}. Torba`,
    simAdvOddsLabel: "Tur%",
    simFootnote:
      "29 takım kesinleşti; yalnızca 4. Torba'daki 3 play-off kontenjanı kaldı. Tur % oranı 2026 sonu FIFA sıralaması bazlı Elo gücünden hesaplanır (grupta ilk 2 toplam %200). Resmi torbalar 7 Aralık'ta kesinleşir.",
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
        : `${w}, toplamda ${agg} kazanarak (5 Aralık rövanşı: ${sl}) 8. sıradaki UEFA galibi olarak Şubat–Mart 2027 kıtalararası play-off'a yükseldi.`,
    uefaRuleNote:
      "En yüksek sıradaki 7 UEFA galibi doğrudan Brezilya 2027'ye gitti; 8. sıradaki Avusturya Şubat–Mart 2027 kıtalararası play-off'a kaldı.",
    uefaTestSimCta: "11 Aralık Kura Simülatöründe Test Et →",
    calcEyebrow: "Etkileşimli 5 Aralık Senaryo Laboratuvarı",
    calcTitle: "UEFA Play-Off Torba Kayması Hesaplayıcısı",
    calcSub:
      "Cumartesi günkü 8 UEFA rövanşından dilediğinizi değiştirerek hangi 7 ülkenin doğrudan gideceğini, kimin kıtalararası play-off'a düşeceğini ve sürprizlerin 1. Torbayı nasıl değiştireceğini anında görün.",
    calcPresetChalk: "Favoriler Geçerse (İlk Maç Liderleri)",
    calcPresetUpset: "İsveç Sürprizi (Kanada → 1. Torba)",
    calcPresetChaos: "Çifte Sürpriz (İngiltere ve İsveç Elenirse)",
    calcDirect7Label: "Doğrudan Giden 7 UEFA Takımı",
    calcGlobal8thLabel: "8. Galip → Kıtalararası Play-Off",
    calcPot1Heading: "Senaryonuza Göre 1. Torba",
    calcPromotedBadge: "↑ 1. Torbaya Yükseldi",
    calcUpsetBadge: "Sürpriz",
    calcFavoriteBadge: "İlk maç lideri",
    calcLaunchSimCta: "Kura Simülatörünü Aç →",
    calcUefaRankFootnote: "Not: UEFA, doğrudan giden 7 ve play-off'a kalan 8. galibi genel Avrupa Elemeleri sıralamasına göre belirler (burada FIFA sıralaması ile modellenmiştir).",
  },
  es: {
    simDrawCta: "Simular Sorteo 11 Dic →",
    uefaWireTitle: "Resultados Playoffs UEFA (5 Dic)",
    uefaAllTies: "Los 8 resultados →",
    activeLeadTag: "SORTEO FINAL RÍO · 11 DIC",
    activeDeskCaption: "Estádio do Maracanã · Inauguración y Final",

    simEyebrow: "Simulador Interactivo · Reglas FIFA + Probabilidades Elo",
    simHeading: "Simula el Sorteo Final del 11 de Diciembre",
    simLead:
      "Aplica las reglas oficiales de la FIFA (Brasil fijo en A1, máx. 1 por confederación no UEFA, máx. 2 UEFA) con las 29 selecciones ya clasificadas y las 3 plazas de repechaje. Incluye probabilidades de pase, cuadro eliminatorio, enlace ?seed= y tarjeta PNG.",
    simBtnFull: "Simular Sorteo Completo",
    simBtnRedraw: "Sortear de Nuevo",
    simBtnStep: "Bombo a Bombo (1–4)",
    simBtnNextPot: (p) => `Sortear Bombo ${p}`,
    simBtnCopyText: "Copiar Texto",
    simBtnCopyLink: "Copiar Enlace",
    simBtnLinkCopied: "Enlace Copiado ✓",
    simBtnCopied: "Copiado ✓",
    simBtnDownloadCard: "Descargar Tarjeta PNG",
    simBtnReset: "Reiniciar",
    simTrackTeam: "Seguir selección:",
    simVerifiedBanner: (c, seed) => `Sorteo #${c} · Código ${seed} · Reglas FIFA verificadas (0 conflictos)`,
    simToughestBanner: (g, p) => `Grupo Más Difícil (Top-3): Grupo ${g} (${p} Elo)`,
    simToughestBadge: "Grupo de la Muerte",
    simGroupLabel: (g) => `Grupo ${g}`,
    simPotSlot: (p) => `Bombo ${p}`,
    simAdvOddsLabel: "Pase%",
    simFootnote:
      "Las 29 selecciones ya están confirmadas tras el 5 dic; solo faltan 3 plazas del repechaje en el Bombo 4. El % de clasificación usa fuerza Elo del ranking femenino FIFA (top 2 suman 200%). Bombos oficiales el 7 dic.",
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
        : `${w} ganó ${agg} en el global (vuelta 5 dic: ${sl}) y pasa al repechaje intercontinental de feb–mar 2027 como 8ª ganadora UEFA.`,
    uefaRuleNote:
      "Las 7 ganadoras mejor ubicadas clasificaron directo a Brasil 2027; Austria (8ª) avanzó al repechaje intercontinental de feb–mar 2027.",
    uefaTestSimCta: "Probar en el Simulador del 11 Dic →",
    calcEyebrow: "Laboratorio Interactivo 5 Dic",
    calcTitle: "Calculadora de Cambios de Bombos UEFA",
    calcSub:
      "Cambia el resultado de cualquiera de los 8 partidos UEFA del sábado para ver qué 7 selecciones van directo, cuál cae al repechaje global y cómo cambian los cabezas de serie del Bombo 1.",
    calcPresetChalk: "Ganan Favoritas (Líderes de Ida)",
    calcPresetUpset: "Sorpresa Suecia (Canadá → Bombo 1)",
    calcPresetChaos: "Doble Sorpresa (Inglaterra y Suecia Fuera)",
    calcDirect7Label: "7 Clasificadas Directas UEFA",
    calcGlobal8thLabel: "8ª Ganadora → Repechaje Global",
    calcPot1Heading: "Bombo 1 Proyectado en tu Escenario",
    calcPromotedBadge: "↑ Sube al Bombo 1",
    calcUpsetBadge: "Sorpresa",
    calcFavoriteBadge: "Líder de ida",
    calcLaunchSimCta: "Abrir Simulador de Sorteo →",
    calcUefaRankFootnote: "Nota: La UEFA define los 7 cupos directos y el 8º según la clasificación general europea (aproximada aquí por el ranking FIFA).",
  },
  fr: {
    simDrawCta: "Simuler le Tirage 11 Déc →",
    uefaWireTitle: "Résultats Barrages UEFA (5 Déc)",
    uefaAllTies: "Les 8 résultats →",
    activeLeadTag: "TIRAGE FINAL RIO · 11 DÉC",
    activeDeskCaption: "Estádio do Maracanã · Ouverture et Finale",

    simEyebrow: "Simulateur Interactif · Règles FIFA + Probabilités Elo",
    simHeading: "Simulez le Tirage au Sort du 11 Décembre",
    simLead:
      "Applique strictement les règles FIFA (Brésil en A1, max 1 par confédération hors UEFA, max 2 UEFA) avec les 29 nations qualifiées et 3 barrages mondiaux. Probabilités de qualification, tableau final, lien ?seed= et carte PNG inclus.",
    simBtnFull: "Simuler le Tirage Complet",
    simBtnRedraw: "Relancer le Tirage",
    simBtnStep: "Chapeau par Chapeau",
    simBtnNextPot: (p) => `Tirer le Chapeau ${p}`,
    simBtnCopyText: "Copier le Texte",
    simBtnCopyLink: "Copier le Lien",
    simBtnLinkCopied: "Lien Copié ✓",
    simBtnCopied: "Copié ✓",
    simBtnDownloadCard: "Télécharger Carte PNG",
    simBtnReset: "Réinitialiser",
    simTrackTeam: "Suivre une équipe :",
    simVerifiedBanner: (c, seed) => `Tirage #${c} · Code ${seed} · Règles FIFA vérifiées (0 conflit)`,
    simToughestBanner: (g, p) => `Groupe le Plus Relevé (Top 3) : Groupe ${g} (${p} Elo)`,
    simToughestBadge: "Groupe de la Mort",
    simGroupLabel: (g) => `Groupe ${g}`,
    simPotSlot: (p) => `Chapeau ${p}`,
    simAdvOddsLabel: "Qualif%",
    simFootnote:
      "Les 29 nations qualifiées sont connues après le 5 déc. ; seules 3 places restent en jeu dans le Chapeau 4. Les % dérivent du classement FIFA (somme top 2 = 200%). Chapeaux officiels le 7 déc.",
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
        : `${w} s'impose ${agg} au cumul (retour 5 déc. : ${sl}) et accède aux barrages intercontinentaux de fév–mars 2027 en tant que 8e vainqueur UEFA.`,
    uefaRuleNote:
      "Les 7 vainqueurs les mieux classés sont qualifiés directement pour Brésil 2027 ; l'Autriche (8e) rejoint les barrages intercontinentaux.",
    uefaTestSimCta: "Tester dans le Simulateur du 11 Déc →",
    calcEyebrow: "Simulateur de Scénarios 5 Déc",
    calcTitle: "Calculateur d'Impact sur les Chapeaux UEFA",
    calcSub:
      "Inversez n'importe lequel des 8 barrages retour de samedi pour voir quelles 7 équipes passent directement, qui tombe en barrages mondiaux et l'effet sur le Chapeau 1.",
    calcPresetChalk: "Logique Respectée (Leaders Aller)",
    calcPresetUpset: "Surprise Suède (Canada → Chapeau 1)",
    calcPresetChaos: "Double Surprise (Angleterre & Suède Dehors)",
    calcDirect7Label: "7 Qualifiées Directes UEFA",
    calcGlobal8thLabel: "8e Vainqueur → Barrages Mondiaux",
    calcPot1Heading: "Chapeau 1 Projeté Selon Votre Scénario",
    calcPromotedBadge: "↑ Promue Chapeau 1",
    calcUpsetBadge: "Surprise",
    calcFavoriteBadge: "Leader aller",
    calcLaunchSimCta: "Lancer le Simulateur →",
    calcUefaRankFootnote: "Note : L'UEFA attribue les 7 billets directs selon le classement général des qualifications européennes (approché ici par le classement FIFA).",
  },
  de: {
    simDrawCta: "Auslosung 11. Dez simulieren →",
    uefaWireTitle: "UEFA-Playoff-Ergebnisse (5. Dez)",
    uefaAllTies: "Alle 8 Ergebnisse →",
    activeLeadTag: "AUSLOSUNG RIO · 11. DEZ",
    activeDeskCaption: "Estádio do Maracanã · Eröffnung & Finale",

    simEyebrow: "Interaktiver Auslosungs-Simulator · FIFA-Regeln + Elo-Quoten",
    simHeading: "Auslosung am 11. Dezember simulieren",
    simLead:
      "Wendet strikt alle FIFA-Regeln an (Brasilien fix A1, max. 1 pro Nicht-UEFA-Verband, max. 2 UEFA) mit allen 29 qualifizierten Teams und 3 Playoff-Plätzen in Topf 4. Inkl. Weiterkommens-Chancen, K.-o.-Baum, ?seed=-Link & PNG-Karte.",
    simBtnFull: "Komplette Auslosung",
    simBtnRedraw: "Neu auslosen",
    simBtnStep: "Topf für Topf (1–4)",
    simBtnNextPot: (p) => `Topf ${p} ziehen`,
    simBtnCopyText: "Text kopieren",
    simBtnCopyLink: "Link kopieren",
    simBtnLinkCopied: "Link kopiert ✓",
    simBtnCopied: "Kopiert ✓",
    simBtnDownloadCard: "PNG-Karte laden",
    simBtnReset: "Zurücksetzen",
    simTrackTeam: "Team hervorheben:",
    simVerifiedBanner: (c, seed) => `Auslosung #${c} · Code ${seed} · FIFA-Regeln geprüft (0 Konflikte)`,
    simToughestBanner: (g, p) => `Stärkste Gruppe (Top-3): Gruppe ${g} (${p} Elo)`,
    simToughestBadge: "Todesgruppe",
    simGroupLabel: (g) => `Gruppe ${g}`,
    simPotSlot: (p) => `Topf ${p}`,
    simAdvOddsLabel: "Weiter%",
    simFootnote:
      "Alle 29 qualifizierten Teams stehen seit 5. Dez. fest; nur 3 Playoff-Plätze in Topf 4 sind offen. Weiterkommens-% basiert auf Elo-Stärke (Top 2 = 200%). Offizielle Töpfe am 7. Dez.",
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
        : `${w} gewann insgesamt ${agg} (Rückspiel 5. Dez.: ${sl}) und zieht als 8. UEFA-Sieger in die globalen Playoffs (Feb–März 2027) ein.`,
    uefaRuleNote:
      "Die 7 bestplatzierten UEFA-Sieger qualifizierten sich direkt für Brasilien 2027; Österreich (8.) spielt in den globalen Playoffs.",
    uefaTestSimCta: "Im Auslosungs-Simulator testen →",
    calcEyebrow: "Interaktives 5.-Dez-Szenariolabor",
    calcTitle: "UEFA-Playoff Lostopf-Rechner",
    calcSub:
      "Klicke beliebige Rückspiele vom Samstag um, um sofort zu sehen, welche 7 Teams direkt fahren, wer in die globalen Playoffs rutscht und wie Überraschungen Topf 1 verschieben.",
    calcPresetChalk: "Favoriten siegen (Hinspiel-Führende)",
    calcPresetUpset: "Schweden-Überraschung (Kanada → Topf 1)",
    calcPresetChaos: "Doppel-Überraschung (England & Schweden raus)",
    calcDirect7Label: "7 Direkte UEFA-Qualifikanten",
    calcGlobal8thLabel: "8. Sieger → Globale Playoffs",
    calcPot1Heading: "Projizierter Topf 1 in deinem Szenario",
    calcPromotedBadge: "↑ Aufstieg in Topf 1",
    calcUpsetBadge: "Überraschung",
    calcFavoriteBadge: "Hinspiel-Führender",
    calcLaunchSimCta: "Auslosung simulieren →",
    calcUefaRankFootnote: "Hinweis: Die UEFA ermittelt die 7 direkten Plätze über die Gesamtrangliste der Europa-Qualifikation (hier per FIFA-Rangliste angenähert).",
  },
  pt: {
    simDrawCta: "Simular Sorteio 11 Dez →",
    uefaWireTitle: "Resultados Playoffs UEFA (5 Dez)",
    uefaAllTies: "Todos os 8 resultados →",
    activeLeadTag: "SORTEIO FINAL RIO · 11 DEZ",
    activeDeskCaption: "Estádio do Maracanã · Abertura e Final",

    simEyebrow: "Simulador Interativo · Regras FIFA + Probabilidades Elo",
    simHeading: "Simule o Sorteio Final de 11 de Dezembro",
    simLead:
      "Aplica rigorosamente as regras da FIFA (Brasil fixo em A1, máx. 1 por confederação fora UEFA, máx. 2 da UEFA) com as 29 seleções já classificadas e 3 vagas da repescagem no Pote 4. Inclui chances de classificação, mata-mata, link ?seed= e cartão PNG.",
    simBtnFull: "Simular Sorteio Completo",
    simBtnRedraw: "Sortear Novamente",
    simBtnStep: "Pote a Pote (1–4)",
    simBtnNextPot: (p) => `Sortear Pote ${p}`,
    simBtnCopyText: "Copiar Texto",
    simBtnCopyLink: "Copiar Link",
    simBtnLinkCopied: "Link Copiado ✓",
    simBtnCopied: "Copiado ✓",
    simBtnDownloadCard: "Baixar Cartão PNG",
    simBtnReset: "Resetar",
    simTrackTeam: "Destacar seleção:",
    simVerifiedBanner: (c, seed) => `Simulação #${c} · Código ${seed} · Regras FIFA verificadas (0 conflitos)`,
    simToughestBanner: (g, p) => `Grupo Mais Difícil (Top-3): Grupo ${g} (${p} Elo)`,
    simToughestBadge: "Grupo da Morte",
    simGroupLabel: (g) => `Grupo ${g}`,
    simPotSlot: (p) => `Pote ${p}`,
    simAdvOddsLabel: "Class%",
    simFootnote:
      "As 29 seleções já estão confirmadas após 5 dez; restam apenas 3 vagas da repescagem no Pote 4. As chances de avançar às oitavas usam o ranking FIFA (soma = 200%). Potes oficiais fecham em 7 dez.",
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
        : `${w} venceu por ${agg} no agregado (volta 5 dez: ${sl}) e avançou à repescagem mundial (fev–mar 2027) como 8ª vencedora UEFA.`,
    uefaRuleNote:
      "As 7 vencedoras mais bem ranqueadas garantiram vaga direta no Brasil 2027; a Áustria (8ª) disputa a repescagem mundial.",
    uefaTestSimCta: "Testar no Simulador de 11 Dez →",
    calcEyebrow: "Laboratório de Cenários 5 Dez",
    calcTitle: "Calculadora de Mudança de Potes da UEFA",
    calcSub:
      "Altere o vencedor de qualquer um dos 8 jogos de volta da UEFA no sábado para ver quais 7 vão direto, quem cai na repescagem mundial e como zebras mudam o Pote 1.",
    calcPresetChalk: "Favoritas Confirmam (Líderes da Ida)",
    calcPresetUpset: "Zebra na Suécia (Canadá → Pote 1)",
    calcPresetChaos: "Zebra Dupla (Inglaterra e Suécia Fora)",
    calcDirect7Label: "7 Classificadas Diretas UEFA",
    calcGlobal8thLabel: "8ª Vencedora → Repescagem Mundial",
    calcPot1Heading: "Pote 1 Projetado no Seu Cenário",
    calcPromotedBadge: "↑ Subiu ao Pote 1",
    calcUpsetBadge: "Zebra",
    calcFavoriteBadge: "Líder da ida",
    calcLaunchSimCta: "Abrir Simulador de Sorteio →",
    calcUefaRankFootnote: "Nota: A UEFA define as 7 vagas diretas pelo ranking geral das Eliminatórias Europeias (aproximado aqui pelo ranking da FIFA).",
  },
  ar: {
    simDrawCta: "محاكاة قرعة 11 ديسمبر ←",
    uefaWireTitle: "نتائج ملحق أوروبا (5 ديسمبر)",
    uefaAllTies: "جميع النتائج الـ8 ←",
    activeLeadTag: "قرعة ريو النهائية · 11 ديسمبر",
    activeDeskCaption: "ملعب ماراكانا · مباراة الافتتاح والنهائي",

    simEyebrow: "محاكي القرعة التفاعلي · قواعد الفيفا + احتمالات Elo",
    simHeading: "محاكاة قرعة دور المجموعات 11 ديسمبر",
    simLead:
      "يطبق قواعد الفيفا الرسمية بدقة (تثبيت البرازيل A1، منتخب واحد لكل قارة، وحد أقصى 2 لأوروبا) بجميع المنتخبات الـ29 المتأهلة و3 مقاعد للملحق العالمي في الوعاء الرابع. يشمل نسب التأهل ومحاكاة الإقصائيات ورابط ?seed= وبطاقة PNG.",
    simBtnFull: "محاكاة القرعة الكاملة",
    simBtnRedraw: "إعادة السحب",
    simBtnStep: "وعاء تلو وعاء (1–4)",
    simBtnNextPot: (p) => `سحب الوعاء ${p}`,
    simBtnCopyText: "نسخ النص",
    simBtnCopyLink: "نسخ رابط المشاركة",
    simBtnLinkCopied: "تم نسخ الرابط ✓",
    simBtnCopied: "تم النسخ ✓",
    simBtnDownloadCard: "تحميل بطاقة PNG",
    simBtnReset: "إعادة ضبط",
    simTrackTeam: "تتبّع منتخب:",
    simVerifiedBanner: (c, seed) => `محاكاة #${c} · رمز ${seed} · تم التحقق من قواعد الفيفا (0 تعارض)`,
    simToughestBanner: (g, p) => `أصعب مجموعة (قوة أول 3): المجموعة ${g} (${p} Elo)`,
    simToughestBadge: "مجموعة الموت",
    simGroupLabel: (g) => `المجموعة ${g}`,
    simPotSlot: (p) => `الوعاء ${p}`,
    simAdvOddsLabel: "تأهل%",
    simFootnote:
      "تم تأكيد 29 منتخباً بعد 5 ديسمبر، وتبقت 3 مقاعد فقط للملحق في الوعاء الرابع. نسب التأهل مشتقة من تصنيف الفيفا (مجموع أول منتخبين 200%). تُعتمد الأوعية رسمياً في 7 ديسمبر.",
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
        : `تأهل منتخب ${w} بمجموع ${agg} (إياب 5 ديسمبر: ${sl}) ليخوض الملحق العالمي في فبراير–مارس 2027 بصفته ثامن الفائزين أوروبياً.`,
    uefaRuleNote:
      "تأهل أفضل 7 فائزين أوروبيين مباشرة إلى البرازيل 2027، بينما انتقلت النمسا (الثامنة) إلى الملحق العالمي.",
    uefaTestSimCta: "جرّب في محاكي قرعة 11 ديسمبر ←",
    calcEyebrow: "مختبر سيناريوهات 5 ديسمبر",
    calcTitle: "حاسبة تغيّر الأوعية لملحق أوروبا",
    calcSub:
      "بدّل نتيجة أي من مواجهات إياب أوروبا الـ8 لمعرفة المتأهلين الـ7 مباشرة، ومن ينتقل للملحق العالمي، وكيف تغيّر المفاجآت الوعاء الأول.",
    calcPresetChalk: "فوز المرشحين (متصدرو الذهاب)",
    calcPresetUpset: "مفاجأة السويد (كندا ← الوعاء 1)",
    calcPresetChaos: "مفاجأة مزدوجة (خروج إنجلترا والسويد)",
    calcDirect7Label: "7 متأهلين مباشرة من أوروبا",
    calcGlobal8thLabel: "الفائز الثامن ← الملحق العالمي",
    calcPot1Heading: "الوعاء الأول المتوقع وفق سيناريوك",
    calcPromotedBadge: "↑ صعد للوعاء 1",
    calcUpsetBadge: "مفاجأة",
    calcFavoriteBadge: "متصدر الذهاب",
    calcLaunchSimCta: "افتح محاكي القرعة ←",
    calcUefaRankFootnote: "ملاحظة: يعتمد الاتحاد الأوروبي الترتيب العام للتصفيات الأوروبية لتحديد المتأهلين الـ7 مباشرة (مُقرّب هنا بتصنيف الفيفا).",
  },
  ja: {
    simDrawCta: "12/11 抽選シミュレーター →",
    uefaWireTitle: "12/5 UEFAプレーオフ結果",
    uefaAllTies: "全8試合の結果 →",
    activeLeadTag: "リオ組み合わせ抽選会 · 12月11日",
    activeDeskCaption: "マラカナン · 開幕戦＆決勝会場",

    simEyebrow: "インタラクティブ抽選エンジン · FIFA規則＋Elo突破確率",
    simHeading: "12月11日 組み合わせ抽選会をシミュレート",
    simLead:
      "FIFAの公式規約（開催国ブラジルA1固定、UEFA以外は同大陸1カ国まで、UEFA最大2カ国）を厳密に適用。確定29カ国＋ポット4の大陸間PO3枠で抽選し、突破確率・決勝トーナメント・?seed=共有URL・PNG画像出力に対応。",
    simBtnFull: "全8組を一括抽選",
    simBtnRedraw: "もう一度抽選する",
    simBtnStep: "ポット順に引く (1–4)",
    simBtnNextPot: (p) => `ポット ${p} を引く`,
    simBtnCopyText: "テキストコピー",
    simBtnCopyLink: "共有リンクをコピー",
    simBtnLinkCopied: "リンクをコピーしました ✓",
    simBtnCopied: "コピー済み ✓",
    simBtnDownloadCard: "PNG画像を保存",
    simBtnReset: "リセット",
    simTrackTeam: "注目チーム:",
    simVerifiedBanner: (c, seed) => `抽選 #${c} · Seed ${seed} · FIFA規則クリア (違反0件)`,
    simToughestBanner: (g, p) => `最激戦グループ (上位3強評価): グループ ${g} (${p} Elo)`,
    simToughestBadge: "死の組",
    simGroupLabel: (g) => `グループ ${g}`,
    simPotSlot: (p) => `ポット ${p}`,
    simAdvOddsLabel: "突破%",
    simFootnote:
      "12月5日終了時点で29カ国が確定済み、残りはポット4の大陸間PO3枠のみ。突破%はFIFAランキング準拠のElo強度から算出（各組上位2カ国合計200%）。公式ポットは12月7日確定。",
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
        : `${w}が2戦合計${agg}で勝利（12/5第2戦：${sl}）し、UEFA8番目の勝者として2027年2〜3月の大陸間プレーオフへ進出。`,
    uefaRuleNote:
      "上位7勝者がブラジル2027本大会へ直接出場確定。8番目の勝者オーストリアは2027年2〜3月の大陸間プレーオフへ進みました。",
    uefaTestSimCta: "12/11 抽選シミュレーターで試す →",
    calcEyebrow: "12/5 シナリオ分析ラボ",
    calcTitle: "UEFAプレーオフ ポット変動シミュレーター",
    calcSub:
      "土曜日のUEFA第2戦8試合の勝敗を切り替えて、直接出場7カ国・大陸間PO行き1カ国・そして番狂わせ時のポット1繰り上がりを即座に確認できます。",
    calcPresetChalk: "順当決着（第1戦リード国が突破）",
    calcPresetUpset: "スウェーデン敗退（カナダ→ポット1）",
    calcPresetChaos: "W波乱（イングランド＆スウェーデン敗退）",
    calcDirect7Label: "UEFA直接出場7カ国",
    calcGlobal8thLabel: "8番目の勝者 → 大陸間PO",
    calcPot1Heading: "このシナリオでの予想ポット1",
    calcPromotedBadge: "↑ ポット1昇格",
    calcUpsetBadge: "番狂わせ",
    calcFavoriteBadge: "第1戦リード",
    calcLaunchSimCta: "抽選シミュレーターへ →",
    calcUefaRankFootnote: "※UEFAの直接出場7カ国と8番目のPO枠は欧州予選総合順位で決定（ここではFIFAランキングで近似）。",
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
      keyMatches: "Açılış Maçı (24 Haz), Yarı Final ve Final (25 Tem)",
      description: "Turnuvanın en büyük stadyumu olan Maracanã, Brezilya'nın 24 Haziran'daki A Grubu açılış maçına, bir yarı finale ve 25 Temmuz Finaline ev sahipliği yapacak.",
      womensFootballNote: "2016 Rio Olimpiyatları kadın futbol finalini ve Brezilya'nın yarı finalini 70.000'den fazla seyirci önünde ağırladı.",
      climateNote: "20–26°C · Ilıman kıyı kışı, düşük yağış",
    },
    es: {
      keyMatches: "Partido Inaugural (24 jun), Semifinal y Final (25 jul)",
      description: "El estadio más grande del torneo albergará el debut de Brasil el 24 de junio en el Grupo A, una semifinal y la Final del 25 de julio.",
      womensFootballNote: "Fue sede de la final olímpica femenina de 2016 y de la semifinal de Brasil ante más de 70.000 espectadores.",
      climateNote: "20–26°C · Invierno costero templado",
    },
    fr: {
      keyMatches: "Match d'ouverture (24 juin), Demi-finale et Finale (25 juil)",
      description: "Plus grande enceinte du tournoi, le Maracanã accueillera le match d'ouverture du Brésil le 24 juin, une demi-finale et la finale du 25 juillet.",
      womensFootballNote: "A accueilli la finale olympique féminine 2016 devant plus de 70 000 spectateurs.",
      climateNote: "20–26°C · Hiver côtier doux",
    },
    de: {
      keyMatches: "Eröffnungsspiel (24. Jun), Halbfinale & Finale (25. Jul)",
      description: "Das größte Turnierstadion ist Schauplatz von Brasiliens Auftakt am 24. Juni, eines Halbfinales sowie des Finales am 25. Juli.",
      womensFootballNote: "Austragungsort des Olympischen Frauen-Finals 2016 vor über 70.000 Fans.",
      climateNote: "20–26°C · Milder Küstenwinter",
    },
    pt: {
      keyMatches: "Abertura (24 jun), Semifinal e Final (25 jul)",
      description: "Maior estádio da Copa de 2027, receberá a estreia do Brasil no Grupo A em 24 de junho, uma semifinal e a grande Final em 25 de julho.",
      womensFootballNote: "Sediou a final olímpica feminina de 2016 e a semifinal do Brasil com público acima de 70 mil torcedores.",
      climateNote: "20–26°C · Inverno litorâneo ameno",
    },
    ar: {
      keyMatches: "الافتتاح (24 يونيو)، نصف النهائي والنهائي (25 يوليو)",
      description: "أكبر ملاعب البطولة يستضيف مباراة افتتاح البرازيل في 24 يونيو وإحدى مباراتي نصف النهائي والنهائي في 25 يوليو.",
      womensFootballNote: "استضاف نهائي أولمبياد ريو 2016 للسيدات أمام أكثر من 70 ألف متفرج.",
      climateNote: "20–26°م · شتاء ساحلي معتدل",
    },
    ja: {
      keyMatches: "開幕戦 (6/24)・準決勝・決勝 (7/25)",
      description: "大会最大の収容人数を誇り、6月24日のブラジル開幕戦、準決勝1試合、7月25日の決勝を開催します。",
      womensFootballNote: "2016年リオ五輪女子サッカー決勝で7万人以上を動員した歴史的会場です。",
      climateNote: "20–26°C · 穏やかな海辺の冬",
    },
  },
  "arena-itaquera-sao-paulo": {
    tr: {
      keyMatches: "Grup Maçları, Yarı Final ve Üçüncülük Maçı",
      description: "São Paulo'nun doğusundaki 2014 Dünya Kupası stadyumu, sahaya çok yakın dik tribünleriyle bir yarı finale ve üçüncülük maçına ev sahipliği yapacak.",
      womensFootballNote: "Corinthians Feminino'nun iç saha stadyumu; Brasileirão Feminino maçlarında düzenli olarak 40.000'in üzerinde taraftar çekiyor.",
      climateNote: "14–23°C · Serin ve ferah akşamlar",
    },
    es: {
      keyMatches: "Fase de grupos, Semifinal y Tercer puesto",
      description: "Sede del Mundial 2014 en el este de São Paulo, con gradas muy cerca del campo; albergará una semifinal y el partido por el tercer puesto.",
      womensFootballNote: "Casa de Corinthians Feminino, habitual con entradas de más de 40.000 hinchas.",
      climateNote: "14–23°C · Noches frescas",
    },
    fr: {
      keyMatches: "Phase de groupes, Demi-finale et 3e place",
      description: "Construit pour 2014 à l'est de São Paulo, ce stade aux tribunes abruptes accueillera une demi-finale et la petite finale.",
      womensFootballNote: "Stade de Corinthians Feminino, qui attire régulièrement plus de 40 000 supporters.",
      climateNote: "14–23°C · Soirées fraîches",
    },
    de: {
      keyMatches: "Gruppenphase, Halbfinale & Spiel um Platz 3",
      description: "Das steile WM-2014-Stadion im Osten São Paulos richtet ein Halbfinale sowie das Spiel um Platz drei aus.",
      womensFootballNote: "Heimstätte von Corinthians Feminino mit regelmäßig über 40.000 Zuschauern.",
      climateNote: "14–23°C · Kühle Abende",
    },
    pt: {
      keyMatches: "Fase de grupos, Semifinal e 3º lugar",
      description: "Palco da Copa de 2014 na zona leste paulistana, com arquibancadas próximas ao gramado; receberá uma semifinal e a disputa de terceiro lugar.",
      womensFootballNote: "Casa do Corinthians Feminino, com recordes de público acima de 40 mil torcedores no Brasileirão Feminino.",
      climateNote: "14–23°C · Noites frescas",
    },
    ar: {
      keyMatches: "دور المجموعات، نصف النهائي والمركز الثالث",
      description: "ملعب مونديال 2014 في شرق ساو باولو بمدرجات قريبة من أرضية الملعب، يستضيف نصف نهائي ومباراة المركز الثالث.",
      womensFootballNote: "معقل نادي كورينثيانز للسيدات الذي يجذب بانتظام أكثر من 40 ألف مشجع.",
      climateNote: "14–23°م · أمسيات معتدلة باردة",
    },
    ja: {
      keyMatches: "グループ戦・準決勝・3位決定戦",
      description: "サンパウロ東部の2014年W杯会場。ピッチに近い急勾配スタンドが特徴で、準決勝と3位決定戦を開催。",
      womensFootballNote: "コリンチャンス女子の本拠地で、国内戦でも4万人超の観客を集めます。",
      climateNote: "14–23°C · 涼しく快適な夜",
    },
  },
  "mane-garrincha-brasilia": {
    tr: {
      keyMatches: "Grup ve Eleme Maçları (11 Aralık'ta açıklanacak)",
      description: "72.788 kapasitesiyle turnuvanın ikinci en büyük stadı; 1.120 metre rakımda kuru Haziran–Temmuz havasında maçlara ev sahipliği yapacak.",
      womensFootballNote: "2016 Olimpiyatları kadın futbol maçları ve Brezilya A Milli Kadın Takımı karşılaşmalarına ev sahipliği yaptı.",
      climateNote: "15–26°C · Kuru, 1.120 m rakım",
    },
    es: {
      keyMatches: "Fase de grupos y eliminatorias (definidas el 11 dic)",
      description: "Segundo estadio más grande de 2027, ubicado en Brasilia a 1.120 m de altitud con clima seco en junio y julio.",
      womensFootballNote: "Sede de partidos del torneo olímpico femenino 2016 y amistosos de Brasil.",
      climateNote: "15–26°C · Seco, 1.120 m altitud",
    },
    fr: {
      keyMatches: "Groupes et élimination directe (fixés le 11 déc)",
      description: "Deuxième plus grande capacité du tournoi, situé à 1 100 m d'altitude à Brasília dans un climat sec en juin–juillet.",
      womensFootballNote: "A accueilli des matchs du tournoi olympique féminin 2016.",
      climateNote: "15–26°C · Sec, 1 100 m d'altitude",
    },
    de: {
      keyMatches: "Gruppen- & K.-o.-Spiele (ab 11. Dez)",
      description: "Zweitgrößtes Stadion des Turniers auf 1.120 m Höhe in Brasília mit trockenem Juni–Juli-Wetter.",
      womensFootballNote: "Spielort des Olympischen Frauen-Turniers 2016.",
      climateNote: "15–26°C · Trocken, 1.120 m Höhe",
    },
    pt: {
      keyMatches: "Grupos e mata-mata (definidos em 11 dez)",
      description: "Segundo maior estádio da Copa de 2027, localizado no centro de Brasília a 1.120 m de altitude e clima seco em junho e julho.",
      womensFootballNote: "Recebeu jogos do torneio olímpico feminino de 2016 e amistosos da Seleção Brasileira.",
      climateNote: "15–26°C · Tempo seco, 1.120 m",
    },
    ar: {
      keyMatches: "المجموعات والإقصائيات (تُحدد في 11 ديسمبر)",
      description: "ثاني أكبر ملاعب 2027 على ارتفاع 1,120 متر في برازيليا مع طقس جاف خلال يونيو ويوليو.",
      womensFootballNote: "استضاف مباريات كرة القدم النسائية في أولمبياد 2016.",
      climateNote: "15–26°م · طقس جاف، ارتفاع 1,120 م",
    },
    ja: {
      keyMatches: "グループ＆決勝T（12/11確定）",
      description: "大会2番目の収容人数。標高1,120mのブラジリア中心部にあり、6〜7月は乾季で晴天が多い。",
      womensFootballNote: "2016年リオ五輪女子サッカーの試合を開催。",
      climateNote: "15–26°C · 乾燥、標高1,120m",
    },
  },
  "mineirao-belo-horizonte": {
    tr: {
      keyMatches: "Grup ve Eleme Maçları (11 Aralık'ta açıklanacak)",
      description: "Belo Horizonte'nin Pampulha bölgesindeki iki katlı Mineirão, Haziran ve Temmuz aylarında ılık ve kuru akşam koşulları sunuyor.",
      womensFootballNote: "2016 Olimpiyatları'nda Brezilya–Avustralya penaltılı çeyrek finali ve bir yarı finale ev sahipliği yaptı.",
      climateNote: "15–25°C · Kuru, 850 m rakım",
    },
    es: {
      keyMatches: "Fase de grupos y eliminatorias (11 dic)",
      description: "Ubicado en Pampulha, Belo Horizonte, ofrece tardes suaves y secas en junio y julio.",
      womensFootballNote: "Albergó el Brasil–Australia de cuartos en los JJ. OO. 2016 y una semifinal.",
      climateNote: "15–25°C · Seco, 850 m altitud",
    },
    fr: {
      keyMatches: "Groupes et élimination directe (11 déc)",
      description: "Situé à Pampulha (Belo Horizonte), le Mineirão bénéficie de soirées douces et sèches en juin–juillet.",
      womensFootballNote: "Théâtre du quart de finale Brésil–Australie aux JO 2016.",
      climateNote: "15–25°C · Sec, 850 m",
    },
    de: {
      keyMatches: "Gruppen- & K.-o.-Spiele (ab 11. Dez)",
      description: "Im Stadtteil Pampulha gelegen, bietet das Mineirão im Juni und Juli milde, trockene Abendbedingungen.",
      womensFootballNote: "Schauplatz des Olympia-Viertelfinals Brasilien–Australien 2016.",
      climateNote: "15–25°C · Trocken, 850 m",
    },
    pt: {
      keyMatches: "Grupos e mata-mata (definidos em 11 dez)",
      description: "Localizado na Pampulha, em Belo Horizonte, costuma ter noites secas e agradáveis em junho e julho.",
      womensFootballNote: "Sediou as quartas de final Brasil x Austrália e uma semifinal nos Jogos Olímpicos de 2016.",
      climateNote: "15–25°C · Seco, 850 m",
    },
    ar: {
      keyMatches: "المجموعات والإقصائيات (11 ديسمبر)",
      description: "يقع في حي بامبوليا ببيلو هوريزونتي ويوفر أجواء مسائية جافة ومعتدلة في يونيو ويوليو.",
      womensFootballNote: "استضاف ربع نهائي البرازيل وأستراليا ونصف نهائي أولمبياد 2016.",
      climateNote: "15–25°م · جاف، ارتفاع 850 م",
    },
    ja: {
      keyMatches: "グループ＆決勝T（12/11確定）",
      description: "ベロオリゾンテのパンプーリャ地区に位置し、6〜7月は乾燥して過ごしやすい夜間気候。",
      womensFootballNote: "2016年五輪のブラジル対オーストラリア準々決勝と準決勝を開催。",
      climateNote: "15–25°C · 乾燥、標高850m",
    },
  },
  "arena-castelao-fortaleza": {
    tr: {
      keyMatches: "Grup ve Eleme Maçları (11 Aralık'ta açıklanacak)",
      description: "63.903 kapasiteli Castelão, Kuzeydoğu Brezilya'nın en büyük turnuva stadı olup grup maçlarına sıcak ve nemli tropikal iklim getiriyor.",
      womensFootballNote: "Ceará eyaletine ilk kez FIFA Kadınlar Dünya Kupası maçlarını taşıyan üç kuzeydoğu stadından biri.",
      climateNote: "24–31°C · Sıcak tropikal kıyı, rüzgarlı",
    },
    es: {
      keyMatches: "Fase de grupos y eliminatorias (11 dic)",
      description: "Con 63.903 asientos, es la sede más grande del noreste brasileño con clima tropical cálido y húmedo.",
      womensFootballNote: "Lleva la Copa Mundial Femenina de la FIFA al estado de Ceará.",
      climateNote: "24–31°C · Tropical cálido costero",
    },
    fr: {
      keyMatches: "Groupes et élimination directe (11 déc)",
      description: "Plus grand stade du Nord-Est (63 903 places), avec un climat tropical chaud et humide.",
      womensFootballNote: "Accueille la Coupe du Monde Féminine dans l'État du Ceará.",
      climateNote: "24–31°C · Tropical chaud et humide",
    },
    de: {
      keyMatches: "Gruppen- & K.-o.-Spiele (ab 11. Dez)",
      description: "Größte Arena im Nordosten Brasiliens (63.903 Plätze) mit warm-feuchtem tropischem Küstenklima.",
      womensFootballNote: "Bringt die FIFA Frauen-WM erstmals in den Bundesstaat Ceará.",
      climateNote: "24–31°C · Warm-tropische Küste",
    },
    pt: {
      keyMatches: "Grupos e mata-mata (definidos em 11 dez)",
      description: "Maior arena do Nordeste na Copa 2027 (63.903 lugares), trazendo clima tropical quente e ventilado para a fase de grupos.",
      womensFootballNote: "Uma das três sedes nordestinas levando a Copa do Mundo Feminina ao Ceará.",
      climateNote: "24–31°C · Tropical litorâneo quente",
    },
    ar: {
      keyMatches: "المجموعات والإقصائيات (11 ديسمبر)",
      description: "أكبر ملاعب الشمال الشرقي بسعة 63,903 مقعداً مع طقس ساحلي استوائي دافئ ورطب.",
      womensFootballNote: "أحد الملاعب الثلاثة التي تنقل كأس العالم للسيدات إلى شمال شرق البرازيل.",
      climateNote: "24–31°م · استوائي ساحلي دافئ",
    },
    ja: {
      keyMatches: "グループ＆決勝T（12/11確定）",
      description: "北東部最大の63,903人収容。高温多湿な熱帯性海岸気候での厳しいタフな試合が予想されます。",
      womensFootballNote: "セアラー州でFIFA女子ワールドカップを開催する象徴的スタジアム。",
      climateNote: "24–31°C · 蒸し暑い熱帯海岸",
    },
  },
  "beira-rio-porto-alegre": {
    tr: {
      keyMatches: "Grup ve Eleme Maçları (11 Aralık'ta açıklanacak)",
      description: "Porto Alegre'de Guaíba Gölü kıyısındaki Beira-Rio, Güney Yarımküre kışıyla turnuvanın en serin stadyumu olacak (12–16°C).",
      womensFootballNote: "Internacional Feminino'nun iç sahası; Rio Grande do Sul'da kadın futbolu finallerinin ana adresi.",
      climateNote: "10–19°C · Turnuvanın en serin şehri (kış)",
    },
    es: {
      keyMatches: "Fase de grupos y eliminatorias (11 dic)",
      description: "Junto al lago Guaíba en Porto Alegre, Beira-Rio es la sede más fría del torneo en pleno invierno austral.",
      womensFootballNote: "Estadio del Internacional Feminino, referente del fútbol femenino del sur.",
      climateNote: "10–19°C · Sede más fría (invierno austral)",
    },
    fr: {
      keyMatches: "Groupes et élimination directe (11 déc)",
      description: "Au bord du lac Guaíba à Porto Alegre, Beira-Rio est le stade le plus frais du tournoi en plein hiver austral.",
      womensFootballNote: "Stade de l'Internacional Feminino dans le Rio Grande do Sul.",
      climateNote: "10–19°C · Ville la plus fraîche (hiver)",
    },
    de: {
      keyMatches: "Gruppen- & K.-o.-Spiele (ab 11. Dez)",
      description: "Am Guaíba-See in Porto Alegre gelegen, ist das Beira-Rio der kühlste Spielort im Südhalbkugel-Winter.",
      womensFootballNote: "Heimat von Internacional Feminino in Rio Grande do Sul.",
      climateNote: "10–19°C · Kühlster Spielort (Winter)",
    },
    pt: {
      keyMatches: "Grupos e mata-mata (definidos em 11 dez)",
      description: "Às margens do Guaíba em Porto Alegre, o Beira-Rio é a sede mais fria do mapa, com inverno gaúcho na casa dos 10–19°C.",
      womensFootballNote: "Casa do Internacional Feminino e palco frequente de decisões no Rio Grande do Sul.",
      climateNote: "10–19°C · Sede mais fria (inverno)",
    },
    ar: {
      keyMatches: "المجموعات والإقصائيات (11 ديسمبر)",
      description: "يقع على ضفاف بحيرة غوايبا في بورتو أليغري وهو الأبرد في البطولة خلال شتاء نصف الكرة الجنوبي.",
      womensFootballNote: "ملعب فريق إنترناسيونال للسيدات في جنوب البرازيل.",
      climateNote: "10–19°م · أبرد مدن البطولة (شتاء)",
    },
    ja: {
      keyMatches: "グループ＆決勝T（12/11確定）",
      description: "ポルトアレグレのグアイバ湖畔に立ち、南半球の冬にあたるため8都市中で最も涼しい会場です。",
      womensFootballNote: "インテルナシオナル女子の本拠地。",
      climateNote: "10–19°C · 最も涼しい冬の会場",
    },
  },
  "arena-de-pernambuco-recife": {
    tr: {
      keyMatches: "Grup ve Eleme Maçları (11 Aralık'ta açıklanacak)",
      description: "Recife dışındaki São Lourenço da Mata'da 2014 Dünya Kupası için inşa edilen 44.300 koltuklu stat, 8 stadyumun en kompaktı.",
      womensFootballNote: "Brezilya Kadın Milli Takımı'nın Pernambuco'daki uluslararası maçlarına ev sahipliği yaptı.",
      climateNote: "22–29°C · Tropikal nemli, mevsimsel sağanak",
    },
    es: {
      keyMatches: "Fase de grupos y eliminatorias (11 dic)",
      description: "Construido para el Mundial 2014 a las afueras de Recife, es el estadio más compacto de los ocho con 44.300 plazas.",
      womensFootballNote: "Ya recibió partidos internacionales de la selección femenina de Brasil.",
      climateNote: "22–29°C · Tropical húmedo con lluvias",
    },
    fr: {
      keyMatches: "Groupes et élimination directe (11 déc)",
      description: "Construit pour 2014 près de Recife, ce stade de 44 300 places est le plus compact des huit.",
      womensFootballNote: "A déjà accueilli des matchs internationaux de la Seleção féminine.",
      climateNote: "22–29°C · Tropical humide",
    },
    de: {
      keyMatches: "Gruppen- & K.-o.-Spiele (ab 11. Dez)",
      description: "Für die WM 2014 nahe Recife erbaut, ist die Arena mit 44.300 Plätzen das kompakteste der acht Stadien.",
      womensFootballNote: "Früherer Spielort von Länderspielen der brasilianischen Frauen-Nationalelf.",
      climateNote: "22–29°C · Tropisch feucht",
    },
    pt: {
      keyMatches: "Grupos e mata-mata (definidos em 11 dez)",
      description: "Construída para 2014 em São Lourenço da Mata (Grande Recife), é a arena mais compacta entre as oito (44.300 lugares).",
      womensFootballNote: "Já recebeu jogos oficiais da Seleção Brasileira Feminina em Pernambuco.",
      climateNote: "22–29°C · Tropical úmido com chuvas",
    },
    ar: {
      keyMatches: "المجموعات والإقصائيات (11 ديسمبر)",
      description: "شُيّد لمونديال 2014 قرب ريسيفي بسعة 44,300 مقعد وهو الأكثر إحكاماً بين الملاعب الثمانية.",
      womensFootballNote: "استضاف سابقاً مباريات دولية لمنتخب البرازيل للسيدات.",
      climateNote: "22–29°م · استوائي رطب",
    },
    ja: {
      keyMatches: "グループ＆決勝T（12/11確定）",
      description: "2014年W杯向けにレシフェ郊外に建設された44,300人収容の最もコンパクトな会場。",
      womensFootballNote: "ブラジル女子代表の国際親善試合を開催した実績があります。",
      climateNote: "22–29°C · 高温多湿・雨季",
    },
  },
  "arena-fonte-nova-salvador": {
    tr: {
      keyMatches: "Grup ve Eleme Maçları (11 Aralık'ta açıklanacak)",
      description: "Salvador merkezindeki Dique do Tororó gölü kıyısında bulunan Fonte Nova, göle bakan açık at nalı mimarisiyle dikkat çekiyor.",
      womensFootballNote: "7 kez Dünya Kupası'nda oynayan efsane Formiga'nın memleketi Bahia'da 2016 Olimpiyat maçlarını ağırladı.",
      climateNote: "22–28°C · Ilık kıyı rüzgarı, nemli",
    },
    es: {
      keyMatches: "Fase de grupos y eliminatorias (11 dic)",
      description: "Junto a la laguna Dique do Tororó en el centro de Salvador, destaca por su diseño abierto en herradura.",
      womensFootballNote: "Sede olímpica femenina en 2016, tierra natal de la legendaria Formiga.",
      climateNote: "22–28°C · Brisa costera cálida",
    },
    fr: {
      keyMatches: "Groupes et élimination directe (11 déc)",
      description: "Au bord du Dique do Tororó au cœur de Salvador, Fonte Nova possède une architecture ouverte en fer à cheval.",
      womensFootballNote: "A accueilli le tournoi olympique 2016 dans l'État natal de Formiga.",
      climateNote: "22–28°C · Brise côtière douce",
    },
    de: {
      keyMatches: "Gruppen- & K.-o.-Spiele (ab 11. Dez)",
      description: "Direkt an der Lagune Dique do Tororó in Salvador gelegen, mit offener Hufeisen-Architektur.",
      womensFootballNote: "Olympia-Spielort 2016 in Bahia, Heimat der siebenfachen WM-Teilnehmerin Formiga.",
      climateNote: "22–28°C · Warme Küstenbrise",
    },
    pt: {
      keyMatches: "Grupos e mata-mata (definidos em 11 dez)",
      description: "Ao lado do Dique do Tororó, no centro de Salvador, a Fonte Nova tem desenho aberto em ferradura voltado para a lagoa.",
      womensFootballNote: "Recebeu jogos olímpicos femininos em 2016 na terra da lendária Formiga (7 Copas).",
      climateNote: "22–28°C · Brisa litorânea quente",
    },
    ar: {
      keyMatches: "المجموعات والإقصائيات (11 ديسمبر)",
      description: "يقع بجوار بحيرة ديكي دو تورورو وسط سلفادور بتصميم مفتوح على شكل حدوة حصان.",
      womensFootballNote: "استضاف مباريات أولمبياد 2016 في ولاية أسطورة البرازيل فورميغا.",
      climateNote: "22–28°م · نسيم ساحلي دافئ",
    },
    ja: {
      keyMatches: "グループ＆決勝T（12/11確定）",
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

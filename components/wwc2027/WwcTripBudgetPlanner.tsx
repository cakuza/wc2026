"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import type { Lang } from "@/lib/i18n";
import { WWC2027_QUALIFIED_TEAMS, WWC2027_STADIUMS, type WwcStadium } from "@/lib/wwc2027/data";
import {
  getOfficialWwcDraw,
  getTeamOfficialGroup,
  type SimGroupLetter,
  type SimTeam,
} from "@/lib/wwc2027/drawSimulator";
import {
  WWC2027_GROUP_FIXTURES,
  formatScheduleDate,
  localizeBrazilCity,
} from "@/lib/wwc2027/groupsScheduleData";
import { wwcCountryName } from "@/lib/wwc2027/i18n";
import { getWwcInteractiveCopy } from "@/lib/wwc2027/interactiveI18n";
import { extractLangFromPathname, localizedWwcHref } from "@/lib/wwc2027/multilingualSeo";

type GroupSizeTier = "1to4" | "5to10";

interface ItineraryStop {
  matchdayNum: 1 | 2 | 3;
  dateIso: string;
  kickoffBrt: string;
  opponentName: string;
  opponentCode?: string;
  stadium: WwcStadium;
  matchNumber: number;
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function formatFlightDuration(km: number, lang: Lang): string {
  if (km === 0) return "0";
  const totalMinutes = Math.round(40 + (km / 760) * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = Math.round((totalMinutes % 60) / 5) * 5;
  if (lang === "tr") return m === 0 ? `${h} sa.` : `${h} sa. ${m} dk.`;
  if (lang === "ar") return m === 0 ? `${h} س` : `${h} س ${m} د`;
  if (lang === "ja") return m === 0 ? `${h}時間` : `${h}時間${m}分`;
  if (lang === "de") return m === 0 ? `${h} Std.` : `${h} Std. ${m} Min.`;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

// Project Brazil lat (-33..+2) & lon (-55..-33) onto SVG (320 x 296) with breathing room for full city names
function projectBrazilPoint(lat: number, lon: number): { x: number; y: number } {
  const x = ((lon - -55.5) / (-33.0 - -55.5)) * 188 + 56;
  const y = ((-1.5 - lat) / (-1.5 - -33.0)) * 232 + 32;
  return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
}

const MAP_CITY_SHORT: Record<string, { label: string; side: "left" | "right" | "top" }> = {
  "Rio de Janeiro": { label: "Rio", side: "right" },
  "São Paulo": { label: "São Paulo", side: "left" },
  "Brasília": { label: "Brasília", side: "top" },
  "Belo Horizonte": { label: "Belo Horiz.", side: "right" },
  "Fortaleza": { label: "Fortaleza", side: "top" },
  "Porto Alegre": { label: "Porto Alegre", side: "right" },
  "Recife": { label: "Recife", side: "right" },
  "Salvador": { label: "Salvador", side: "right" },
};

interface RouteExplorerCopy {
  eyebrow: string;
  heading: string;
  sub: string;
  teamLabel: string;
  groupSlotOption: (slot: string, group: SimGroupLetter) => string;
  partyLabel: string;
  party1to4: string;
  party5to10: string;
  pmaRule1to4: string;
  pmaRule5to10: string;
  routeMapTitle: (teamName: string, group: SimGroupLetter) => string;
  totalDistLabel: string;
  hopsCountLabel: (hops: number) => string;
  matchdayBadge: (md: 1 | 2 | 3) => string;
  vsPrefix: (opp: string) => string;
  sameCityStay: string;
  rioSpShuttleNote: (km: number) => string;
  climateTitle: string;
  climateCold: string;
  climateRain: string;
  climateDry: string;
  climateSwing: (minC: number, maxC: number) => string;
  climateMild: string;
  officialFactsTitle: string;
  officialFacts: readonly string[];
  stadiumLinkLabel: string;
}

const COPY: Record<Lang, RouteExplorerCopy> = {
  en: {
    eyebrow: "Official 11 Dec Schedule · Brazil Host-City Route Explorer",
    heading: "National Team 3-City Flight Route, Distance & Climate Map",
    sub: "Select any of the 29 qualified national teams to view its verified 3-match Brazil group itinerary across the 8 host stadiums, exact inter-city air distances, regional weather traps, and FIFA group ticket rules.",
    teamLabel: "Select National Team (3 Official Group Matches)",
    groupSlotOption: (slot, g) => `${slot} · Group ${g}`,
    partyLabel: "Supporter Group Size (FIFA Quota Check)",
    party1to4: "1–4 Supporters",
    party5to10: "5–10 Supporters",
    pmaRule1to4:
      "1–4 Fans: Eligible for both PMA (Participating Member Association) National Supporter Sections (capped at 4 tickets/match, open until Jan 27, 2027) and Phase 3 General Public Sales (open until Mar 23, 2027).",
    pmaRule5to10:
      "5–10 Fans: PMA Supporter quotas cap orders at 4 tickets/match — families or groups of 5–10 should book together via Phase 3 General Public Sales (up to 10 tickets/match, 100/household).",
    routeMapTitle: (team, grp) => `${team} · Group ${grp} Host-City Route`,
    totalDistLabel: "Inter-City Air Distance",
    hopsCountLabel: (h) => (h === 1 ? "1 domestic flight" : `${h} domestic flights`),
    matchdayBadge: (md) => `Match ${md}`,
    vsPrefix: (opp) => `vs. ${opp}`,
    sameCityStay: "Same host city (0 km hop)",
    rioSpShuttleNote: (km) =>
      `Route note: Rio ↔ São Paulo (~${km} km stadium-to-stadium air / ~430 km road) is the only leg practical by 6h executive coach as well as 1h Ponte Aérea shuttle flight.`,
    climateTitle: "Host-City Weather & Stadium Packing Check",
    climateCold:
      "Porto Alegre drops to 10–19°C (50°F) in austral winter — pack a warm winter jacket and layers.",
    climateRain:
      "Recife & Salvador fall in peak June Atlantic rainy season — pack a waterproof poncho (long umbrellas are restricted at stadium gates).",
    climateDry:
      "Brasília sits at 1,120m elevation where afternoon humidity can drop below 20% before crisp 15°C evenings.",
    climateSwing: (minC, maxC) =>
      `Multi-climate route: your 3 host cities span ${minC}°C to ${maxC}°C (${maxC - minC}°C temperature difference).`,
    climateMild:
      "Mild, dry Brazilian winter across these venues (14–26°C) — bring a light layer for evening kickoffs.",
    officialFactsTitle: "Verified FIFA Price & Brazil Entry Facts",
    officialFacts: [
      "Category 3 single-match base price starts at BRL 30 (~US$5) exclusively on FIFA.com/tickets (no stadium box-office booths).",
      "Half-price meia-entrada (from BRL 15) requires valid Brazilian student, senior (60+), disability, or CadÚnico low-income ID under Lei nº 15.421/2026.",
      "US, Canadian, and Australian passports require the official US$80.90 Brazil e-Visa (brazil.vfsevisa.com); UK, EU, Turkey, Japan, Mexico, and Mercosur enter visa-free for 90 days.",
    ],
    stadiumLinkLabel: "8 Stadiums & Climate Matrix →",
  },
  tr: {
    eyebrow: "11 Aralık Resmi Fikstür · Brezilya Şehir Rotası Rehberi",
    heading: "Milli Takım 3 Şehir Uçuş Haritası, Mesafe ve İklim Kontrolü",
    sub: "Kesinleşen 29 milli takımdan birini seçerek Brezilya'daki resmi 3 grup maçının oynanacağı şehirleri, stadyumlar arası gerçek uçuş mesafelerini (km), iklim uyarılarını ve FIFA grup bilet kuralını görün.",
    teamLabel: "Milli Takım Seçin (Resmi 3 Grup Maçı)",
    groupSlotOption: (slot, g) => `${slot} · ${g} Grubu`,
    partyLabel: "Kişi Sayısı (FIFA Bilet Kotası Kontrolü)",
    party1to4: "1–4 Taraftar",
    party5to10: "5–10 Taraftar",
    pmaRule1to4:
      "1–4 Kişi: Hem PMA (Katılımcı Futbol Federasyonu) Milli Takım Tribünü kotasına (maç başı en fazla 4 bilet, 27 Ocak 2027'ye kadar açık) hem de 3. Aşama Genel Satış'a (23 Mart'a kadar) uygundur.",
    pmaRule5to10:
      "5–10 Kişi: PMA Milli Takım kotası maç başı 4 biletle sınırlıdır — 5–10 kişilik aile ve gruplar maç başı 10 bilet (hane başı 100) hakkı veren 3. Aşama Genel Satış'tan birlikte almalıdır.",
    routeMapTitle: (team, grp) => `${team} · ${grp} Grubu Resmi Şehir Rotası`,
    totalDistLabel: "Şehirlerarası Hava Mesafesi",
    hopsCountLabel: (h) => `${h} iç hat uçuşu`,
    matchdayBadge: (md) => `${md}. Maç`,
    vsPrefix: (opp) => `– ${opp}`,
    sameCityStay: "Aynı şehir (0 km transfer)",
    rioSpShuttleNote: (km) =>
      `Rota notu: Rio ↔ São Paulo (~${km} km kuş uçuşu / ~430 km kara yolu), 1 saatlik Ponte Aérea mekik uçuşunun yanında 6 saatlik lüks otobüsle de geçilebilen tek etaptır.`,
    climateTitle: "Şehir İklimi ve Stadyum Bavul Uyarısı",
    climateCold:
      "Porto Alegre güney yarımküre kışında 10–19°C'ye düşer — kalın mont ve katmanlı kıyafet alın.",
    climateRain:
      "Recife ve Salvador Haziran yağmur mevsimindedir — stadyuma uzun şemsiye alınmadığı için yağmurluk/panço götürün.",
    climateDry:
      "Brasília 1.120 m rakımdadır; öğleden sonra nem %20'nin altına inebilir, akşamları 15°C serindir.",
    climateSwing: (minC, maxC) =>
      `Çoklu iklim rotası: 3 maç şehriniz ${minC}°C ile ${maxC}°C arasında (${maxC - minC}°C sıcaklık farkı) değişiyor.`,
    climateMild:
      "Bu şehirlerde ılıman ve kuru Brezilya kışı (14–26°C) görülür — akşam maçları için hafif ceket yeterlidir.",
    officialFactsTitle: "Doğrulanmış FIFA Bilet ve Brezilya Giriş Kuralları",
    officialFacts: [
      "Kategori 3 tek maç taban fiyatı yalnızca FIFA.com/tickets üzerinde R$ 30 (~5 $) seviyesinden başlar (stadyumlarda fiziki gişe yoktur).",
      "Yarı fiyatlı meia-entrada (R$ 15+) Brezilya yasası (Lei nº 15.421/2026) gereği yalnızca geçerli Brezilya öğrenci, 60+, engelli veya CadÚnico belgesi sahiplerine özeldir.",
      "Türkiye, AB, Birleşik Krallık ve Japonya vatandaşları 90 gün vizesiz girer; ABD, Kanada ve Avustralya pasaportlarına resmi 80,90 $ e-Vize (brazil.vfsevisa.com) zorunludur.",
    ],
    stadiumLinkLabel: "8 Stadyum ve İklim Tablosu →",
  },
  pt: {
    eyebrow: "Tabela Oficial 11 Dez · Mapa de Rotas pelas Sedes",
    heading: "Mapa da Rota de 3 Jogos, Distâncias Aéreas e Clima por Seleção",
    sub: "Escolha qualquer uma das 29 seleções classificadas para visualizar seus 3 jogos oficiais da fase de grupos no Brasil, distâncias aéreas exatas em km, clima nas sedes e regras de cota da FIFA.",
    teamLabel: "Selecionar Seleção (3 Jogos Oficiais)",
    groupSlotOption: (slot, g) => `${slot} · Grupo ${g}`,
    partyLabel: "Tamanho do Grupo (Cota FIFA)",
    party1to4: "1–4 Torcedores",
    party5to10: "5–10 Torcedores",
    pmaRule1to4:
      "1–4 Torcedores: Elegível tanto para os Ingressos PMA de Torcida (máx. 4/jogo até 27 jan 2027) quanto para a Fase 3 Geral (até 23 mar 2027).",
    pmaRule5to10:
      "5–10 Torcedores: A cota PMA limita a 4 ingressos/jogo — famílias e grupos de 5 a 10 pessoas devem comprar juntos na Fase 3 Geral (até 10 ingressos/jogo, 100/residência).",
    routeMapTitle: (team, grp) => `${team} · Rota Oficial no Grupo ${grp}`,
    totalDistLabel: "Distância Aérea entre Sedes",
    hopsCountLabel: (h) => (h === 1 ? "1 trecho doméstico" : `${h} trechos domésticos`),
    matchdayBadge: (md) => `Jogo ${md}`,
    vsPrefix: (opp) => `× ${opp}`,
    sameCityStay: "Mesma cidade-sede (0 km)",
    rioSpShuttleNote: (km) =>
      `Nota de rota: Rio ↔ São Paulo (~${km} km em linha aérea / ~430 km rodoviários) é o único trecho viável tanto pela Ponte Aérea (1h) quanto por ônibus executivo (6h).`,
    climateTitle: "Clima nas Sedes e Bagagem de Estádio",
    climateCold:
      "Porto Alegre registra 10–19°C no inverno gaúcho — leve casaco pesado e agasalhos.",
    climateRain:
      "Recife e Salvador têm chuvas frequentes em junho — leve capa de chuva (guarda-chuvas longos são barrados nos portões).",
    climateDry:
      "Brasília (1.120 m) tem ar seco que pode cair abaixo de 20% de umidade à tarde e noites de 15°C.",
    climateSwing: (minC, maxC) =>
      `Contraste térmico: suas 3 sedes variam de ${minC}°C a ${maxC}°C (${maxC - minC}°C de diferença).`,
    climateMild:
      "Inverno ameno e seco nessas sedes (14–26°C) — leve um agasalho leve para jogos noturnos.",
    officialFactsTitle: "Regras Oficiais FIFA e Entrada no Brasil",
    officialFacts: [
      "Ingressos Categoria 3 partem do valor oficial de R$ 30 exclusivamente em FIFA.com/tickets (sem bilheterias físicas nos estádios).",
      "A meia-entrada (desde R$ 15) exige comprovação brasileira válida (estudantes, 60+, PCD ou CadÚnico — Lei nº 15.421/2026).",
      "Passaportes dos EUA, Canadá e Austrália exigem e-Visa oficial de US$ 80,90 (brazil.vfsevisa.com); Mercosul, UE, Reino Unido, Japão e Turquia têm isenção por 90 dias.",
    ],
    stadiumLinkLabel: "8 Estádios e Matriz Climática →",
  },
  es: {
    eyebrow: "Calendario Oficial 11 Dic · Mapa de Sedes en Brasil",
    heading: "Mapa de Ruta de 3 Partidos, Distancias Aéreas y Clima por Selección",
    sub: "Selecciona cualquiera de las 29 selecciones clasificadas para consultar sus 3 sedes oficiales de fase de grupos en Brasil, distancias aéreas reales en km, alertas climáticas y cupos FIFA.",
    teamLabel: "Seleccionar Selección (3 Partidos Oficiales)",
    groupSlotOption: (slot, g) => `${slot} · Grupo ${g}`,
    partyLabel: "Tamaño del Grupo (Cupo FIFA)",
    party1to4: "1–4 Aficionados",
    party5to10: "5–10 Aficionados",
    pmaRule1to4:
      "1–4 Personas: Aplica tanto para Gradas PMA por Selección (máx. 4 entradas/partido hasta el 27 ene) como para la Fase 3 General (hasta el 23 mar).",
    pmaRule5to10:
      "5–10 Personas: El cupo PMA limita a 4 entradas/partido — familias o grupos de 5 a 10 deben reservar juntos en la Fase 3 General (hasta 10 entradas/partido, 100/hogar).",
    routeMapTitle: (team, grp) => `${team} · Ruta Oficial en el Grupo ${grp}`,
    totalDistLabel: "Distancia Aérea entre Sedes",
    hopsCountLabel: (h) => (h === 1 ? "1 vuelo interno" : `${h} vuelos internos`),
    matchdayBadge: (md) => `Partido ${md}`,
    vsPrefix: (opp) => `vs. ${opp}`,
    sameCityStay: "Misma ciudad sede (0 km)",
    rioSpShuttleNote: (km) =>
      `Nota de ruta: Río ↔ São Paulo (~${km} km en línea aérea / ~430 km por carretera) permite tanto puente aéreo de 1h como bus ejecutivo de 6h.`,
    climateTitle: "Clima de la Ruta y Equipaje para el Estadio",
    climateCold:
      "Porto Alegre baja a 10–19°C en el invierno austral — empaca abrigo de invierno.",
    climateRain:
      "Recife y Salvador están en temporada de lluvias — lleva impermeable o poncho (paraguas largos restringidos en puertas).",
    climateDry:
      "Brasilia (1.120 m) baja del 20% de humedad por la tarde con noches frescas de 15°C.",
    climateSwing: (minC, maxC) =>
      `Cambio térmico: tus 3 sedes van de ${minC}°C a ${maxC}°C (${maxC - minC}°C de amplitud).`,
    climateMild:
      "Invierno templado y seco en estas sedes (14–26°C) — chaqueta ligera recomendada de noche.",
    officialFactsTitle: "Datos Oficiales FIFA y Visado en Brasil",
    officialFacts: [
      "Las entradas Categoría 3 inician en R$ 30 (~US$ 5) exclusivamente en FIFA.com/tickets (sin taquillas físicas en estadios).",
      "La meia-entrada (desde R$ 15) aplica solo a residentes en Brasil acreditados bajo la Ley nº 15.421/2026.",
      "EE. UU., Canadá y Australia requieren e-Visa oficial de US$ 80,90 (brazil.vfsevisa.com); España, México, Mercosur, UE y Reino Unido entran sin visa 90 días.",
    ],
    stadiumLinkLabel: "8 Estadios y Matriz Climática →",
  },
  fr: {
    eyebrow: "Calendrier Officiel 11 Déc. · Carte des Déplacements au Brésil",
    heading: "Carte d'Itinéraire des 3 Matchs, Distances Aériennes & Climat",
    sub: "Choisissez l'une des 29 nations qualifiées pour visualiser ses 3 villes hôtes officielles au Brésil, les distances aériennes exactes en km, les contrastes météo et les règles de quotas FIFA.",
    teamLabel: "Choisir une Sélection (3 Matchs de Poule)",
    groupSlotOption: (slot, g) => `${slot} · Groupe ${g}`,
    partyLabel: "Taille du Groupe (Quota FIFA)",
    party1to4: "1–4 Supporters",
    party5to10: "5–10 Supporters",
    pmaRule1to4:
      "1–4 Supporters : Éligibles aux Tribunes Supporters PMA (plafond 4 billets/match jusqu'au 27 janv.) ainsi qu'à la Phase 3 grand public (jusqu'au 23 mars).",
    pmaRule5to10:
      "5–10 Supporters : Le quota PMA plafonne à 4 billets/match — réservez ensemble via la Phase 3 grand public (jusqu'à 10 billets/match, 100/foyer).",
    routeMapTitle: (team, grp) => `${team} · Parcours Officiel Groupe ${grp}`,
    totalDistLabel: "Distance Aérienne Interne",
    hopsCountLabel: (h) => (h === 1 ? "1 vol domestique" : `${h} vols domestiques`),
    matchdayBadge: (md) => `Match ${md}`,
    vsPrefix: (opp) => `contre ${opp}`,
    sameCityStay: "Même ville hôte (0 km)",
    rioSpShuttleNote: (km) =>
      `Note : Rio ↔ São Paulo (~${km} km à vol d'oiseau / ~430 km par route) est la seule liaison faisable en car (6h) comme en navette aérienne (1h).`,
    climateTitle: "Météo des Villes Hôtes & Conseils Stade",
    climateCold:
      "Porto Alegre descend à 10–19°C (hiver austral) — prévoyez un manteau chaud.",
    climateRain:
      "Recife et Salvador sont en saison des pluies — prenez un poncho imperméable (grands parapluies refusés au stade).",
    climateDry:
      "Brasília (1 120 m) descend sous 20 % d'humidité l'après-midi avec des soirées fraîches à 15°C.",
    climateSwing: (minC, maxC) =>
      `Amplitude thermique : vos 3 villes varient de ${minC}°C à ${maxC}°C (${maxC - minC}°C d'écart).`,
    climateMild:
      "Hiver brésilien doux et sec sur ce parcours (14–26°C) — veste légère conseillée en soirée.",
    officialFactsTitle: "Règles Officielles FIFA & Entrée au Brésil",
    officialFacts: [
      "Billets Catégorie 3 dès 30 BRL (~5 $) uniquement sur FIFA.com/tickets (aucun guichet physique aux stades).",
      "Le demi-tarif meia-entrada (dès 15 BRL) est réservé aux résidents brésiliens éligibles (Lei nº 15.421/2026).",
      "Passeports USA, Canada et Australie : e-Visa officiel à 80,90 $ US (brazil.vfsevisa.com) ; France, UE, R.-U., Japon et Turquie : sans visa 90 jours.",
    ],
    stadiumLinkLabel: "8 Stades & Matrice Climatique →",
  },
  de: {
    eyebrow: "Offizieller Spielplan (11. Dez.) · Spielort- & Flugroutenkarte",
    heading: "3-Spiele-Reiseroute, Flugdistanzen (km) & Klimacheck",
    sub: "Wählen Sie eines der 29 qualifizierten Teams, um die 3 offiziellen Gruppenspielorte in Brasilien, exakte Luftlinien-Distanzen, Wetterfallen und FIFA-Ticketkontingente zu prüfen.",
    teamLabel: "Nationalteam wählen (3 Gruppenspiele)",
    groupSlotOption: (slot, g) => `${slot} · Gruppe ${g}`,
    partyLabel: "Gruppengröße (FIFA-Kontingent)",
    party1to4: "1–4 Fans",
    party5to10: "5–10 Fans",
    pmaRule1to4:
      "1–4 Fans: Berechtigt für PMA-Fanblöcke (max. 4 Tickets/Spiel bis 27. Jan.) sowie Phase 3 Allgemeiner Verkauf (bis 23. März).",
    pmaRule5to10:
      "5–10 Fans: PMA-Fanblöcke sind auf 4 Tickets/Spiel begrenzt — Gruppen ab 5 Personen buchen zusammen in Phase 3 (bis 10 Tickets/Spiel, 100/Haushalt).",
    routeMapTitle: (team, grp) => `${team} · Spielort-Route Gruppe ${grp}`,
    totalDistLabel: "Inlands-Flugdistanz",
    hopsCountLabel: (h) => (h === 1 ? "1 Inlandsflug" : `${h} Inlandsflüge`),
    matchdayBadge: (md) => `Spiel ${md}`,
    vsPrefix: (opp) => `gg. ${opp}`,
    sameCityStay: "Gleicher Spielort (0 km)",
    rioSpShuttleNote: (km) =>
      `Routen-Tipp: Rio ↔ São Paulo (~${km} km Luftlinie / ~430 km Straße) ist als einzige Etappe per 1-Std.-Shuttleflug oder 6-Std.-Fernbus machbar.`,
    climateTitle: "Klima- & Stadion-Packhinweise",
    climateCold:
      "Porto Alegre kühlt im Süd-Winter auf 10–19°C ab — warme Winterjacke einpacken.",
    climateRain:
      "Recife & Salvador liegen in der Juni-Regenzeit — Regenponcho mitnehmen (lange Schirme am Stadiontor verboten).",
    climateDry:
      "Brasília (1.120 m Höhe) fällt nachmittags unter 20 % Luftfeuchtigkeit bei kühlen 15°C am Abend.",
    climateSwing: (minC, maxC) =>
      `Temperaturspanne: Ihre 3 Spielorte reichen von ${minC}°C bis ${maxC}°C (${maxC - minC}°C Unterschied).`,
    climateMild:
      "Milder, trockener Winter an diesen Spielorten (14–26°C) — leichte Abendjacke genügt.",
    officialFactsTitle: "Offizielle FIFA-Ticket- & Einreisefakten",
    officialFacts: [
      "Kategorie-3-Tickets starten offiziell bei 30 BRL (~5 $) exklusiv auf FIFA.com/tickets (keine Tageskassen am Stadion).",
      "Halbpreis-Tickets (meia-entrada ab 15 BRL) gelten gesetzlich nur für berechtigte Einwohner Brasiliens (Lei nº 15.421/2026).",
      "EU/DE/AT/CH, UK, Türkei & Japan reisen 90 Tage visumfrei ein; USA, Kanada & Australien benötigen das 80,90-US$-e-Visum (brazil.vfsevisa.com).",
    ],
    stadiumLinkLabel: "Alle 8 Stadien & Klimatabelle →",
  },
  ar: {
    eyebrow: "الجدول الرسمي 11 ديسمبر · خريطة مسارات المدن المستضيفة",
    heading: "خريطة مسار المباريات الثلاث ومسافات الطيران والمناخ",
    sub: "اختر أي منتخب من المنتخبات الـ29 المتأهلة لعرض مدن مبارياته الثلاث الرسمية في البرازيل، ومسافات الطيران الحقيقية بالكيلومتر، وتنبيهات الطقس، وقواعد حصص تذاكر الفيفا.",
    teamLabel: "اختر المنتخب (3 مباريات رسمية في المجموعات)",
    groupSlotOption: (slot, g) => `${slot} · المجموعة ${g}`,
    partyLabel: "عدد المشجعين (فحص حصة الفيفا)",
    party1to4: "1–4 مشجعين",
    party5to10: "5–10 مشجعين",
    pmaRule1to4:
      "1–4 مشجعين: مؤهلون لحصة مدرجات مشجعي المنتخبات PMA (بحد أقصى 4 تذاكر للمباراة حتى 27 يناير) وللمرحلة 3 العامة (حتى 23 مارس).",
    pmaRule5to10:
      "5–10 مشجعين: حصة PMA محددة بـ4 تذاكر للمباراة — للعائلات والمجموعات من 5 إلى 10 أشخاص احجزوا معاً عبر المرحلة 3 العامة (حتى 10 تذاكر للمباراة و100 للأسرة).",
    routeMapTitle: (team, grp) => `${team} · مسار المجموعة ${grp}`,
    totalDistLabel: "مسافة الطيران بين المدن",
    hopsCountLabel: (h) => (h === 1 ? "رحلة داخلية واحدة" : `${h} رحلات داخلية`),
    matchdayBadge: (md) => `الجولة ${md}`,
    vsPrefix: (opp) => `ضد ${opp}`,
    sameCityStay: "نفس المدينة المستضيفة (0 كم)",
    rioSpShuttleNote: (km) =>
      `ملاحظة المسار: ريو ↔ ساو باولو (~${km} كم جواً / ~430 كم براً) هي المرحلة الوحيدة المناسبة بطائرة ساعة واحدة أو حافلة 6 ساعات.`,
    climateTitle: "تنبيهات طقس المدن وحقيبة الملعب",
    climateCold:
      "بورتو أليغري تنخفض إلى 10–19°م في الشتاء الجنوبي — أحضر معطفاً شتوياً دافئاً.",
    climateRain:
      "ريسيفي وسلفادور في ذروة موسم الأمطار — أحضر معطف مطر خفيفاً لأن المظلات الطويلة ممنوعة عند بوابات الملاعب.",
    climateDry:
      "برازيليا على ارتفاع 1,120 م وقد تنخفض الرطوبة عصراً دون 20% مع أمسيات باردة (15°م).",
    climateSwing: (minC, maxC) =>
      `تباين حراري: مدن مبارياتك الثلاث تتراوح بين ${minC}°م و${maxC}°م (${maxC - minC}°م فرق).`,
    climateMild:
      "شتاء برازيلي معتدل وجاف في هذه المدن (14–26°م) — يُنصح بسترة خفيفة للمباريات المسائية.",
    officialFactsTitle: "حقائق الفيفا الرسمية والدخول إلى البرازيل",
    officialFacts: [
      "تبدأ أسعار تذاكر الفئة 3 رسمياً من 30 ريالاً برازيلياً (~5$) حصرياً عبر FIFA.com/tickets دون شبابيك بيع في الملاعب.",
      "تذاكر نصف السعر (meia-entrada من 15 ريالاً) مخصصة قانوناً للمقيمين المؤهلين في البرازيل فقط (Lei nº 15.421/2026).",
      "جوازات الولايات المتحدة وكندا وأستراليا تتطلب تأشيرة إلكترونية رسمية بقيمة 80.90$ (brazil.vfsevisa.com)، بينما تدخل أوروبا وبريطانيا وتركيا واليابان بدون تأشيرة لمدة 90 يوماً.",
    ],
    stadiumLinkLabel: "دليل الملاعب الثمانية والمناخ ←",
  },
  ja: {
    eyebrow: "12月11日公式日程準拠 · ブラジル開催都市ルートマップ",
    heading: "代表チーム別・3都市移動ルート＆飛行距離・気候チェック",
    sub: "出場決定29カ国からチームを選ぶと、グループステージ公式3試合の開催都市ルート、スタジアム間の正確な直線飛行距離（km）、現地気候の注意点、FIFA購入枚数ルールを一覧できます。",
    teamLabel: "代表チームを選択（公式グループ3試合）",
    groupSlotOption: (slot, g) => `${slot} · グループ${g}`,
    partyLabel: "観戦人数（FIFAチケット上限チェック）",
    party1to4: "1〜4名",
    party5to10: "5〜10名",
    pmaRule1to4:
      "1〜4名：国別サポーター応援席（PMA枠：1試合最大4枚、1/27まで受付）とフェーズ3一般販売（3/23まで）の両方を利用できます。",
    pmaRule5to10:
      "5〜10名：PMAサポーター枠は1試合4枚が上限です。5〜10名の家族・グループは1試合10枚（1世帯100枚）まで同時購入できるフェーズ3一般販売をご利用ください。",
    routeMapTitle: (team, grp) => `${team} · グループ${grp} 開催都市ルート`,
    totalDistLabel: "都市間の直線移動距離",
    hopsCountLabel: (h) => `国内移動 ${h}回`,
    matchdayBadge: (md) => `第${md}節`,
    vsPrefix: (opp) => `対 ${opp}`,
    sameCityStay: "同一都市での連戦 (0 km)",
    rioSpShuttleNote: (km) =>
      `ルート補足：リオ ↔ サンパウロ（スタジアム間直線 約${km} km／陸路 約430 km）のみ、空路シャトル便（約1時間）のほか長距離バス（約6時間）も実用的です。`,
    climateTitle: "開催都市の気候＆スタジアム持ち物チェック",
    climateCold:
      "ポルト・アレグレは南半球の冬で10〜19°Cまで冷え込みます。防寒ジャケットが必要です。",
    climateRain:
      "レシフェとサルヴァドールは6月が雨季のピーク。長い傘はスタジアム持ち込み制限があるためレインポンチョを携帯してください。",
    climateDry:
      "ブラジリア（標高1,120m）は午後の湿度が20%未満まで下がり、夜間は15°C前後まで涼しくなります。",
    climateSwing: (minC, maxC) =>
      `寒暖差注意：3試合の開催地は${minC}°C〜${maxC}°C（気温差${maxC - minC}°C）にまたがります。`,
    climateMild:
      "これらの開催都市は穏やかで乾燥した冬（14〜26°C）です。夜間試合用に薄手の上着をご用意ください。",
    officialFactsTitle: "FIFA公式チケット規定＆ブラジル入国ルール",
    officialFacts: [
      "カテゴリー3公式最安チケットは30レアル（約$5）〜、FIFA.com/tickets限定販売です（スタジアム当日の窓口販売なし）。",
      "半額のmeia-entrada（15レアル〜）はブラジル法（Lei nº 15.421/2026）に基づくブラジル国内の学生・60歳以上・CadÚnico等の証明書保持者が対象です。",
      "日本・英国・EU・トルコ等の国籍は90日間ビザ免除。米国・カナダ・豪州籍は公式e-Visa（$80.90、brazil.vfsevisa.com）が必要です。",
    ],
    stadiumLinkLabel: "全8スタジアム＆気候一覧 →",
  },
};

function formatOpponentDisplayName(oppSim: SimTeam | undefined, lang: Lang, playoffPrefix: string): string {
  if (!oppSim) return playoffPrefix;
  if (oppSim.isPlaceholder) {
    return oppSim.name.replace("Play-Off Winner", playoffPrefix);
  }
  return wwcCountryName(oppSim.key, lang, oppSim.name);
}

export function WwcTripBudgetPlanner() {
  const { lang } = useLang();
  const pathname = usePathname();
  const routeLang = extractLangFromPathname(pathname);
  const stadiumsHref = routeLang
    ? localizedWwcHref("/womens-world-cup-2027/stadiums", routeLang)
    : "/womens-world-cup-2027/stadiums";
  const copy = COPY[lang];
  const ui = getWwcInteractiveCopy(lang);

  const [selectedTeamKey, setSelectedTeamKey] = useState<string>("brazil");
  const [groupTier, setGroupTier] = useState<GroupSizeTier>("1to4");

  const officialDraw = useMemo(() => getOfficialWwcDraw(), []);

  const sortedTeams = useMemo(() => {
    return [...WWC2027_QUALIFIED_TEAMS]
      .map((t) => ({
        ...t,
        localizedName: wwcCountryName(t.key, lang, t.name),
        official: getTeamOfficialGroup(t.key),
      }))
      .sort((a, b) => a.localizedName.localeCompare(b.localizedName, lang));
  }, [lang]);

  const activeTeam = useMemo(
    () => sortedTeams.find((t) => t.key === selectedTeamKey) ?? sortedTeams[0],
    [sortedTeams, selectedTeamKey],
  );

  const stops: ItineraryStop[] = useMemo(() => {
    const off = activeTeam?.official;
    if (!off) return [];
    const groupObj = officialDraw.groups.find((g) => g.group === off.group);
    if (!groupObj) return [];
    const teamSlotIdx = groupObj.teams.findIndex((t) => t.key === activeTeam.key);
    if (teamSlotIdx < 0) return [];

    const teamFixtures = WWC2027_GROUP_FIXTURES.filter(
      (fx) =>
        fx.group === off.group &&
        (fx.homeSlot === teamSlotIdx || fx.awaySlot === teamSlotIdx),
    ).sort((a, b) => a.dateIso.localeCompare(b.dateIso));

    return teamFixtures.map((fx, idx) => {
      const oppSlot = fx.homeSlot === teamSlotIdx ? fx.awaySlot : fx.homeSlot;
      const oppSim = groupObj.teams[oppSlot];
      const oppName = formatOpponentDisplayName(oppSim, lang, ui.simPlayoffWinnerPrefix);
      const stadium =
        WWC2027_STADIUMS.find((s) => s.city === fx.lockedVenueCity) ?? WWC2027_STADIUMS[0];
      return {
        matchdayNum: ((idx + 1) as 1 | 2 | 3),
        dateIso: fx.dateIso,
        kickoffBrt: fx.kickoffBrt,
        opponentName: oppName,
        opponentCode: oppSim?.code ?? undefined,
        stadium,
        matchNumber: fx.matchNumber,
      };
    });
  }, [activeTeam, officialDraw, lang, ui.simPlayoffWinnerPrefix]);

  const legs = useMemo(() => {
    const list: {
      from: WwcStadium;
      to: WwcStadium;
      km: number;
      duration: string;
      isRioSp: boolean;
    }[] = [];
    for (let i = 0; i < stops.length - 1; i++) {
      const from = stops[i].stadium;
      const to = stops[i + 1].stadium;
      const km =
        from.slug === to.slug ? 0 : haversineKm(from.lat, from.lon, to.lat, to.lon);
      const isRioSp =
        (from.city === "Rio de Janeiro" && to.city === "São Paulo") ||
        (from.city === "São Paulo" && to.city === "Rio de Janeiro");
      list.push({
        from,
        to,
        km,
        duration: formatFlightDuration(km, lang),
        isRioSp,
      });
    }
    return list;
  }, [stops, lang]);

  const totalKm = legs.reduce((s, l) => s + l.km, 0);
  const nonZeroHops = legs.filter((l) => l.km > 0).length;
  const rioSpLeg = legs.find((l) => l.isRioSp);

  const climateNotes = useMemo(() => {
    const notes: string[] = [];
    const slugs = new Set(stops.map((s) => s.stadium.slug));
    const minLow = Math.min(...stops.map((s) => s.stadium.avgLowC));
    const maxHigh = Math.max(...stops.map((s) => s.stadium.avgHighC));

    if (maxHigh - minLow >= 15) {
      notes.push(copy.climateSwing(minLow, maxHigh));
    }
    if (slugs.has("beira-rio-porto-alegre")) {
      notes.push(copy.climateCold);
    }
    if (
      slugs.has("arena-de-pernambuco-recife") ||
      slugs.has("arena-fonte-nova-salvador")
    ) {
      notes.push(copy.climateRain);
    }
    if (slugs.has("mane-garrincha-brasilia")) {
      notes.push(copy.climateDry);
    }
    if (notes.length === 0) {
      notes.push(copy.climateMild);
    }
    return notes;
  }, [stops, copy]);

  return (
    <section
      id="trip-planner"
      aria-labelledby="wwc-trip-planner-heading"
      className="mt-9 scroll-mt-28 overflow-hidden rounded-2xl border border-lineStrong border-t-2 border-t-accent bg-surface"
    >
      {/* Header + Compact 2-Control Bar */}
      <div className="border-b border-line bg-surfaceRaised px-5 py-5 sm:px-6">
        <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
          {copy.eyebrow}
        </p>
        <h2
          id="wwc-trip-planner-heading"
          className="mt-1.5 font-heading text-2xl font-black uppercase tracking-wide text-ink sm:text-3xl"
        >
          {copy.heading}
        </h2>
        <p className="mt-1.5 max-w-[76ch] text-xs leading-[1.6] text-muted sm:text-sm">
          {copy.sub}
        </p>

        <div className="mt-4 grid gap-4 pt-1 md:grid-cols-12 md:items-end">
          {/* Team Selector */}
          <div className="md:col-span-7">
            <label
              htmlFor="trip-team-select"
              className="block font-heading text-[11px] font-extrabold uppercase tracking-wider text-muted"
            >
              {copy.teamLabel}
            </label>
            <div className="mt-1.5 flex items-center gap-2.5">
              <div className="flex h-10 w-12 shrink-0 items-center justify-center rounded-lg border border-line bg-surface">
                <Flag
                  code={activeTeam.code}
                  name={activeTeam.localizedName}
                  width={28}
                  height={19}
                />
              </div>
              <select
                id="trip-team-select"
                value={selectedTeamKey}
                onChange={(e) => setSelectedTeamKey(e.target.value)}
                className="h-10 w-full rounded-lg border border-lineStrong bg-surface px-3 text-sm font-bold text-ink focus:border-accent focus:outline-none"
              >
                {sortedTeams.map((t) => (
                  <option key={t.key} value={t.key}>
                    {t.localizedName}{" "}
                    {t.official
                      ? `(${copy.groupSlotOption(t.official.slot, t.official.group)})`
                      : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 2-Button Party Size Quota Toggle */}
          <div className="md:col-span-5">
            <span className="block font-heading text-[11px] font-extrabold uppercase tracking-wider text-muted">
              {copy.partyLabel}
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                aria-pressed={groupTier === "1to4"}
                onClick={() => setGroupTier("1to4")}
                className={`h-10 rounded-lg border px-3 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
                  groupTier === "1to4"
                    ? "border-accent bg-accent text-onAccent"
                    : "border-lineStrong bg-surface text-muted hover:text-ink"
                }`}
              >
                {copy.party1to4}
              </button>
              <button
                type="button"
                aria-pressed={groupTier === "5to10"}
                onClick={() => setGroupTier("5to10")}
                className={`h-10 rounded-lg border px-3 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
                  groupTier === "5to10"
                    ? "border-accent bg-accent text-onAccent"
                    : "border-lineStrong bg-surface text-muted hover:text-ink"
                }`}
              >
                {copy.party5to10}
              </button>
            </div>
          </div>
        </div>

        {/* FIFA Ticket Quota Rule Callout */}
        <div
          className={`mt-3.5 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
            groupTier === "5to10"
              ? "border-accent/45 bg-accent/10 text-ink"
              : "border-emerald-500/35 bg-emerald-500/10 text-ink"
          }`}
        >
          <span
            className={`font-heading font-extrabold uppercase tracking-wide ${
              groupTier === "5to10" ? "text-accentText" : "text-emerald-400"
            }`}
          >
            {groupTier === "5to10" ? "★ " : "✓ "}
          </span>
          {groupTier === "5to10" ? copy.pmaRule5to10 : copy.pmaRule1to4}
        </div>
      </div>

      {/* Main Content: Left = Vector Brazil Map + 3 Official Group Stops | Right = Verified Climate & Entry Facts */}
      <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-12">
        {/* Left 7 Cols: Vector Brazil Host Map + 3 Official Group Matches */}
        <div className="space-y-3.5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Flag
                code={activeTeam.code}
                name={activeTeam.localizedName}
                width={24}
                height={16}
              />
              <h3 className="font-heading text-base font-black uppercase tracking-wide text-ink sm:text-lg">
                {copy.routeMapTitle(
                  activeTeam.localizedName,
                  activeTeam.official?.group ?? "A",
                )}
              </h3>
            </div>
            <div className="rounded-lg border border-lineStrong bg-surfaceRaised px-3 py-1">
              <span className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
                {copy.totalDistLabel}:{" "}
              </span>
              <span className="font-heading text-xs font-black text-ink tabular-nums">
                <span dir="ltr" className="inline-block">
                  {totalKm.toLocaleString("en-US")} km
                </span>{" "}
                · {copy.hopsCountLabel(nonZeroHops)}
              </span>
            </div>
          </div>

          <div className="grid gap-4 rounded-xl border border-line bg-surfaceRaised/60 p-4 sm:grid-cols-[215px_1fr] sm:items-center">
            {/* High-Contrast Cartographic SVG Map */}
            <div className="mx-auto w-full max-w-[225px] overflow-hidden rounded-lg border border-lineStrong">
              <svg
                viewBox="0 0 320 296"
                role="img"
                aria-label={`${activeTeam.localizedName} — ${copy.heading}`}
                className="block h-auto w-full"
              >
                <rect width="320" height="296" fill="#0b1526" />
                <path
                  d="M62 32 L176 26 L252 72 L242 142 L208 205 L150 272 L98 255 L58 184 L44 106 Z"
                  fill="#16263f"
                  stroke="#334155"
                  strokeWidth="1.5"
                />
                {WWC2027_STADIUMS.map((st) => {
                  const pt = projectBrazilPoint(st.lat, st.lon);
                  const isVisited = stops.some((s) => s.stadium.slug === st.slug);
                  return (
                    <g key={st.slug}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isVisited ? 5.5 : 3.2}
                        fill={isVisited ? "#34d399" : "#64748b"}
                        fillOpacity={isVisited ? 1 : 0.7}
                      />
                      {!isVisited ? (
                        <text
                          x={pt.x - 6}
                          y={pt.y + 3}
                          textAnchor="end"
                          fill="#94a3b8"
                          fontSize="8.5"
                          fontWeight="700"
                        >
                          {st.state}
                        </text>
                      ) : null}
                    </g>
                  );
                })}

                {legs.map((leg, idx) => {
                  if (leg.km === 0) return null;
                  const p1 = projectBrazilPoint(leg.from.lat, leg.from.lon);
                  const p2 = projectBrazilPoint(leg.to.lat, leg.to.lon);
                  const midX = (p1.x + p2.x) / 2 - 14;
                  const midY = (p1.y + p2.y) / 2 - 10;
                  return (
                    <g key={`${leg.from.slug}-${leg.to.slug}-${idx}`}>
                      <path
                        d={`M ${p1.x} ${p1.y} Q ${midX} ${midY} ${p2.x} ${p2.y}`}
                        fill="none"
                        stroke={idx === 0 ? "#fb7185" : "#fbbf24"}
                        strokeWidth="2.4"
                        strokeDasharray="5 3"
                      />
                    </g>
                  );
                })}

                {Array.from(
                  stops.reduce((acc, stop, idx) => {
                    const existing = acc.get(stop.stadium.slug);
                    if (existing) {
                      existing.nums.push(idx + 1);
                    } else {
                      acc.set(stop.stadium.slug, {
                        stadium: stop.stadium,
                        nums: [idx + 1],
                      });
                    }
                    return acc;
                  }, new Map<string, { stadium: WwcStadium; nums: number[] }>()),
                ).map(([slug, group]) => {
                  const pt = projectBrazilPoint(group.stadium.lat, group.stadium.lon);
                  const badgeText = group.nums.join("·");
                  const isMulti = group.nums.length > 1;
                  const pillW = isMulti ? 26 : 19;
                  const meta = MAP_CITY_SHORT[group.stadium.city] ?? {
                    label: group.stadium.city,
                    side: "right" as const,
                  };
                  const labelX =
                    meta.side === "left"
                      ? pt.x - pillW / 2 - 5
                      : meta.side === "right"
                        ? pt.x + pillW / 2 + 5
                        : pt.x;
                  const labelY = meta.side === "top" ? pt.y - 13 : pt.y + 3.2;
                  const labelAnchor =
                    meta.side === "left"
                      ? "end"
                      : meta.side === "right"
                        ? "start"
                        : "middle";
                  return (
                    <g key={slug}>
                      <rect
                        x={pt.x - pillW / 2}
                        y={pt.y - 9.5}
                        width={pillW}
                        height={19}
                        rx={9.5}
                        fill="#e11d48"
                        stroke="#fde047"
                        strokeWidth="1.6"
                      />
                      <text
                        x={pt.x}
                        y={pt.y + 3.3}
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="9.2"
                        fontWeight="900"
                      >
                        {badgeText}
                      </text>
                      <text
                        x={labelX}
                        y={labelY}
                        textAnchor={labelAnchor}
                        fill="#f8fafc"
                        fontSize="9.5"
                        fontWeight="800"
                      >
                        {meta.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* 3 Official Group Matches + Flight Hops */}
            <ol className="space-y-2.5">
              {stops.map((st, idx) => {
                const nextLeg = legs[idx];
                const localCity = localizeBrazilCity(st.stadium.city, lang);
                return (
                  <li key={st.matchNumber} className="space-y-2">
                    <div className="rounded-lg border border-line bg-surface p-3">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="rounded bg-accent/15 px-1.5 py-0.5 font-heading text-[10px] font-extrabold uppercase tracking-wider text-accentText tabular-nums">
                          {copy.matchdayBadge(st.matchdayNum)} ·{" "}
                          <span dir="ltr" className="inline-block">
                            #{st.matchNumber}
                          </span>{" "}
                          · {formatScheduleDate(st.dateIso, undefined, lang)}{" "}
                          <span dir="ltr" className="inline-block">
                            ({st.kickoffBrt} BRT)
                          </span>
                        </span>
                        <span
                          dir="ltr"
                          className="rounded border border-line bg-surfaceRaised px-1.5 py-0.5 font-heading text-[10px] font-bold text-muted tabular-nums"
                        >
                          {st.stadium.avgLowC}–{st.stadium.avgHighC}°C
                        </span>
                      </div>

                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <span className="flex min-w-0 items-center gap-1.5 font-heading text-xs font-extrabold uppercase text-ink">
                          {st.opponentCode ? (
                            <Flag
                              code={st.opponentCode}
                              name={st.opponentName}
                              width={18}
                              height={12}
                            />
                          ) : null}
                          <span className="truncate">{copy.vsPrefix(st.opponentName)}</span>
                        </span>
                        <Link
                          href={`${stadiumsHref}#${st.stadium.slug}`}
                          className="shrink-0 font-heading text-[11px] font-bold text-accentText hover:underline"
                        >
                          {localCity} →
                        </Link>
                      </div>
                    </div>

                    {nextLeg ? (
                      <div className="flex items-center justify-between rounded-md border border-dashed border-lineStrong bg-canvas/40 px-3 py-1.5 text-[11px] text-muted">
                        <span className="font-semibold">
                          ✈ {localizeBrazilCity(nextLeg.from.city, lang)} →{" "}
                          {localizeBrazilCity(nextLeg.to.city, lang)}
                        </span>
                        <span className="font-heading font-extrabold text-ink tabular-nums">
                          {nextLeg.km === 0 ? (
                            copy.sameCityStay
                          ) : (
                            <>
                              <span dir="ltr" className="inline-block">
                                {nextLeg.km.toLocaleString("en-US")} km
                              </span>{" "}
                              · ~{nextLeg.duration}
                            </>
                          )}
                        </span>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </div>

          {rioSpLeg ? (
            <p className="text-xs leading-relaxed text-muted">
              {copy.rioSpShuttleNote(rioSpLeg.km)}
            </p>
          ) : null}
        </div>

        {/* Right 5 Cols: Verified Weather Packing Advisory + Official FIFA Price & Visa Facts */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div className="rounded-xl border border-line bg-surfaceRaised p-4">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-heading text-xs font-extrabold uppercase tracking-wider text-ink">
                {copy.climateTitle}
              </h4>
              <Link
                href={`${stadiumsHref}#climate-matrix`}
                className="font-heading text-[11px] font-bold uppercase tracking-wider text-accentText hover:underline"
              >
                {copy.stadiumLinkLabel}
              </Link>
            </div>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-muted">
              {climateNotes.map((note) => (
                <li key={note} className="flex items-start gap-2">
                  <span className="wwc-emerald-text font-bold" aria-hidden="true">
                    •
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-lineStrong bg-surfaceRaised p-4">
            <h4 className="font-heading text-xs font-extrabold uppercase tracking-wider text-ink">
              {copy.officialFactsTitle}
            </h4>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-muted">
              {copy.officialFacts.map((fact) => (
                <li key={fact} className="flex items-start gap-2">
                  <span className="text-accentText font-bold" aria-hidden="true">
                    ✓
                  </span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { Lang } from "@/lib/i18n";
import type { WwcFaqItem } from "@/components/wwc2027/WwcHubView";

export interface TicketSalesPhase {
  id: string;
  phase: string;
  timing: string;
  access: string;
  details: string;
  status: "completed" | "next" | "upcoming";
}

export interface TravelHighlight {
  id: string;
  title: string;
  badge: string;
  body: string;
}

export interface WwcTicketsCopy {
  eyebrow: string;
  h1: string;
  lead: string;
  officialBannerLabel: string;
  officialBannerText: string;
  officialPortalCta: string;
  phasesHeading: string;
  phasesLead: string;
  phasesTableCaption: string;
  colPhase: string;
  colTiming: string;
  colAccess: string;
  colDetails: string;
  statusCompleted: string;
  statusNext: string;
  statusUpcoming: string;
  phases: TicketSalesPhase[];
  pricingNote: string;
  rulesHeading: string;
  rules: { title: string; body: string }[];
  travelHeading: string;
  travelLead: string;
  travelCards: TravelHighlight[];
  ctaDraw: string;
  ctaStadiums: string;
  ctaTeams: string;
  faqHeading: string;
  faqs: WwcFaqItem[];
}

const EN: WwcTicketsCopy = {
  eyebrow: "2027 FIFA Women's World Cup · Official Tickets, e-Visa & Travel Guide",
  h1: "2027 Women's World Cup Tickets & Brazil Travel Guide",
  lead:
    "Official tickets for Brazil 2027 (June 24 – July 25, 2027) are sold exclusively at FIFA.com/tickets. Total tournament sales surpassed 1 million+ to reach 1,097,053 seats across Phase 1 (596,521 sold across 111 countries), the Exclusive Visa Presale (400,000+ in the first 9 hours on Dec 14), and Official Hospitality (top buyer nations: Brazil, USA, UK, Mexico, and France). Phase 3 General Public Sales (Dec 21, 2026 – Mar 23, 2027) and PMA Supporter Tickets (Dec 21 – Jan 27, 2027) are OPEN NOW from BRL 30 (~$5).",
  officialBannerLabel: "Open Now · Phase 3 General Sale & PMA Tickets (1,097,053 Sold)",
  officialBannerText:
    "WorldCupMatchDay is an independent editorial guide and does not sell tickets. After 1,097,053 seats sold (including 400,000+ in the first 9 hours of the Visa Presale, where Maracanã Opener & Final quotas sold out in 70 minutes), Phase 3 General Public Sales opened Dec 21 at 10:00 BRT (14:00 CET) with additional inventory across all 64 matches for all payment cards (18+, max 10/match, 100/household). PMA Supporter Tickets for qualified teams run Dec 21 – Jan 27, 2027; Official Hospitality is live on FIFA.com/hospitality.",
  officialPortalCta: "Visit FIFA.com/tickets ↗",
  phasesHeading: "Official FIFA Ticket Sales Phases & BRL 30 Pricing",
  phasesLead:
    "Phase 1 multi-match packages closed Dec 8 with 596,521 tickets sold (518,333 in 24 hours; Brazil Team Pass sold out in 90 minutes). The Dec 14–21 Exclusive Visa Presale added 400,000+ opening-day sales to push overall tournament sales past 1M+ to 1,097,053 seats. Now open: Phase 3 General Public Sales (Dec 21, 2026 – Mar 23, 2027) and PMA Supporter Tickets (Dec 21, 2026 – Jan 27, 2027). FIFA lists the 5 most sought-after knockout fixtures as the Rio Maracanã Quarter-Final, Semi-Final, and Final, Belo Horizonte Mineirão Quarter-Final, and Fortaleza Arena Castelão Round of 16.",
  phasesTableCaption: "2027 FIFA Women's World Cup Official Ticket Sales Calendar",
  colPhase: "Sales Phase",
  colTiming: "Official Window",
  colAccess: "Eligibility & Format",
  colDetails: "Matches & Price Highlights",
  statusCompleted: "Completed",
  statusNext: "Open Now",
  statusUpcoming: "Upcoming Phase",
  phases: [
    {
      id: "packages",
      phase: "Phase 1 — Multi-Match Packages",
      timing: "Dec 1 – Dec 8, 2026",
      access: "First-come, first-served on FIFA.com/tickets",
      details:
        "596,521 tickets sold across 111 countries. Brazil Team Pass (from BRL 205 / ~$36 for Jun 24 Rio, Jun 29 São Paulo, Jul 4 Brasília) sold out in 90 minutes; Arena Pass saved up to 27%.",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "Phase 2 — Exclusive Visa Presale (All 64 Matches)",
      timing: "Dec 14 (10:00 BRT) – Dec 21, 2026 (06:00 BRT / 10:00 CET)",
      access: "Qualifying Visa cards (+ PIX in Brazil) · Closed Dec 21",
      details:
        "400,000+ tickets sold in the first 9 hours, lifting cumulative tournament sales (with Phase 1 & Hospitality) past 1M+ to 1,097,053 seats. Initial Maracanã Opener & Final Visa allocations sold out in 70 minutes before Phase 3 restocks.",
      status: "completed",
    },
    {
      id: "general-public",
      phase: "Phase 3 — General Public Sales (Individual Tickets)",
      timing: "Dec 21, 2026 (10:00 BRT / 14:00 CET) – Mar 23, 2027 (10:00 BRT)",
      access: "All fans & accepted payment methods (Visa, Mastercard, PIX in BR)",
      details:
        "Open now with additional inventory across all 64 matches, including the Jun 24 Maracanã Opener and Jul 25 Final (Categories 1–3 from BRL 30 / ~$5, meia-entrada BRL 15+; max 10/match, 100/household). Top 5 knockout demand: Rio QF/SF/Final, Belo Horizonte QF & Fortaleza R16.",
      status: "next",
    },
    {
      id: "pma-supporters",
      phase: "PMA Supporter Tickets (National Team Sections)",
      timing: "Dec 21, 2026 (10:00 BRT) – Jan 27, 2027 (10:00 BRT / 14:00 CET)",
      access: "Fans of the 29 qualified teams · FIFA.com/tickets ('PMA Supporter Tickets' card)",
      details:
        "Group-stage seats grouped together with fans of the same nation (Categories 1–3; capped at 4 tickets/match per supporter — families or groups of 5–10 should book via Phase 3 General Public Sales' 10-ticket/match allowance). Knockout supporter tickets release only as teams qualify; the final 3 play-off winners enter a dedicated Last Qualifiers Sales Phase.",
      status: "next",
    },
    {
      id: "last-minute",
      phase: "Phase 4 — Last Qualifiers, Last-Minute & Official Resale",
      timing: "Spring 2027 through July 25, 2027",
      access: "FIFA.com/tickets & FIFA Official Resale Platform",
      details:
        "Dedicated Last Qualifiers Sales Phase for the 3 Feb 26 Rabat play-off winners, final seat releases, and verified face-value fan-to-fan mobile ticket transfers right up to matchdays.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "Official 2027 Women's World Cup ticket prices verified by FIFA: selected Category 3 single-match tickets start at BRL 30 (~USD 5), with half-price meia-entrada (from BRL 15) guaranteed to eligible Brazilian students, seniors (60+), CadÚnico low-income youth, and fans with disabilities under Brazil's General World Cup Law (Lei nº 15.421/2026). PIX is accepted for Brazilian buyers on FIFA.com/tickets.",
  rulesHeading: "5 Strict FIFA Ticketing & Mobile App Rules",
  rules: [
    {
      title: "Free FIFA ID, 18+ buyer rule & 10/100 ticket limits:",
      body: "Ticket purchasers must be at least 18 years old and hold a registered FIFA ID at FIFA.com/tickets. Official FIFA limits cap orders at up to 10 tickets per match and a maximum of 100 tickets in total per household address.",
    },
    {
      title: "Mobile-only entry — no printed tickets, PDFs, or screenshots:",
      body: "Paper printouts, PDF files, and phone screenshots will NOT be accepted at stadium turnstiles. All tickets are delivered via the official FIFA Women's World Cup Tickets mobile app (launching no earlier than late April 2027; app holders must be 16+, and dynamic QR codes activate hours before gates open).",
    },
    {
      title: "No walk-up box-office sales at stadiums:",
      body: "FIFA does not operate physical ticket booths at the 8 host arenas during the tournament; every purchase and guest transfer happens digitally.",
    },
    {
      title: "Phase 1–2 Completed, Phase 3 & PMA Open Now + Hospitality:",
      body: "Phase 1 multi-match packages (closed Dec 8) and the Exclusive Visa Presale (closed Dec 21) are complete with 1,097,053 total seats sold. Now open: Phase 3 General Public Sales (Dec 21, 2026 – Mar 23, 2027), PMA Supporter Tickets (Dec 21 – Jan 27, 2027), and Official Hospitality at FIFA.com/hospitality.",
    },
    {
      title: "Use only FIFA's Official Resale Platform:",
      body: "Avoid unauthorized secondary ticket brokers; invalid transfers outside the official FIFA app risk automatic barcode cancellation.",
    },
  ],
  travelHeading: "Brazil e-Visa, Weather Traps, Flights & BRL Travel Guide",
  travelLead:
    "Everything visiting supporters need to plan a June 24 – July 25, 2027 trip across Brazil: U.S./Canadian/Australian e-Visa rules, Northeast rain vs. Southern winter cold, domestic flight hubs, and Brazilian Real (BRL) payments.",
  travelCards: [
    {
      id: "evisa-entry",
      title: "Brazil $80.90 e-Visa (US, Canada, Australia) vs. Visa-Free",
      badge: "Passport & Entry",
      body: "Since April 10, 2025, citizens of the United States, Canada, and Australia require an approved Brazil e-Visa application (electronic visa, US$80.90, applied online exclusively via the official VFS portal brazil.vfsevisa.com; valid 10 years for US passports and 5 years for Canada/Australia, up to 90 days/year). FIFA confirms you do NOT need a match ticket to apply — submit ~2 months early and avoid third-party markup sites. Citizens of the UK, European Union, Mercosur, Japan, and Turkey enter Brazil visa-free for up to 90 days.",
    },
    {
      id: "brl-currency",
      title: "Currency: Brazilian Real to USD (BRL / R$) & Terminal Tip",
      badge: "Payments & Cards",
      body: "Brazil's currency is the Brazilian Real (BRL, symbol R$). Check the live Brazilian Real to USD rate before budgeting matchday costs. Contactless Visa and Mastercard cards (plus Apple Pay and Google Pay) are accepted nearly everywhere across all 8 host cities, from hotels and Uber/99 rides to stadium kiosks. Always choose 'Charge in BRL' on POS terminals to avoid 4–7% dynamic conversion markups, and carry small R$ notes for beach or street stalls.",
    },
    {
      id: "pix-note",
      title: "No CPF Needed: Pix vs. Zero-FX Cards & Safe ATMs",
      badge: "Money Safety",
      body: "Locals pay everywhere with Pix instant transfers, which require a Brazilian bank account and CPF tax ID. Foreign supporters do not need a CPF or Pix — bring two no-foreign-fee cards (keep one backup locked at your hotel) and withdraw cash only from ATMs inside airports, shopping malls, or bank lobbies.",
    },
    {
      id: "winter-packing",
      title: "June–July Climate: Northeast Rain Season vs. 10°C South",
      badge: "Packing & Weather",
      body: "June–July is Brazilian winter, creating sharp regional contrasts. Recife and Salvador are warm (27–28°C) during their peak Atlantic rainy season (18–23 rainy days in June — pack a rain jacket or poncho, as long umbrellas are restricted inside stadium bowls). Fortaleza is hot and breezier (24–31°C), Rio (20–26°C) and São Paulo (14–23°C) are mild and dry, Brasília (1,120m) drops below 20% afternoon humidity with crisp 15°C nights, and Porto Alegre hits genuine 10–19°C (50°F) winter cold.",
    },
    {
      id: "flights-timezone",
      title: "1–2 Base Cities, Domestic Flights & Single Time Zone (BRT)",
      badge: "Flights & Routes",
      body: "All 8 host cities share Brasília Time (BRT, UTC-3) with no daylight saving shifts. Because Fortaleza to Porto Alegre spans 3,193 km (~4.5h flight), pick 1–2 regional base cities rather than crisscrossing the continent. GOL, LATAM, and Azul connect all venues via São Paulo (GRU/CGH), Rio (GIG/SDU), and Brasília (BSB). Only Rio ↔ São Paulo (~430 km) is practical overland (6h executive coach or 1h Ponte Aérea shuttle flight).",
    },
    {
      id: "matchday-safety",
      title: "Stadium Metro Links, Rideshares & Tourist Police (DEAT)",
      badge: "Matchday Transit",
      body: "Rail and metro lines drop fans directly at Maracanã (Rio Line 2 & SuperVia), Arena Itaquera (São Paulo Line 3-Red & CPTM Line 11 Coral Express), Fonte Nova (Salvador Metro), and Arena de Pernambuco (Recife Metro + shuttle). Keep phones pocketed curbside when boarding Uber or 99 at designated stadium pickup zones, and note that specialized Tourist Support Police (DEAT) operate across host capitals.",
    },
  ],
  ctaDraw: "All 64 Matches, Groups & Kickoff Times",
  ctaStadiums: "8 Stadiums & Climate Matrix",
  ctaTeams: "Qualified Teams (29/32)",
  faqHeading: "2027 Tickets, Brazil e-Visa & Travel FAQ",
  faqs: [
    {
      q: "How much are 2027 FIFA Women's World Cup tickets, Final tickets, and PMA Supporter Tickets?",
      a: "Selected Category 3 single-match tickets start at BRL 30 (~USD 5), with half-price meia-entrada from BRL 15 for eligible Brazilian residents. Following 1,097,053 total seats sold (and the Dec 14–21 Exclusive Visa Presale closing at 06:00 BRT), Phase 3 General Public Sales opened Dec 21 (10:00 BRT) through Mar 23, 2027 for all payment cards with fresh inventory across all 64 matches — including the Jun 24 Maracanã Opener and Jul 25 Final (max 10/match, 100/household). PMA Supporter Tickets (national team group-stage sections, Categories 1–3) also run Dec 21 – Jan 27, 2027 on FIFA.com/tickets.",
    },
    {
      q: "Do U.S., Canadian, Australian, UK, or European fans need a visa for Brazil in 2027?",
      a: "Citizens of the United States, Canada, and Australia require an online Brazil e-Visa (US$80.90 via the official portal brazil.vfsevisa.com, enforced since April 10, 2025). FIFA confirms you do not need a match ticket to apply, and processing typically takes 5–10 business days. Citizens of the UK, European Union, Mercosur, Japan, and Turkey enter Brazil visa-free for tourist stays up to 90 days.",
    },
    {
      q: "Are printed tickets, PDFs, or screenshots accepted at Brazil 2027 stadiums?",
      a: "No. FIFA confirmed that paper printouts, PDFs, and phone screenshots will not be accepted at stadium gates. All tickets are delivered through the official FIFA Women's World Cup Tickets mobile app (releasing no earlier than late April 2027; app users must be 16+, buyers 18+), featuring a dynamic QR code that activates hours before gates open.",
    },
    {
      q: "What is the weather like across Brazil's 8 host cities in June and July?",
      a: "June and July fall in Brazil's winter. Recife and Salvador are warm (27–28°C) but in peak rainy season (pack a waterproof poncho rather than a stadium-restricted umbrella). Fortaleza is hot (24–31°C), Rio de Janeiro (20–26°C) and São Paulo (14–23°C) are mild and dry, Brasília (1,120m) has very dry air and cool 15°C evenings, and Porto Alegre in the far south drops to 10–19°C (50°F), requiring a warm winter jacket.",
    },
    {
      q: "How should fans plan domestic flights between host cities in Brazil?",
      a: "All 8 host cities operate on Brasília Time (BRT, UTC-3), but distances reach 3,193 km (~4.5 hours by air) from Fortaleza to Porto Alegre. Use the confirmed December 11 MAM Rio 64-match schedule before booking domestic flights on GOL, LATAM, or Azul, and anchor your trip in 1–2 regional base cities. Only Rio de Janeiro to São Paulo (~430 km) is practical by 6-hour coach or 1-hour shuttle flight.",
    },
    {
      q: "Do international visitors need a CPF or Pix to pay in Brazil?",
      a: "No. While Brazilian residents use Pix (which requires a local CPF tax ID), international fans can pay almost everywhere with contactless Visa, Mastercard, Apple Pay, or Google Pay. Always choose 'Charge in BRL' on card machines to avoid dynamic currency conversion fees, and use ATMs inside airports or shopping malls.",
    },
    {
      q: "What 2027 Women's World Cup ticket packages exist and where does Brazil play?",
      a: "Phase 1 multi-match packages (Team Pass from BRL 205, Arena Pass up to 27% savings) closed Dec 8, while Official FIFA Hospitality packages remain live alongside Phase 3 General Public Sales (Dec 21 – Mar 23, 2027, from BRL 30) and PMA Supporter Tickets (Dec 21 – Jan 27, 2027). Following the December 11 Final Draw, host Brazil (A1) plays New Zealand on June 24 at Maracanã (Rio), North Korea on June 29 at Arena Itaquera (São Paulo), and Play-Off Path 1 on July 4 at Mané Garrincha (Brasília).",
    },
  ],
};

const TR: WwcTicketsCopy = {
  eyebrow: "2027 FIFA Kadınlar Dünya Kupası · Bilet, Vize ve Brezilya Rehberi",
  h1: "2027 Kadınlar Dünya Kupası Biletleri ve Brezilya Seyahat Rehberi",
  lead:
    "Brezilya 2027 (24 Haziran – 25 Temmuz 2027) resmi biletleri yalnızca FIFA.com/tickets üzerinden satılıyor. 1. Aşama (596.521 bilet / 111 ülke), Visa Ön Satışı (ilk 9 saatte 400.000+ bilet) ve Resmi Hospitality ile toplam satış 1 Milyon+ barajını aşarak resmen 1.097.053 koltuğa ulaştı (ilk 5 alıcı ülke: Brezilya, ABD, Birleşik Krallık, Meksika, Fransa). 21 Aralık itibarıyla 3. Aşama Genel Satış (23 Mart 2027'ye kadar) ve PMA Milli Takım Taraftar Biletleri (27 Ocak 2027'ye kadar) ŞU AN AÇIK.",
  officialBannerLabel: "Şu An Açık · 3. Aşama Genel Satış & PMA (1.097.053 Bilet Satıldı)",
  officialBannerText:
    "WorldCupMatchDay bağımsız bir rehberdir ve bilet satışı yapmaz. Toplam 1.097.053 bilet satışı sonrasında (Visa Ön Satışı 70 dakikada Açılış ve Final kotasını tüketti), 21 Aralık TSİ 16:00 (10:00 BRT) itibarıyla tüm kartlara açık 3. Aşama Genel Satış ve 64 maç için ek bilet stokları açıldı (18+ alıcı, maç başı 10 / hane başı 100 bilet). PMA Taraftar Biletleri 27 Ocak 2027'ye kadar açık; Resmi Hospitality için FIFA.com/hospitality kullanılabilir.",
  officialPortalCta: "FIFA.com/tickets'a Git ↗",
  phasesHeading: "Resmi FIFA Bilet Satış Takvimi ve R$ 30 Başlangıç Fiyatı",
  phasesLead:
    "1. Aşamada 596.521 bilet satıldı (ilk 24 saatte 518.333 bilet; Brezilya paketi 90 dakikada bitti). 14–21 Aralık Özel Visa Ön Satışı'nın ilk 9 saatinde 400.000+ bilet daha satılarak turnuva toplamı 1M+ eşiğini geçti ve resmen 1.097.053 koltuğa ulaştı. Şu an 3. Aşama Genel Satış (23 Mart'a kadar) ve PMA Taraftar Biletleri (27 Ocak'a kadar) açık. FIFA'ya göre en çok talep gören 5 eleme maçı: Rio Maracanã Çeyrek Final, Yarı Final ve Final, Belo Horizonte Mineirão Çeyrek Final ve Fortaleza Castelão Son 16.",
  phasesTableCaption: "2027 FIFA Kadınlar Dünya Kupası Resmi Bilet Satış Takvimi",
  colPhase: "Satış Aşaması",
  colTiming: "Resmi Tarih / Saat",
  colAccess: "Katılım ve Yöntem",
  colDetails: "Kapsam ve Fiyat Özeti",
  statusCompleted: "Tamamlandı",
  statusNext: "Şu An Açık",
  statusUpcoming: "Sonraki Aşama",
  phases: [
    {
      id: "packages",
      phase: "1. Aşama — Çoklu Maç Paketleri",
      timing: "1 – 8 Aralık 2026",
      access: "FIFA.com/tickets üzerinden ilk gelen alır",
      details:
        "111 ülkeden 596.521 bilet satıldı. Ev sahibi Brezilya'nın 3 grup maçını (24 Haz Rio, 29 Haz São Paulo, 4 Tem Brasília; R$ 205'ten başlayan) kapsayan paket 90 dakikada tükendi.",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "2. Aşama — Özel Visa Ön Satışı (64 Maçın Tamamı)",
      timing: "14 Aralık (10:00 BRT) – 21 Aralık 2026 (06:00 BRT / TSİ 12:00)",
      access: "Geçerli Visa kartları (+ PIX) · 21 Ara kapandı",
      details:
        "İlk 9 saatte 400.000+ bilet satılarak 1M+ barajıyla birlikte toplam satış 1.097.053 koltuğa ulaştı; Maracanã Açılış ve Final Visa kotası 70 dakikada tükendi.",
      status: "completed",
    },
    {
      id: "general-public",
      phase: "3. Aşama — Genel Satış Dönemi (Tek Maç)",
      timing: "21 Aralık 2026 (TSİ 16:00 / 10:00 BRT) – 23 Mart 2027 (10:00 BRT)",
      access: "Tüm taraftarlara ve ödeme yöntemlerine (Visa/Mastercard/PIX) açık",
      details:
        "Maracanã Açılış ve Final dahil 64 maçın tamamında ek bilet stokları tüm kartlara açık (Kat. 1–3, R$ 30 / ~5 $ başlangıçlı, meia-entrada R$ 15+; maç başı 10 / hane başı 100). En yoğun 5 eleme: Rio ÇF/YF/Final, Belo Horizonte ÇF ve Fortaleza Son 16.",
      status: "next",
    },
    {
      id: "pma-supporters",
      phase: "PMA Taraftar Biletleri (Milli Takım Tribünü)",
      timing: "21 Aralık 2026 (10:00 BRT) – 27 Ocak 2027 (10:00 BRT / TSİ 16:00)",
      access: "Kesinleşen 29 ülke taraftarları · FIFA.com/tickets ('PMA Supporter Tickets')",
      details:
        "Grup maçlarında aynı ülke taraftarlarını yan yana oturtan özel tribün biletleri (Kat. 1–3; maç başı en fazla 4 bilet sınırı vardır — 5–10 kişilik aile ve gruplar 3. Aşama Genel Satış'taki maç başı 10 bilet hakkını kullanmalıdır). Eleme turu biletleri takım tur atladıkça, son 3 play-off takımı ise Last Qualifiers Sales Phase ile açılır.",
      status: "next",
    },
    {
      id: "last-minute",
      phase: "4. Aşama — Son Katılımcılar, Son Dakika ve Resmi İkinci El",
      timing: "İlkbahar 2027 – 25 Temmuz 2027",
      access: "FIFA.com/tickets ve FIFA Resmi Yeniden Satış Platformu",
      details:
        "26 Şubat Rabat play-off'larından gelecek son 3 takım için özel satış, kalan koltuklar ve doğrulanmış taraftardan taraftara resmi mobil bilet devri.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "FIFA'nın resmi açıklamasına göre seçili 3. Kategori biletler R$ 30 (~5 $) seviyesinden başlar; Brezilya yasası (Lei nº 15.421/2026) kapsamında öğrenci, 60+ yaş ve CadÚnico hak sahiplerine %50 indirimli meia-entrada (R$ 15+) uygulanır ve Brezilya'da PIX ödemesi de kabul edilir.",
  rulesHeading: "Bilet Almadan Önce 5 Kritik FIFA ve Mobil Uygulama Kuralı",
  rules: [
    {
      title: "Ücretsiz FIFA ID, 18+ yaş şartı ve 10/100 bilet sınırı:",
      body: "Bilet satın alacak kişilerin en az 18 yaşında olması ve FIFA.com/tickets üzerinde ücretsiz FIFA ID açması zorunludur. FIFA kurallarına göre maç başına en fazla 10, tek bir hane adresi başına toplam en fazla 100 bilet alınabilir.",
    },
    {
      title: "Yalnızca mobil uygulama — kağıt çıktı, PDF ve ekran görüntüsü geçersiz:",
      body: "Stadyum turnikelerinde basılı kağıt, PDF veya ekran görüntüsü kesinlikle kabul edilmeyecek. Tüm biletler Nisan 2027 sonunda yayınlanacak resmi FIFA Women's World Cup Tickets mobil uygulamasıyla (kullanıcı yaşı 16+, kapılar açılmadan saatler önce aktifleşen dinamik QR kod) çalışır.",
    },
    {
      title: "Stadyum gişelerinde bilet satışı yok:",
      body: "Turnuva boyunca 8 stadyumun hiçbirinde fiziksel gişe satışı yapılmayacak; tüm satın alma ve misafir bilet transferleri dijitaldir.",
    },
    {
      title: "1–2. Aşama Tamamlandı · 3. Aşama, PMA ve Hospitality Açık:",
      body: "1. Aşama paketleri (8 Ara) ve Özel Visa Ön Satışı (21 Ara) toplam 1.097.053 biletle kapandı. Şu an 3. Aşama Genel Satış (21 Ara – 23 Mar 2027), PMA Taraftar Biletleri (21 Ara – 27 Oca 2027) ve FIFA.com/hospitality üzerinden Resmi Hospitality paketleri açık.",
    },
    {
      title: "Yalnızca FIFA Resmi Yeniden Satış Platformu'nu kullanın:",
      body: "Yetkisiz ikinci el sitelerinden alınan biletler resmi uygulama dışında kaldığı için iptal edilme riski taşır.",
    },
  ],
  travelHeading: "Brezilya Vize Kuralları, İklim Tuzakları, Uçuşlar ve BRL Rehberi",
  travelLead:
    "24 Haziran – 25 Temmuz 2027 arasında Brezilya'ya gidecek taraftarlar için vize durumu (Türkiye vizesiz, ABD/Kanada/Avustralya e-Vize), yağışlı kuzeydoğu kıyıları ile soğuk güney kışı ve iç hat ulaşım planı.",
  travelCards: [
    {
      id: "evisa-entry",
      title: "Vize Durumu: Türkiye ve AB Vizesiz · ABD/Kanada 80,90 $ e-Vize",
      badge: "Pasaport ve Giriş",
      body: "Türkiye Cumhuriyeti, Birleşik Krallık, Avrupa Birliği, Mercosur ve Japonya vatandaşları turistik amaçla Brezilya'ya 90 güne kadar vizesiz girebilir. Buna karşılık 10 Nisan 2025'ten itibaren ABD, Kanada ve Avustralya vatandaşları için resmi brazil.vfsevisa.com portalından alınan 80,90 ABD doları tutarındaki e-Vize zorunludur (vize başvurusu için maç bileti şartı yoktur; en az 2 ay önceden başvurulmalıdır).",
    },
    {
      id: "brl-currency",
      title: "Para Birimi: Brezilya Reali (BRL / R$) ve POS İpucu",
      badge: "Ödeme ve Kartlar",
      body: "Brezilya'nın para birimi Brezilya Reali'dir (BRL, R$). 8 ev sahibi şehirde otellerden Uber/99'a ve stadyum büfelerine kadar temassız Visa, Mastercard, Apple Pay ve Google Pay geçerlidir. POS cihazlarında %4–7 kur farkı yememek için her zaman 'BRL' cinsinden çekim seçin.",
    },
    {
      id: "pix-note",
      title: "CPF Gerekmez: Pix, Kart Güvenliği ve AVM ATM'leri",
      badge: "Nakit Güvenliği",
      body: "Yerel halkın kullandığı anlık transfer sistemi Pix için Brezilya banka hesabı ve CPF vergi numarası gerekir. Yabancı taraftarların CPF almasına gerek yoktur; yanınızda iki farklı uluslararası kart bulundurun ve nakit çekimini yalnızca havalimanı veya AVM içindeki banka ATM'lerinden yapın.",
    },
    {
      id: "winter-packing",
      title: "Haziran–Temmuz İklimi: Kuzeydoğu Yağmuru vs. 10°C Güney Kışı",
      badge: "Hava ve Bavul",
      body: "Turnuva Brezilya kışında oynanır. Recife ve Salvador 27–28°C sıcaktır ancak Haziran'da yoğun yağış sezonundadır (ayda 18–23 yağmurlu gün; stadyuma şemsiye alınmadığı için yağmurluk/panço şarttır). Fortaleza 24–31°C sıcak, Rio (20–26°C) ve São Paulo (14–23°C) ılıman-kuru, Brasília (1.120 m) çok kuru ve gece 15°C serin, Porto Alegre ise 10–19°C gerçek kış soğuğundadır.",
    },
    {
      id: "flights-timezone",
      title: "1–2 Ana Üs Şehir, İç Hat Uçuşları ve Tek Saat Dilimi (BRT)",
      badge: "Uçuş ve Rota",
      body: "8 ev sahibi şehrin tamamı Brasília Saati'ni (BRT, UTC-3; Türkiye'den 6 saat geri) kullanır. Fortaleza–Porto Alegre arası 3.193 km (~4,5 saat uçuş) olduğundan 8 şehri gezmek yerine 1–2 üs şehir seçin. GOL, LATAM ve Azul uçuşları São Paulo (GRU/CGH), Rio (GIG/SDU) ve Brasília (BSB) merkezli çalışır; karayolu yalnızca Rio ↔ São Paulo (~430 km, 6 saat otobüs veya 1 saat mekik uçuş) arasında pratiktir.",
    },
    {
      id: "matchday-safety",
      title: "Stadyum Metro Hatları, Uber/99 ve Turist Polisi (DEAT)",
      badge: "Maç Günü Ulaşım",
      body: "Maracanã (Rio Metro Hat 2 ve SuperVia), Arena Itaquera (São Paulo Hat 3 ve CPTM Hat 11 Ekspres), Fonte Nova ve Recife stadyumlarına doğrudan raylı sistem ulaşımı vardır. Uber/99 beklerken kaldırımda telefonu elde tutmamaya dikkat edin; tüm büyük ev sahibi şehirlerde özel Turist Destek Polisi (DEAT) görev yapar.",
    },
  ],
  ctaDraw: "64 Maçlık Fikstür, Gruplar ve Saatler",
  ctaStadiums: "8 Stadyum ve İklim Matrisi",
  ctaTeams: "Katılan Takımlar (29/32)",
  faqHeading: "2027 Biletleri, Vize ve Brezilya Seyahati SSS",
  faqs: [
    {
      q: "2027 Kadınlar Dünya Kupası bilet fiyatları ne kadar? Açılış, Final ve PMA biletleri nasıl alınır?",
      a: "Seçili 3. Kategori tek maçlık biletler R$ 30 (~5 $) seviyesinden, yarı fiyatlı meia-entrada ise R$ 15+'dan başlar. 1.097.053 bilet satışı sonrasında 21 Aralık'ta kapanan Visa Ön Satışı'nın ardından 3. Aşama Genel Satış (23 Mart 2027'ye kadar) tüm kartlara açıldı ve Maracanã Açılış (24 Haz) ile Final (25 Tem) dahil 64 maçta ek bilet stoğu serbest bırakıldı. Kesinleşen 29 milli takımın grup taraftar biletleri (PMA Supporter Tickets) de 27 Ocak 2027'ye kadar FIFA.com/tickets üzerinde satışta.",
    },
    {
      q: "Brezilya 2027 için Türk, Avrupa veya ABD vatandaşlarına vize gerekiyor mu?",
      a: "Türkiye, Avrupa Birliği, Birleşik Krallık, Mercosur ve Japonya vatandaşları 90 güne kadar turistik seyahatlerde Brezilya'ya vizesiz girebilir. ABD, Kanada ve Avustralya vatandaşları ise 10 Nisan 2025'ten bu yana resmi brazil.vfsevisa.com portalından 80,90 ABD doları ücretle e-Vize almak zorundadır (başvuru için maç bileti şartı yoktur).",
    },
    {
      q: "Brezilya 2027 stadyumlarında kağıt bilet, PDF veya ekran görüntüsü geçerli mi?",
      a: "Hayır. FIFA, basılı kağıt biletlerin, PDF dosyalarının ve ekran görüntülerinin turnikelerde kabul edilmeyeceğini doğruladı. Tüm girişler Nisan 2027 sonunda açılacak resmi FIFA Women's World Cup Tickets mobil uygulaması (uygulama yaşı 16+, satın alma yaşı 18+) ve maçtan saatler önce aktifleşen dinamik QR kod ile yapılacak.",
    },
    {
      q: "Haziran ve Temmuz aylarında Brezilya'daki 8 ev sahibi şehirde hava nasıldır?",
      a: "Haziran–Temmuz Brezilya'nın kış mevsimidir. Recife ve Salvador 27–28°C sıcak olmasına rağmen yoğun yağmur sezonundadır (stadyumda şemsiye kısıtlı olduğu için yağmurluk alın). Fortaleza 24–31°C sıcak, Rio (20–26°C) ve São Paulo (14–23°C) ılıman, Brasília (1.120 m) kuru ve gece 15°C serin, en güneydeki Porto Alegre ise 10–19°C soğuktur ve kalın mont gerektirir.",
    },
    {
      q: "Brezilya içinde şehirler arası uçuş ve konaklama nasıl planlanmalı?",
      a: "8 şehir tek saat dilimini (BRT, UTC-3) paylaşır ancak Fortaleza ile Porto Alegre arası 3.193 km'dir (~4,5 saat uçuş). 11 Aralık MAM Rio Kurası ile kesinleşen 64 maçlık resmi fikstüre göre GOL, LATAM veya Azul uçuşlarınızı planlayın ve 1–2 üs şehir belirleyin. Yalnızca Rio–São Paulo hattı (~430 km) 6 saatlik otobüs veya 1 saatlik mekik uçuşla çok kolay geçilir.",
    },
    {
      q: "Brezilya'da ödeme yaparken CPF veya Pix gerekiyor mu?",
      a: "Hayır. Pix yalnızca Brezilya banka hesabı ve CPF numarası olan yerel kullanıcılar içindir. Yabancı ziyaretçiler 8 şehirde temassız Visa/Mastercard ve Apple/Google Pay ile rahatça ödeme yapabilir; POS cihazında her zaman BRL cinsinden ödeme seçin.",
    },
    {
      q: "2027 Kadınlar Dünya Kupası bilet paketleri nelerdir ve Brezilya maçları nerede?",
      a: "1. Aşama çoklu maç paketleri (Team Pass, Arena Pass) 8 Aralık'ta kapandı; Resmi FIFA Hospitality loca paketleri ise 3. Aşama Genel Satış (21 Ara – 23 Mar, R$ 30+) ve PMA Taraftar Biletleri (21 Ara – 27 Oca) ile birlikte açık. 11 Aralık kurasıyla kesinleşen A Grubu'nda Brezilya (A1) 24 Haziran'da Rio Maracanã'da Yeni Zelanda, 29 Haziran'da São Paulo Arena Itaquera'da Kuzey Kore ve 4 Temmuz'da Brasília Mané Garrincha'da Yol 1 galibiyle oynuyor.",
    },
  ],
};

const PT: WwcTicketsCopy = {
  eyebrow: "Copa do Mundo Feminina 2027 · Ingressos, Meia-Entrada e Viagem",
  h1: "Ingressos Copa Feminina 2027: Valores (R$ 30), Fase 3 e Guia Brasil",
  lead:
    "Os ingressos oficiais para o Brasil 2027 (24 de junho a 25 de julho de 2027) são vendidos exclusivamente em FIFA.com/tickets. O torneio superou 1 milhão+ de ingressos e alcançou oficialmente 1.097.053 bilhetes vendidos somando a Fase 1 (596.521 em 111 países), a Pré-venda Visa (400.000+ nas primeiras 9 horas) e Hospitalidade (top 5: Brasil, EUA, Reino Unido, México e França). A Venda Geral Fase 3 (até 23 mar 2027) e os Ingressos PMA de torcida (até 27 jan 2027) estão ABERTOS AGORA a partir de R$ 30.",
  officialBannerLabel: "Aberta Agora · Fase 3 Venda Geral e PMA (1.097.053 Vendidos)",
  officialBannerText:
    "O WorldCupMatchDay é um guia editorial independente e não comercializa ingressos. Após 1.097.053 ingressos vendidos (com lotes Visa da Abertura e Final esgotados em 70 minutos), a Fase 3 abriu em 21 dez às 10h00 BRT para todos os cartões e PIX com novos estoques nos 64 jogos (limite 10/jogo, 100/residência). Os ingressos PMA de torcida vão até 27 jan 2027; Hospitalidade oficial segue em FIFA.com/hospitality.",
  officialPortalCta: "Acessar FIFA.com/tickets ↗",
  phasesHeading: "Fases Oficiais de Venda FIFA e Valores dos Ingressos (R$ 30+)",
  phasesLead:
    "Após 596.521 ingressos na Fase 1 (518.333 em 24 horas), a Pré-venda Visa (14–21 dez) somou mais 400.000+ vendas em 9 horas e levou o Mundial a 1 milhão+ (total exato: 1.097.053 ingressos). Agora estão abertas a Fase 3 geral (até 23 mar 2027) e os ingressos PMA de torcida (até 27 jan 2027). Os 5 jogos eliminatórios mais procurados são: quartas, semifinal e Final no Maracanã (Rio), quartas no Mineirão (BH) e oitavas no Castelão (Fortaleza).",
  phasesTableCaption: "Calendário Oficial de Ingressos — Copa do Mundo Feminina 2027",
  colPhase: "Fase de Vendas",
  colTiming: "Janela Oficial (BRT)",
  colAccess: "Elegibilidade e Formato",
  colDetails: "Jogos e Preços Confirmados",
  statusCompleted: "Encerrada",
  statusNext: "Aberta Agora",
  statusUpcoming: "Próxima Fase",
  phases: [
    {
      id: "packages",
      phase: "Fase 1 — Pacotes de Múltiplos Jogos",
      timing: "1 a 8 de dezembro de 2026",
      access: "Ordem de chegada em FIFA.com/tickets",
      details:
        "596.521 ingressos vendidos em 111 países. O Brazil Team Pass (a partir de R$ 205 para 24 jun no Rio, 29 jun em São Paulo e 4 jul em Brasília) esgotou em 90 minutos; o Arena Pass teve até 27% de desconto.",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "Fase 2 — Pré-venda Exclusiva Visa (Todos os 64 Jogos)",
      timing: "14 dez (10h00 BRT) a 21 dez 2026 (06h00 BRT)",
      access: "Cartões Visa elegíveis (+ PIX) · Encerrada em 21 dez",
      details:
        "400.000+ ingressos vendidos em 9 horas, elevando o total oficial para 1.097.053 (superando 1 milhão+). Lotes Visa de Abertura e Final no Maracanã esgotaram em 70 minutos antes da reposição da Fase 3.",
      status: "completed",
    },
    {
      id: "general-public",
      phase: "Fase 3 — Venda Geral ao Público (Jogos Avulsos)",
      timing: "21 dez 2026 (10h00 BRT) a 23 mar 2027 (10h00 BRT)",
      access: "Todos os torcedores, cartões (Visa, Mastercard, etc.) e PIX",
      details:
        "Aberta agora com novos estoques confirmados para os 64 jogos, incluindo Abertura e Final no Maracanã (Categorias 1–3 desde R$ 30; meia-entrada R$ 15+; até 10/jogo, 100/residência). Top 5 demanda: Rio QF/SF/Final, Mineirão QF e Castelão oitavas.",
      status: "next",
    },
    {
      id: "pma-supporters",
      phase: "Ingressos PMA de Torcida (Setor de Cada Seleção)",
      timing: "21 dez 2026 (10h00 BRT) a 27 jan 2027 (10h00 BRT)",
      access: "Torcidas das 29 seleções classificadas · Card 'PMA Supporter Tickets'",
      details:
        "Ingressos da fase de grupos que agrupam torcedores da mesma seleção (Categorias 1–3; limite de 4 ingressos/jogo na cota PMA — famílias ou grupos de 5 a 10 pessoas devem usar a Fase 3 Geral de até 10/jogo). O mata-mata abre conforme cada país avança; as 3 seleções da repescagem terão a Last Qualifiers Sales Phase.",
      status: "next",
    },
    {
      id: "last-minute",
      phase: "Fase 4 — Últimos Classificados, Última Hora e Revenda",
      timing: "Outono de 2027 até 25 de julho de 2027",
      access: "FIFA.com/tickets e Plataforma Oficial de Revenda FIFA",
      details:
        "Janela dedicada às 3 seleções da repescagem em Rabat (26 fev), assentos remanescentes e transferência oficial verificada pelo app até os dias de jogo.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "Valores dos ingressos confirmados pela FIFA: Categoria 3 desde R$ 30 (~US$ 5), com meia-entrada (desde R$ 15) garantida pela Lei nº 15.421/2026 a estudantes com DNE / CIE (Documento Nacional do Estudante / Carteira de Identificação Estudantil), idosos (60+), jovens do CadÚnico (ID Jovem) e PcD. Residentes no Brasil podem pagar via PIX em FIFA.com/tickets.",
  rulesHeading: "5 Regras Obrigatórias da FIFA e do Aplicativo de Ingressos",
  rules: [
    {
      title: "FIFA ID gratuito, idade mínima de 18 anos e limite de 10/100 ingressos:",
      body: "O comprador precisa ter pelo menos 18 anos e cadastrar um FIFA ID em FIFA.com/tickets. O limite oficial da FIFA é de até 10 ingressos por partida e no máximo 100 ingressos no total por residência.",
    },
    {
      title: "Entrada 100% no celular — sem papel impresso, PDF ou print de tela:",
      body: "Ingressos impressos, arquivos PDF e capturas de tela NÃO serão aceitos nas catracas. Todos os bilhetes serão emitidos no app oficial FIFA Women's World Cup Tickets (lançamento a partir do fim de abril de 2027; idade mínima de 16 anos no app e QR Code dinâmico ativado horas antes da abertura dos portões).",
    },
    {
      title: "Sem venda física nas bilheterias dos estádios:",
      body: "Não haverá comercialização presencial nas 8 arenas durante o Mundial; compras e transferências a convidados são totalmente digitais.",
    },
    {
      title: "Fases 1–2 encerradas · Fase 3, PMA e Hospitalidade abertas:",
      body: "Os pacotes da Fase 1 (encerrada em 8 dez) e a Pré-venda Visa (encerrada em 21 dez) somaram 1.097.053 bilhetes vendidos. Agora estão abertas a Venda Geral Fase 3 (21 dez – 23 mar 2027), os Ingressos PMA de torcida (21 dez – 27 jan 2027) e a Hospitalidade Oficial em FIFA.com/hospitality.",
    },
    {
      title: "Evite cambistas e revendas fora do sistema FIFA:",
      body: "Use somente FIFA.com/tickets e a Plataforma Oficial de Revenda da FIFA para não correr risco de cancelamento eletrônico do QR Code.",
    },
  ],
  travelHeading: "Clima de Inverno, Voos entre as 8 Sedes, e-Visa e Pagamentos",
  travelLead:
    "Guia prático para torcedores brasileiros e visitantes estrangeiros planejarem deslocamentos, chuvas de junho no litoral nordestino, frio no Sul e regras de entrada no país entre 24 de junho e 25 de julho de 2027.",
  travelCards: [
    {
      id: "evisa-entry",
      title: "e-Visa de US$ 80,90 (EUA, Canadá, Austrália) e Isenção",
      badge: "Visto para Estrangeiros",
      body: "Desde 10 de abril de 2025, cidadãos dos EUA, Canadá e Austrália precisam do e-Visa brasileiro (US$ 80,90 exclusivamente no portal oficial brazil.vfsevisa.com; validade de 10 anos para EUA e 5 anos para Canadá/Austrália). A FIFA confirma que não é preciso ter ingresso comprado para solicitar o visto. Visitantes do Mercosul, União Europeia, Reino Unido, Japão e Turquia entram sem visto por até 90 dias.",
    },
    {
      id: "brl-currency",
      title: "Real Brasileiro (BRL / R$) e Pagamento por Aproximação",
      badge: "Moeda e Cartões",
      body: "Cartões Visa e Mastercard por aproximação (Apple Pay e Google Pay) funcionam em praticamente toda a rede de hotéis, bares, metrô por aproximação e quiosques nas 8 sedes. Turistas estrangeiros devem sempre selecionar cobrança em 'BRL' na maquininha para evitar taxas extras de conversão dinâmica.",
    },
    {
      id: "pix-note",
      title: "Pix para Residentes vs. Cartões para Visitantes (Sem CPF)",
      badge: "Dica Financeira",
      body: "O Pix facilita pagamentos instantâneos para quem tem conta no Brasil, mas turistas internacionais não precisam de CPF: basta viajar com dois cartões internacionais sem IOF/spread alto e usar caixas eletrônicos apenas dentro de aeroportos, shoppings ou agências bancárias.",
    },
    {
      id: "winter-packing",
      title: "Clima em Junho–Julho: Chuva no Litoral do NE vs. 10°C no Sul",
      badge: "Inverno Brasileiro",
      body: "Recife e Salvador têm calor (27–28°C), mas junho é pico da quadra chuvosa na costa leste do Nordeste (18 a 23 dias com chuva — leve capa de chuva/jaqueta impermeável, pois guarda-chuvas grandes são barrados nas arquibancadas). Fortaleza é quente e mais ventilada (24–31°C), Rio (20–26°C) e São Paulo (14–23°C) têm inverno seco, Brasília (1.120 m) tem ar muito seco (<20% à tarde) e noites de 15°C, e Porto Alegre exige casaco pesado (10–19°C).",
    },
    {
      id: "flights-timezone",
      title: "Estratégia de 1–2 Cidades-Base, Malha Aérea e Fuso BRT",
      badge: "Voos e Rotas",
      body: "As 8 sedes seguem o Horário de Brasília (BRT, UTC-3). Como Fortaleza a Porto Alegre soma 3.193 km (~4h30 de voo), monte base em 1 ou 2 regiões usando as conexões de GOL, LATAM e Azul via Guarulhos/Congonhas (SP), Galeão/Santos Dumont (RJ) e Brasília (BSB). Por terra, apenas o eixo Rio ↔ São Paulo (~430 km, 6h de ônibus executivo ou 1h na Ponte Aérea) é rápido.",
    },
    {
      id: "matchday-safety",
      title: "Metrô nos Estádios, Aplicativos e Delegacia do Turista (DEAT)",
      badge: "Acesso no Jogo",
      body: "Chegue de trilhos ao Maracanã (Metrô Linha 2 / SuperVia), Arena Itaquera (Linha 3-Vermelha e Expresso Leste Linha 11 da CPTM), Fonte Nova (Metrô de Salvador) e Arena de Pernambuco (Metrô + circular). Ao pedir Uber ou 99 nos bolsões oficiais, guarde o celular na calçada; todas as capitais-sede contam com Delegacias de Apoio ao Turista (DEAT).",
    },
  ],
  ctaDraw: "Tabela dos 64 Jogos, Grupos e Horários",
  ctaStadiums: "8 Estádios e Matriz de Clima",
  ctaTeams: "Seleções Classificadas (29/32)",
  faqHeading: "Perguntas Frequentes: Ingressos, Meia-Entrada e Viagem",
  faqs: [
    {
      q: "Quais são os valores dos ingressos na Fase 3, como funciona a meia-entrada (DNE/CIE) e os ingressos PMA?",
      a: "Na Venda Geral Fase 3 (21 dez 2026 – 23 mar 2027, após 1.097.053 bilhetes vendidos e o fim da Pré-venda Visa), os valores dos ingressos começam em R$ 30 (~US$ 5) na Categoria 3, com novos lotes para os 64 jogos incluindo Abertura (24 jun) e Final (25 jul) no Maracanã. Estudantes têm meia-entrada desde R$ 15 mediante DNE / CIE (Carteira de Identificação Estudantil). Os Ingressos PMA de torcida ficam abertos até 27 jan 2027 em FIFA.com/tickets.",
    },
    {
      q: "Quais pacotes de ingressos existem e onde o Brasil joga na fase de grupos?",
      a: "Os pacotes da Fase 1 (Team Pass desde R$ 205 e Arena Pass) encerraram em 8 dez; seguem abertos a Hospitalidade Oficial VIP, a Fase 3 avulsa (21 dez – 23 mar, R$ 30+) e os Ingressos PMA de torcida (até 27 jan). Após o Sorteio de 11 dez, o Brasil (A1) enfrenta a Nova Zelândia em 24 jun no Maracanã (Rio), a Coreia do Norte em 29 jun na Arena Itaquera (SP) e a vencedora da Chave 1 em 4 jul no Estádio Nacional Mané Garrincha (Brasília).",
    },
    {
      q: "Ingresso impresso, PDF ou print de tela serão aceitos nos estádios?",
      a: "Não. A FIFA confirmou que papel impresso, arquivos PDF e capturas de tela não serão aceitos nos portões. O acesso será exclusivamente pelo aplicativo oficial FIFA Women's World Cup Tickets (disponível a partir do fim de abril de 2027; usuários do app devem ter 16+ anos e compradores 18+), com QR Code dinâmico ativado horas antes da partida.",
    },
    {
      q: "Torcedores dos EUA, Canadá, Austrália ou Europa precisam de visto para o Brasil?",
      a: "Desde 10 de abril de 2025, cidadãos dos EUA, Canadá e Austrália precisam do e-Visa eletrônico (US$ 80,90 no site oficial brazil.vfsevisa.com), e não é necessário ter ingresso comprado para pedir o visto. Cidadãos da União Europeia, Reino Unido, Mercosul, Japão e Turquia entram no Brasil sem visto por até 90 dias.",
    },
    {
      q: "Como é o clima de junho e julho nas 8 cidades-sede do Brasil?",
      a: "Recife e Salvador são quentes (27–28°C), mas estão no período mais chuvoso do ano (leve capa de chuva, já que guarda-chuvas são restritos nos estádios). Fortaleza faz 24–31°C com brisa, Rio (20–26°C) e São Paulo (14–23°C) têm tempo seco, Brasília tem baixa umidade e noites de 15°C, e Porto Alegre registra frio de 10–19°C à noite.",
    },
    {
      q: "Como planejar voos domésticos entre as sedes da Copa Feminina 2027?",
      a: "Todas as 8 sedes operam no mesmo fuso (BRT, UTC-3), porém Fortaleza a Porto Alegre tem 3.193 km (~4h30 de voo). Consulte a tabela oficial dos 64 jogos definida no Sorteio de 11 de dezembro antes de emitir voos na GOL, LATAM ou Azul e escolha 1 ou 2 cidades-base; por via terrestre, só Rio ↔ São Paulo (~430 km, 6h de ônibus ou 1h na Ponte Aérea) vale a pena.",
    },
    {
      q: "Turistas estrangeiros precisam de CPF ou Pix para pagar no Brasil?",
      a: "Não. Estrangeiros não precisam de CPF nem Pix: cartões Visa e Mastercard por aproximação (e carteiras digitais) são aceitos em toda parte nas 8 sedes, escolhendo sempre o pagamento em Real (BRL) na maquininha.",
    },
  ],
};

const ES: WwcTicketsCopy = {
  eyebrow: "Mundial Femenino 2027 · Entradas Oficiales, e-Visa y Viaje a Brasil",
  h1: "Entradas Mundial Femenino 2027: Precios (R$ 30), Fase 3 y Guía Brasil",
  lead:
    "Las entradas oficiales para Brasil 2027 (24 de junio – 25 de julio de 2027) se venden en FIFA.com/tickets. El torneo superó el millón (1.000.000+) y alcanzó 1.097.053 entradas vendidas tras la Fase 1 (596.521 en 111 países), la Preventa Visa (400.000+ en las primeras 9 horas) y Hospitalidad (top 5: Brasil, EE. UU., Reino Unido, México y Francia). La Venta General Fase 3 (hasta 23 mar 2027) y las Entradas PMA (hasta 27 ene 2027) están ABIERTAS AHORA desde R$ 30.",
  officialBannerLabel: "Abierta Ahora · Venta General Fase 3 y PMA (1.097.053 Vendidas)",
  officialBannerText:
    "WorldCupMatchDay es una guía editorial independiente y no vende entradas. Tras 1.097.053 entradas vendidas (los cupos Visa del estreno y Final volaron en 70 min), la Fase 3 abrió el 21 dic a las 10:00 BRT para todas las tarjetas y PIX con nuevo inventario para los 64 partidos (18+, máx. 10/partido y 100/hogar). Las Entradas PMA cierran el 27 ene 2027; Hospitalidad oficial en FIFA.com/hospitality.",
  officialPortalCta: "Ir a FIFA.com/tickets ↗",
  phasesHeading: "Fases Oficiales de Venta FIFA y Precios desde R$ 30 (~US$ 5)",
  phasesLead:
    "Tras 596.521 entradas en Fase 1, la Preventa Visa (14–21 dic) sumó 400.000+ ventas en 9 horas elevando el acumulado a más de 1 millón+ (1.097.053 exactas). Ya están abiertas la Fase 3 general (hasta el 23 mar 2027) y las Entradas PMA de afición (hasta el 27 ene 2027). Los 5 cruces de eliminación directa más demandados: cuartos, semifinal y Final en Maracaná, cuartos en Mineirão (BH) y octavos en Castelão (Fortaleza).",
  phasesTableCaption: "Calendario Oficial de Venta de Entradas — Mundial Femenino 2027",
  colPhase: "Fase de Venta",
  colTiming: "Fechas y Horario",
  colAccess: "Requisitos y Formato",
  colDetails: "Partidos y Precios",
  statusCompleted: "Completada",
  statusNext: "Abierta Ahora",
  statusUpcoming: "Próxima Fase",
  phases: [
    {
      id: "packages",
      phase: "Fase 1 — Paquetes de Varios Partidos",
      timing: "1 – 8 dic 2026",
      access: "Por orden de llegada en FIFA.com/tickets",
      details:
        "596.521 entradas vendidas en 111 países. El Brazil Team Pass (desde R$ 205 / ~US$ 36 para el 24 jun en Río, 29 jun en São Paulo y 4 jul en Brasilia) se agotó en 90 minutos.",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "Fase 2 — Preventa Exclusiva Visa (Los 64 Partidos)",
      timing: "14 dic (10:00 BRT) – 21 dic 2026 (06:00 BRT / 10:00 CET)",
      access: "Tarjetas Visa válidas (+ PIX) · Cerrada el 21 dic",
      details:
        "400.000+ entradas en 9 horas (superando 1M+ hasta llegar a 1.097.053 totales); cupos Visa de Inauguración y Final en Maracaná agotados en 70 minutos.",
      status: "completed",
    },
    {
      id: "general-public",
      phase: "Fase 3 — Venta General al Público (Entradas Individuales)",
      timing: "21 dic 2026 (10:00 BRT / 14:00 CET) – 23 mar 2027 (10:00 BRT)",
      access: "Todo el público y tarjetas aceptadas (Visa, Mastercard, PIX en BR)",
      details:
        "Abierta ahora con nuevos cupos en los 64 partidos, incluidos Inauguración y Final en Maracaná (Cat. 1–3 desde R$ 30 / ~US$ 5; meia-entrada R$ 15+; máx. 10/partido, 100/hogar).",
      status: "next",
    },
    {
      id: "pma-supporters",
      phase: "Entradas PMA para Aficionados (Grada por Selección)",
      timing: "21 dic 2026 (10:00 BRT) – 27 ene 2027 (10:00 BRT)",
      access: "Hinchas de las 29 clasificadas · Tarjeta 'PMA Supporter Tickets'",
      details:
        "Asientos de fase de grupos junto a otros hinchas de tu misma selección (Cat. 1–3; tope de 4 entradas/partido en cupo PMA — familias o grupos de 5 a 10 personas pueden usar el cupo de 10/partido de la Fase 3 General). Eliminatorias según clasificación; las 3 del repechaje tendrán la Last Qualifiers Sales Phase.",
      status: "next",
    },
    {
      id: "last-minute",
      phase: "Fase 4 — Últimas Clasificadas, Última Hora y Reventa",
      timing: "Primavera boreal 2027 hasta el 25 jul 2027",
      access: "FIFA.com/tickets y Plataforma Oficial de Reventa FIFA",
      details:
        "Venta dedicada a las 3 ganadoras del repechaje en Rabat (26 feb), últimos cupos e intercambio oficial verificado mediante la app móvil.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "Precios iniciales verificados por FIFA: Categoría 3 desde R$ 30 (~US$ 5), más meia-entrada (desde R$ 15) para estudiantes, mayores de 60 años y jóvenes de CadÚnico en Brasil (Lei nº 15.421/2026). También acepta PIX para compradores en Brasil.",
  rulesHeading: "5 Reglas Clave de FIFA y de la App Móvil de Entradas",
  rules: [
    {
      title: "FIFA ID gratuito, comprador mayor de 18 años y límite de 10/100 entradas:",
      body: "Quien compre entradas debe tener al menos 18 años y registrar su FIFA ID en FIFA.com/tickets. El límite oficial es de hasta 10 entradas por partido y un máximo de 100 entradas en total por hogar.",
    },
    {
      title: "Acceso 100% móvil — no se aceptan impresiones, PDF ni capturas:",
      body: "Las entradas en papel, archivos PDF y capturas de pantalla NO serán aceptadas en los torniquetes. Todo acceso funciona mediante la app oficial FIFA Women's World Cup Tickets (disponible no antes de finales de abril de 2027; edad mínima 16+ en la app y código QR dinámico que se activa horas antes de abrir puertas).",
    },
    {
      title: "Sin venta en taquillas de los estadios:",
      body: "No habrá boleterías físicas abiertas en ninguno de los 8 estadios durante el torneo.",
    },
    {
      title: "Fases 1–2 cerradas · Fase 3, PMA y Hospitalidad activas:",
      body: "Los paquetes de Fase 1 (cerrada el 8 dic) y la Preventa Visa (cerrada el 21 dic) concluyeron con 1.097.053 entradas vendidas. Ahora siguen abiertas la Fase 3 General (21 dic – 23 mar 2027), las Entradas PMA (21 dic – 27 ene 2027) y FIFA.com/hospitality.",
    },
    {
      title: "Usa solo la Plataforma Oficial de Reventa FIFA:",
      body: "Evita sitios de reventa no autorizados; las transferencias fuera de la app oficial corren riesgo de anulación automática.",
    },
  ],
  travelHeading: "Visado e-Visa, Clima de Junio–Julio, Vuelos y Moneda (BRL)",
  travelLead:
    "Guía práctica para aficionados de Latinoamérica, España, EE. UU. y el resto del mundo sobre ingreso sin visa o e-Visa, lluvias en el Nordeste frente al frío del Sur, vuelos internos y pagos en Reales (BRL).",
  travelCards: [
    {
      id: "evisa-entry",
      title: "Ingreso Sin Visa (España/UE/Sudamérica) vs. e-Visa US$ 80,90",
      badge: "Pasaporte y Visado",
      body: "Desde el 10 de abril de 2025, quienes viajen con pasaporte de EE. UU., Canadá o Australia necesitan la e-Visa brasileña (US$ 80,90 únicamente en el portal oficial brazil.vfsevisa.com; la FIFA confirma que no hace falta tener entrada comprada para solicitarla y conviene tramitarla ~2 meses antes). Los ciudadanos de España, la Unión Europea, Reino Unido, Argentina, Colombia, Mercosur, Japón y Turquía ingresan a Brasil sin visa hasta por 90 días.",
    },
    {
      id: "brl-currency",
      title: "Moneda: Real Brasileño (BRL / R$) y Pago en Datáfono",
      badge: "Pagos y Tarjetas",
      body: "La moneda es el Real brasileño (BRL, R$). Las tarjetas sin contacto Visa y Mastercard (más Apple Pay y Google Pay) se aceptan en casi todos los comercios, hoteles y apps de transporte de las 8 sedes. Elige siempre pagar en 'BRL' en el terminal para evitar sobrecargos de conversión.",
    },
    {
      id: "pix-note",
      title: "No Necesitas CPF: Pix Local vs. Tarjetas y Cajeros Seguros",
      badge: "Seguridad Financiera",
      body: "El sistema instantáneo Pix exige cuenta brasileña y CPF, pero los turistas extranjeros viajan sin problema usando dos tarjetas internacionales sin comisión de divisa y retirando efectivo solo en cajeros dentro de aeropuertos, centros comerciales o bancos.",
    },
    {
      id: "winter-packing",
      title: "Clima Junio–Julio: Lluvias en Recife/Salvador vs. 10°C en el Sur",
      badge: "Invierno Austral",
      body: "Recife y Salvador son cálidas (27–28°C) pero junio es plena temporada de lluvias costeras (18–23 días lluviosos: lleva impermeable o poncho, ya que los paraguas largos se restringen en las gradas). Fortaleza es cálida (24–31°C), Río (20–26°C) y São Paulo (14–23°C) son templadas y secas, Brasilia (1.120 m) es muy seca con noches de 15°C y Porto Alegre baja a 10–19°C.",
    },
    {
      id: "flights-timezone",
      title: "1–2 Ciudades Base, Vuelos Internos y Huso Único (BRT)",
      badge: "Vuelos y Rutas",
      body: "Las 8 sedes comparten la hora de Brasilia (BRT, UTC-3). Como entre Fortaleza y Porto Alegre hay 3.193 km (~4,5 h de vuelo), elige 1 o 2 ciudades base conectando con GOL, LATAM o Azul vía São Paulo (GRU/CGH), Río (GIG/SDU) y Brasilia (BSB). Por tierra solo Río ↔ São Paulo (~430 km, 6 h en bus ejecutivo o 1 h de puente aéreo) resulta práctico.",
    },
    {
      id: "matchday-safety",
      title: "Metro a los Estadios, Uber/99 y Policía Turística (DEAT)",
      badge: "Transporte al Estadio",
      body: "Hay acceso directo en metro o tren a Maracaná (Línea 2 / SuperVia), Arena Itaquera (Línea 3-Roja y CPTM Línea 11 Expreso), Fonte Nova y Arena de Pernambuco. Guarda el móvil en la acera al subir a Uber o 99 en zonas señalizadas; las capitales sede cuentan con comisarías de apoyo al turista (DEAT).",
    },
  ],
  ctaDraw: "Calendario de 64 Partidos, Grupos y Horas",
  ctaStadiums: "8 Estadios y Clima",
  ctaTeams: "Clasificadas (29/32)",
  faqHeading: "Preguntas Frecuentes: Entradas, e-Visa y Viaje a Brasil",
  faqs: [
    {
      q: "¿Cuánto cuestan las entradas en Fase 3 y cómo funcionan las Entradas PMA para Inauguración y Final?",
      a: "Desde R$ 30 (~US$ 5) en Categoría 3 (meia-entrada R$ 15+). Tras 1.097.053 entradas vendidas y el cierre de la Preventa Visa, la Fase 3 General abrió el 21 dic (hasta el 23 mar 2027) para todas las tarjetas con nuevos cupos en los 64 partidos, incluidos Inauguración y Final en Maracaná. Las Entradas PMA por selección también están abiertas hasta el 27 ene 2027 en FIFA.com/tickets.",
    },
    {
      q: "¿Necesito visa para viajar a Brasil en 2027 desde EE. UU., Canadá, España o Latinoamérica?",
      a: "Desde el 10 de abril de 2025, los ciudadanos con pasaporte de EE. UU., Canadá y Australia necesitan tramitar la e-Visa en línea (US$ 80,90 únicamente en brazil.vfsevisa.com; la FIFA confirma que no se requiere tener entrada del Mundial para solicitarla). Los ciudadanos de España, la Unión Europea, Reino Unido, Argentina, Colombia y países del Mercosur ingresan sin visa hasta por 90 días.",
    },
    {
      q: "¿Se aceptan entradas impresas, archivos PDF o capturas de pantalla en los estadios?",
      a: "No. La FIFA confirmó que no se aceptarán boletos impresos en papel, PDFs ni capturas de pantalla. Todas las entradas se gestionan en la app oficial FIFA Women's World Cup Tickets (disponible a partir de finales de abril de 2027; usuarios de 16+ años y compradores de 18+ años) con un código QR dinámico que se activa horas antes del partido.",
    },
    {
      q: "¿Qué clima hace en junio y julio en las 8 ciudades sede de Brasil?",
      a: "Junio y julio corresponden al invierno austral. Recife y Salvador tienen 27–28°C pero con lluvias frecuentes (lleva chubasquero o poncho, no paraguas). Fortaleza marca 24–31°C, Río (20–26°C) y São Paulo (14–23°C) son templadas y secas, Brasilia (1.120 m) tiene aire seco y noches frescas de 15°C, y Porto Alegre baja a 10–19°C con noches frías.",
    },
    {
      q: "¿Cómo conviene planificar los vuelos internos dentro de Brasil?",
      a: "Todas las sedes tienen la misma hora (BRT, UTC-3), pero de Fortaleza a Porto Alegre hay 3.193 km (~4,5 horas de avión). Revisa el calendario oficial de 64 partidos confirmado el 11 de diciembre antes de comprar vuelos en GOL, LATAM o Azul y establece 1 o 2 ciudades base; por carretera solo Río ↔ São Paulo (~430 km, 6 h en bus o 1 h de vuelo) es recomendable.",
    },
    {
      q: "¿Los turistas extranjeros necesitan CPF o Pix para pagar en Brasil?",
      a: "No. Pix requiere cuenta local y CPF, pero los visitantes extranjeros pagan en casi todas partes con tarjetas Visa o Mastercard sin contacto y Apple/Google Pay. Selecciona siempre el cobro en BRL en el datáfono y usa cajeros dentro de centros comerciales o aeropuertos.",
    },
    {
      q: "¿Qué paquetes de entradas existen y dónde jugará Brasil sus partidos del Grupo A?",
      a: "Los paquetes de Fase 1 (Team Pass desde R$ 205, Arena Pass) cerraron el 8 dic; siguen activos Hospitality VIP, la Fase 3 individual (21 dic – 23 mar, R$ 30+) y las Entradas PMA (hasta el 27 ene). Tras el sorteo del 11 dic, Brasil (A1) juega el 24 jun ante Nueva Zelanda en Maracaná (Río), el 29 jun ante Corea del Norte en Arena Itaquera (São Paulo) y el 4 jul ante la Ruta 1 en Mané Garrincha (Brasilia).",
    },
  ],
};

const FR: WwcTicketsCopy = {
  eyebrow: "Coupe du Monde Féminine 2027 · Billetterie, e-Visa & Guide Brésil",
  h1: "Billets Mondial Féminin 2027 : Prix (30 BRL), Phase 3 & Voyage Brésil",
  lead:
    "Les billets officiels pour Brésil 2027 (24 juin – 25 juillet 2027) sont vendus sur FIFA.com/tickets. Le tournoi a franchi 1 million+ et atteint officiellement 1 097 053 billets vendus : 596 521 en Phase 1 (111 pays), Prévente Visa (400 000+ en 9 heures) et Hospitalité (top 5 : Brésil, États-Unis, Royaume-Uni, Mexique, France). La Phase 3 grand public (jusqu'au 23 mars 2027) et les billets supporters PMA (jusqu'au 27 janv. 2027) sont OUVERTS dès 30 BRL.",
  officialBannerLabel: "Ouverte · Phase 3 Grand Public & PMA (1 097 053 Vendus)",
  officialBannerText:
    "WorldCupMatchDay est un guide éditorial indépendant et ne vend aucun billet. Après 1 097 053 billets vendus (quotas Visa Ouverture/Finale partis en 70 min), la Phase 3 a ouvert le 21 déc. à 14h00 CET (10h00 BRT) pour toutes cartes avec de nouveaux stocks sur les 64 matchs (18+, max. 10/match et 100/foyer). Billets PMA jusqu'au 27 janv. 2027 ; Hospitalité sur FIFA.com/hospitality.",
  officialPortalCta: "Aller sur FIFA.com/tickets ↗",
  phasesHeading: "Phases Officielles FIFA & Billets dès 30 BRL (~5 $)",
  phasesLead:
    "Après 596 521 billets en Phase 1, la Prévente Visa (14–21 déc.) a ajouté 400 000+ ventes en 9 heures pour atteindre 1 million+ (1 097 053 exact). Sont désormais ouverts : la Phase 3 grand public (jusqu'au 23 mars 2027) et les billets supporters PMA (jusqu'au 27 janv. 2027). Les 5 matchs à élimination directe les plus demandés : quarts, demi-finale et Finale au Maracanã, quart à Mineirão (BH) et huitième à Castelão (Fortaleza).",
  phasesTableCaption: "Calendrier Officiel de Billetterie — Coupe du Monde Féminine 2027",
  colPhase: "Phase de Vente",
  colTiming: "Dates & Horaires",
  colAccess: "Éligibilité & Format",
  colDetails: "Matchs & Tarifs",
  statusCompleted: "Terminée",
  statusNext: "Ouverte",
  statusUpcoming: "Phase Suivante",
  phases: [
    {
      id: "packages",
      phase: "Phase 1 — Packs Multi-Matchs",
      timing: "1er – 8 déc. 2026",
      access: "Premier arrivé, premier servi sur FIFA.com/tickets",
      details:
        "596 521 billets vendus dans 111 pays. Le Brazil Team Pass (dès 205 BRL / ~36 $ pour le 24 juin à Rio, 29 juin à São Paulo et 4 juil. à Brasília) est parti en 90 minutes.",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "Phase 2 — Prévente Exclusive Visa (Les 64 Matchs)",
      timing: "14 déc. (10h00 BRT) – 21 déc. 2026 (06h00 BRT / 10h00 CET)",
      access: "Cartes Visa éligibles (+ PIX au Brésil) · Close le 21 déc.",
      details:
        "400 000+ billets écoulés en 9 heures (total officiel : 1 097 053, soit 1M+) ; quotas Visa d'Ouverture et Finale au Maracanã épuisés en 70 min.",
      status: "completed",
    },
    {
      id: "general-public",
      phase: "Phase 3 — Vente Générale au Public (Billets à l'Unité)",
      timing: "21 déc. 2026 (14h00 CET / 10h00 BRT) – 23 mars 2027 (10h00 BRT)",
      access: "Tous supporters & moyens de paiement (cartes + PIX au Brésil)",
      details:
        "Ouverte avec de nouveaux contingents sur les 64 matchs, dont l'Ouverture et la Finale au Maracanã (Cat. 1–3 dès 30 BRL / ~5 $, demi-tarif 15 BRL+ ; max. 10/match, 100/foyer).",
      status: "next",
    },
    {
      id: "pma-supporters",
      phase: "Billets Supporters PMA (Tribunes par Sélection)",
      timing: "21 déc. 2026 (10h00 BRT) – 27 janv. 2027 (10h00 BRT / 14h00 CET)",
      access: "Supporters des 29 qualifiées · Carte « PMA Supporter Tickets »",
      details:
        "Places de phase de groupes réunies avec les fans de la même nation (Cat. 1–3 ; plafond de 4 billets/match en quota PMA — les familles de 5 à 10 personnes doivent privilégier la Phase 3 grand public jusqu'à 10/match). Phase finale au fil des qualifications ; les 3 barragistes auront la Last Qualifiers Sales Phase.",
      status: "next",
    },
    {
      id: "last-minute",
      phase: "Phase 4 — Dernières Qualifiées, Dernière Minute & Revente",
      timing: "Printemps 2027 jusqu'au 25 juillet 2027",
      access: "FIFA.com/tickets et plateforme officielle de revente FIFA",
      details:
        "Vente dédiée aux 3 vainqueures des barrages à Rabat (26 fév.), derniers contingents et revente officielle vérifiée via l'application mobile.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "Tarifs d'appel confirmés par la FIFA : Catégorie 3 dès 30 BRL (~5 USD), demi-tarif meia-entrada (dès 15 BRL) garanti aux étudiants, seniors (60+) et bénéficiaires CadÚnico au Brésil (Lei nº 15.421/2026), avec paiement PIX accepté au Brésil.",
  rulesHeading: "5 Règles Officielles FIFA & Application Mobile",
  rules: [
    {
      title: "FIFA ID gratuit, acheteur majeur (18+) & plafond 10/100 billets :",
      body: "Tout acheteur doit avoir au moins 18 ans et disposer d'un compte FIFA ID sur FIFA.com/tickets. Les commandes sont limitées à 10 billets par match et 100 billets au total par adresse de foyer.",
    },
    {
      title: "Billet 100 % mobile — ni papier imprimé, ni PDF, ni capture d'écran :",
      body: "Les impressions papier, fichiers PDF et captures d'écran seront REFUSÉS aux tourniquets. Tous les billets passent par l'application officielle FIFA Women's World Cup Tickets (lancée au plus tôt fin avril 2027 ; utilisateur 16+ et QR code dynamique activé quelques heures avant l'ouverture des portes).",
    },
    {
      title: "Aucun guichet de vente aux stades :",
      body: "Aucun billet ne sera vendu sur place dans les 8 arènes pendant la compétition.",
    },
    {
      title: "Phases 1–2 closes · Phase 3, PMA & Hospitalité ouvertes :",
      body: "Les packs Phase 1 (clos le 8 déc.) et la Prévente Visa (close le 21 déc.) totalisent 1 097 053 billets vendus. Sont désormais ouverts : la Phase 3 grand public (21 déc. – 23 mars 2027), les billets supporters PMA (21 déc. – 27 janv. 2027) et FIFA.com/hospitality.",
    },
    {
      title: "Plateforme Officielle de Revente FIFA uniquement :",
      body: "Évitez tout revendeur tiers non agréé afin d'écarter le risque d'annulation électronique du billet.",
    },
  ],
  travelHeading: "Exemption de Visa / e-Visa, Météo, Vols & Paiements en BRL",
  travelLead:
    "Conseils pratiques pour les supporters français, européens, canadiens et internationaux : formalités d'entrée, saison des pluies au Nordeste contre froid d'hiver au Sud, vols intérieurs et paiements en Real (BRL).",
  travelCards: [
    {
      id: "evisa-entry",
      title: "Sans Visa (France/UE/UK) vs e-Visa 80,90 $ (Canada/USA/Australie)",
      badge: "Passeport & Entrée",
      body: "Les citoyens français, de l'Union européenne, du Royaume-Uni, du Mercosur, du Japon et de la Turquie entrent au Brésil sans visa jusqu'à 90 jours. En revanche, depuis le 10 avril 2025, les ressortissants du Canada, des États-Unis et de l'Australie doivent obtenir un e-Visa en ligne (80,90 USD uniquement sur brazil.vfsevisa.com ; aucun billet de match n'est requis pour faire la demande, prévoir ~2 mois d'avance).",
    },
    {
      id: "brl-currency",
      title: "Devise : Real Brésilien (BRL / R$) & Astuce Terminal",
      badge: "Paiements & Cartes",
      body: "La monnaie locale est le Real brésilien (BRL, R$). Les cartes sans contact Visa et Mastercard (Apple Pay / Google Pay) fonctionnent partout dans les 8 villes hôtes. Choisissez systématiquement la facturation en « BRL » sur le terminal pour éviter les frais de conversion dynamique.",
    },
    {
      id: "pix-note",
      title: "Pas Besoin de CPF : Pix Local vs Cartes Sans Frais & DAB Sûrs",
      badge: "Sécurité Argent",
      body: "Le paiement instantané Pix exige un compte bancaire brésilien et un numéro CPF, mais les visiteurs étrangers n'en ont pas besoin : emportez deux cartes internationales sans frais de change et retirez uniquement dans les distributeurs situés dans les aéroports ou centres commerciaux.",
    },
    {
      id: "winter-packing",
      title: "Météo Juin–Juillet : Pluies au Nordeste vs 10 °C à Porto Alegre",
      badge: "Hiver Austral",
      body: "Recife et Salvador sont chaudes (27–28 °C) mais en pleine saison des pluies côtières (18 à 23 jours de pluie en juin : emportez un imperméable ou poncho, les grands parapluies étant interdits en tribune). Fortaleza affiche 24–31 °C, Rio (20–26 °C) et São Paulo (14–23 °C) sont doux et secs, Brasília (1 120 m) est très sec avec des nuits à 15 °C, et Porto Alegre descend à 10–19 °C.",
    },
    {
      id: "flights-timezone",
      title: "1–2 Villes de Base, Vols Intérieurs & Fuseau Unique (BRT)",
      badge: "Vols & Distances",
      body: "Les 8 villes partagent l'heure de Brasília (BRT, UTC-3 ; soit −5 h par rapport à Paris en été). Fortaleza–Porto Alegre représentant 3 193 km (~4h30 de vol), privilégiez 1 ou 2 villes de base via GOL, LATAM et Azul (hubs São Paulo GRU/CGH, Rio GIG/SDU, Brasília BSB). Par la route, seul Rio ↔ São Paulo (~430 km, car 6 h ou navette aérienne 1 h) est rapide.",
    },
    {
      id: "matchday-safety",
      title: "Métro des Stades, VTC (Uber/99) & Police Touristique (DEAT)",
      badge: "Accès Match",
      body: "Accès ferroviaire direct pour Maracanã (Ligne 2 / SuperVia), Arena Itaquera (Ligne 3-Rouge et CPTM Ligne 11 Express), Fonte Nova et Recife. Gardez votre téléphone rangé sur le trottoir en attendant un Uber ou 99 aux zones dédiées ; des commissariats spécialisés pour touristes (DEAT) existent dans les capitales hôtes.",
    },
  ],
  ctaDraw: "Calendrier des 64 Matchs, Groupes & Heures",
  ctaStadiums: "8 Stades & Climat",
  ctaTeams: "Qualifiées (29/32)",
  faqHeading: "FAQ Billets 2027, e-Visa & Voyage au Brésil",
  faqs: [
    {
      q: "Quels sont les prix en Phase 3 et comment acheter des billets Finale ou PMA ?",
      a: "Les billets Catégorie 3 débutent à 30 BRL (~5 USD ; demi-tarif 15 BRL+). Après 1 097 053 billets vendus et la clôture de la Prévente Visa, la Phase 3 grand public est ouverte du 21 déc. au 23 mars 2027 pour toutes cartes avec de nouveaux stocks sur les 64 matchs (Ouverture et Finale incluses). Les billets supporters PMA sont ouverts jusqu'au 27 janv. 2027 sur FIFA.com/tickets.",
    },
    {
      q: "Faut-il un visa pour aller au Brésil en 2027 depuis la France, l'Europe ou le Canada ?",
      a: "Les citoyens français, de l'Union européenne, du Royaume-Uni, du Mercosur, du Japon et de la Turquie sont exemptés de visa pour un séjour touristique jusqu'à 90 jours. En revanche, les citoyens du Canada, des États-Unis et de l'Australie doivent demander un e-Visa (80,90 USD sur le portail officiel brazil.vfsevisa.com ; aucun billet de match n'est exigé pour la demande).",
    },
    {
      q: "Les billets imprimés, PDF ou captures d'écran sont-ils acceptés aux stades ?",
      a: "Non. La FIFA a confirmé que les billets papier, les PDF et les captures d'écran ne seront pas acceptés aux portes. L'entrée se fera uniquement via l'application officielle FIFA Women's World Cup Tickets (disponible au plus tôt fin avril 2027 ; utilisateur 16+, acheteur 18+) avec un QR code dynamique activé quelques heures avant le coup d'envoi.",
    },
    {
      q: "Quel temps fait-il en juin et juillet dans les 8 villes hôtes brésiliennes ?",
      a: "Juin–juillet correspond à l'hiver austral. Recife et Salvador sont chaudes (27–28 °C) mais très arrosées (prévoyez un poncho imperméable plutôt qu'un parapluie). Fortaleza tourne autour de 24–31 °C, Rio (20–26 °C) et São Paulo (14–23 °C) sont doux et secs, Brasília (1 120 m) est très sec avec 15 °C le soir, et Porto Alegre descend entre 10 et 19 °C.",
    },
    {
      q: "Comment organiser ses vols intérieurs au Brésil pendant le tournoi ?",
      a: "Les 8 villes utilisent le même fuseau horaire (BRT, UTC-3), mais 3 193 km (~4h30 de vol) séparent Fortaleza de Porto Alegre. Appuyez-vous sur le calendrier officiel des 64 matchs fixé lors du tirage du 11 décembre pour réserver sur GOL, LATAM ou Azul, et choisissez 1 ou 2 villes de base. Seul le trajet Rio ↔ São Paulo (~430 km) se fait aisément en bus (6 h) ou navette aérienne (1 h).",
    },
    {
      q: "Les visiteurs étrangers ont-ils besoin d'un CPF ou de Pix pour payer au Brésil ?",
      a: "Non. Pix nécessite un compte brésilien et un CPF, mais les cartes Visa et Mastercard sans contact ainsi qu'Apple/Google Pay passent presque partout dans les 8 villes hôtes ; choisissez toujours le débit en BRL sur le terminal.",
    },
    {
      q: "Quels packs de billets existent et dans quelles villes le Brésil joue-t-il en poule ?",
      a: "Les packs Phase 1 (Team Pass dès 205 BRL, Arena Pass) ont fermé le 8 déc. ; l'Hospitalité VIP, la Phase 3 à l'unité (21 déc. – 23 mars, dès 30 BRL) et les billets PMA (jusqu'au 27 janv.) restent disponibles. Le Brésil (A1) joue le 24 juin au Maracanã (Rio), le 29 juin à l'Arena Itaquera (São Paulo) et le 4 juillet au Mané Garrincha (Brasília).",
    },
  ],
};

const DE: WwcTicketsCopy = {
  eyebrow: "FIFA Frauen-WM 2027 · Tickets, e-Visum & Brasilien-Reiseguide",
  h1: "Frauen-WM 2027 Tickets: Preise (30 BRL), Phase 3 & Brasilien-Guide",
  lead:
    "Offizielle Tickets für Brasilien 2027 (24. Juni – 25. Juli 2027) gibt es auf FIFA.com/tickets. Nach Phase 1 (596.521 in 111 Ländern), Visa-Vorverkauf (400.000+ in den ersten 9 Stunden) und Hospitality wurden über 1 Mio.+ (genau 1.097.053) Tickets verkauft (Top 5: Brasilien, USA, UK, Mexiko, Frankreich). Phase 3 im freien Verkauf (bis 23. März 2027) und PMA-Fan-Tickets (bis 27. Jan. 2027) sind JETZT OFFEN ab 30 BRL.",
  officialBannerLabel: "Jetzt Offen · Phase 3 & PMA-Fan-Tickets (1.097.053 Verkauft)",
  officialBannerText:
    "WorldCupMatchDay ist ein unabhängiger Guide und verkauft keine Tickets. Nach 1.097.053 verkauften Tickets (Maracanã-Visa-Kontingente in 70 Min. vergriffen) startete Phase 3 am 21. Dez. um 14:00 MEZ (10:00 BRT) für alle Karten mit neuen Kontingenten für alle 64 Spiele (18+, max. 10/Spiel, 100/Haushalt). PMA-Tickets laufen bis 27. Jan. 2027; Hospitality auf FIFA.com/hospitality.",
  officialPortalCta: "Zu FIFA.com/tickets ↗",
  phasesHeading: "Offizielle FIFA-Verkaufsphasen & Preise ab 30 BRL (~5 $)",
  phasesLead:
    "Nach 596.521 Tickets in Phase 1 brachte der Visa-Vorverkauf (14.–21. Dez.) über 400.000+ Verkäufe in 9 Stunden — insgesamt 1 Mio.+ (1.097.053 Tickets). Jetzt offen: Phase 3 im freien Verkauf (bis 23. März 2027) und PMA-Fan-Tickets (bis 27. Jan. 2027). Top-5-Nachfrage in der K.-o.-Runde: Viertelfinale, Halbfinale & Finale im Maracanã, Viertelfinale in Belo Horizonte und Achtelfinale in Fortaleza.",
  phasesTableCaption: "Offizieller Ticket-Verkaufskalender — FIFA Frauen-WM 2027",
  colPhase: "Verkaufsphase",
  colTiming: "Offizielles Zeitfenster",
  colAccess: "Berechtigung & Format",
  colDetails: "Spiele & Preisdetails",
  statusCompleted: "Abgeschlossen",
  statusNext: "Jetzt Offen",
  statusUpcoming: "Nächste Phase",
  phases: [
    {
      id: "packages",
      phase: "Phase 1 — Mehrfach-Ticketpakete",
      timing: "1. – 8. Dez. 2026",
      access: "First-come, first-served auf FIFA.com/tickets",
      details:
        "596.521 verkaufte Tickets in 111 Ländern. Der Brazil Team Pass (ab 205 BRL / ~36 $ für 24. Juni Rio, 29. Juni São Paulo, 4. Juli Brasília) war in 90 Minuten vergriffen.",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "Phase 2 — Exklusiver Visa-Vorverkauf (Alle 64 Spiele)",
      timing: "14. Dez. (10:00 BRT) – 21. Dez. 2026 (06:00 BRT / 10:00 MEZ)",
      access: "Berechtigte Visa-Karten (+ PIX) · Beendet am 21. Dez.",
      details:
        "400.000+ Tickets in 9 Stunden (Gesamtstand 1.097.053, über 1 Mio.+); Visa-Kontingente für Eröffnung & Maracanã-Finale nach 70 Min. vergriffen.",
      status: "completed",
    },
    {
      id: "general-public",
      phase: "Phase 3 — Freier Verkauf (Einzeltickets)",
      timing: "21. Dez. 2026 (14:00 MEZ / 10:00 BRT) – 23. März 2027 (10:00 BRT)",
      access: "Alle Fans & Zahlungsarten (Visa, Mastercard, PIX in Brasilien)",
      details:
        "Jetzt offen mit neuen Kontingenten für alle 64 Partien inkl. Eröffnung & Maracanã-Finale (Kat. 1–3 ab 30 BRL / ~5 $, Halbpreis 15 BRL+; max. 10/Spiel, 100/Haushalt).",
      status: "next",
    },
    {
      id: "pma-supporters",
      phase: "PMA-Fan-Tickets (Nationalteam-Blöcke)",
      timing: "21. Dez. 2026 (10:00 BRT / 14:00 MEZ) – 27. Jan. 2027 (10:00 BRT / 14:00 MEZ)",
      access: "Fans der 29 qualifizierten Teams · Karte ‚PMA Supporter Tickets‘",
      details:
        "Gruppenspiel-Plätze zusammen mit Fans der eigenen Nation (Kat. 1–3; PMA-Limit max. 4 Tickets/Spiel — Familien/Gruppen mit 5–10 Personen nutzen das 10er-Kontingent in Phase 3). K.-o.-Runde nach Qualifikation; die letzten 3 Playoff-Sieger erhalten die Last Qualifiers Sales Phase.",
      status: "next",
    },
    {
      id: "last-minute",
      phase: "Phase 4 — Last Qualifiers, Last-Minute & Wiederverkauf",
      timing: "Frühjahr 2027 bis 25. Juli 2027",
      access: "FIFA.com/tickets & Offizielle FIFA-Wiederverkaufsplattform",
      details:
        "Eigene Phase für die 3 Playoff-Gewinner aus Rabat (26. Feb.), Restkontingente und verifizierter Weiterverkauf über die offizielle Ticket-App.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "Bestätigte FIFA-Einstiegspreise: Kategorie 3 ab 30 BRL (~5 USD); halber Preis (meia-entrada ab 15 BRL) für Studierende, Senioren (60+) und CadÚnico-Berechtigte in Brasilien (Lei nº 15.421/2026). PIX-Zahlung für Einwohner Brasiliens auf FIFA.com/tickets freigeschaltet.",
  rulesHeading: "5 Verbindliche FIFA-Regeln & Mobile-Ticket-Pflicht",
  rules: [
    {
      title: "Kostenlose FIFA ID, Mindestalter 18 Jahre & 10/100-Ticketlimit:",
      body: "Ticketkäufer müssen mindestens 18 Jahre alt sein und eine FIFA ID auf FIFA.com/tickets anlegen. Offiziell gilt ein Limit von maximal 10 Tickets pro Spiel und insgesamt 100 Tickets pro Haushalt.",
    },
    {
      title: "Nur per Smartphone-App — keine Ausdrucke, PDFs oder Screenshots:",
      body: "Papierausdrucke, PDF-Dateien und Bildschirmfotos werden am Stadiontor NICHT akzeptiert. Alle Tickets laufen über die offizielle App FIFA Women's World Cup Tickets (Release frühestens Ende April 2027; App-Nutzer ab 16 Jahren, dynamischer QR-Code wenige Stunden vor Einlass).",
    },
    {
      title: "Kein Verkauf an Stadionkassen:",
      body: "Während der gesamten WM gibt es an den 8 Stadien keinen Vor-Ort-Kassenverkauf.",
    },
    {
      title: "Phase 1–2 beendet · Phase 3, PMA & Hospitality offen:",
      body: "Phase 1 (beendet am 8. Dez.) und der Visa-Vorverkauf (beendet am 21. Dez.) erreichten zusammen 1.097.053 verkaufte Tickets. Jetzt offen: Phase 3 (21. Dez. – 23. März 2027), PMA-Fan-Tickets (21. Dez. – 27. Jan. 2027) und FIFA.com/hospitality.",
    },
    {
      title: "Nur die offizielle FIFA-Wiederverkaufsplattform nutzen:",
      body: "Meide nicht autorisierte Zweitmarkt-Plattformen, da inoffizielle Transfers zur Sperrung des digitalen Tickets führen können.",
    },
  ],
  travelHeading: "Visafreiheit / e-Visum, Winterklima, Inlandsflüge & BRL-Tipps",
  travelLead:
    "Praxiswissen für Fans aus Deutschland, Österreich, der Schweiz und Übersee zu Einreise, Regenzeit im Nordosten vs. Winterkälte im Süden, Inlandsflügen und Zahlungen in Brasilianischen Real (BRL).",
  travelCards: [
    {
      id: "evisa-entry",
      title: "Visafrei (DACH/EU/UK) vs. 80,90-$ e-Visum (USA/Kanada/Australien)",
      badge: "Pass & Einreise",
      body: "Staatsangehörige aus Deutschland, Österreich, der Schweiz, der gesamten EU, Großbritannien, Mercosur, Japan und der Türkei reisen bis zu 90 Tage visafrei nach Brasilien ein. Reisende mit US-, kanadischem oder australischem Pass benötigen seit dem 10. April 2025 ein Online-e-Visum (80,90 USD ausschließlich über brazil.vfsevisa.com; ein WM-Ticket ist für den Visumantrag nicht erforderlich).",
    },
    {
      id: "brl-currency",
      title: "Währung: Brasilianischer Real (BRL / R$) & Kartentipp",
      badge: "Bezahlen vor Ort",
      body: "Gezahlt wird in Brasilianischen Real (BRL, R$). Kontaktlose Visa- und Mastercard-Karten (sowie Apple Pay und Google Pay) funktionieren in allen 8 Spielorten fast überall. Wähle am Kartenterminal immer Abrechnung in ‚BRL‘, um 4–7 % Wechselkursaufschlag zu vermeiden.",
    },
    {
      id: "pix-note",
      title: "Keine CPF nötig: Pix vs. Gebührenfreie Reisekarten & ATMs",
      badge: "Geld & Sicherheit",
      body: "Das lokale Sofortsystem Pix setzt ein brasilianisches Konto samt CPF-Steuernummer voraus. Internationale Fans brauchen keine CPF: Nimm zwei gebührenfreie Kredit-/Debitkarten mit und hebe Bargeld nur an Automaten in Flughäfen oder Einkaufszentren ab.",
    },
    {
      id: "winter-packing",
      title: "Juni–Juli-Wetter: Nordost-Regenzeit vs. 10 °C im Süden",
      badge: "Klima & Gepäck",
      body: "In Recife und Salvador ist es warm (27–28 °C), aber Juni ist Hauptregenzeit an der Atlantikküste (18–23 Regentage – Regenjacke/Poncho einpacken, da Schirme im Stadion verboten sind). Fortaleza ist heiß (24–31 °C), Rio (20–26 °C) und São Paulo (14–23 °C) sind mild und trocken, Brasília (1.120 m) hat sehr trockene Luft und 15-°C-Nächte, und Porto Alegre kühlt auf winterliche 10–19 °C ab.",
    },
    {
      id: "flights-timezone",
      title: "1–2 Basisstädte, Inlandsflüge & Einheitliche Zeitzone (BRT)",
      badge: "Flüge & Routen",
      body: "Alle 8 Spielorte nutzen die Brasília-Zeit (BRT, UTC-3; im Sommer 5 Stunden hinter MESZ). Da Fortaleza und Porto Alegre 3.193 km (~4,5 Flugstunden) trennen, plane mit 1–2 Basisstädten über GOL, LATAM und Azul (Drehkreuze São Paulo GRU/CGH, Rio GIG/SDU, Brasília BSB). Auf dem Landweg lohnt sich nur Rio ↔ São Paulo (~430 km, 6 Std. Fernbus oder 1 Std. Shuttleflug).",
    },
    {
      id: "matchday-safety",
      title: "Stadion-Metro, Uber/99 & Touristenpolizei (DEAT)",
      badge: "Spieltags-Transfer",
      body: "Direkte Bahn-/Metroanbindung besteht am Maracanã (Linie 2 / SuperVia), der Arena Itaquera (Linie 3-Rot & CPTM-Express Linie 11), Fonte Nova und in Recife. Halte das Smartphone am Straßenrand beim Einsteigen in Uber/99 in der Tasche; in den Spielorten hilft zudem die spezialisierte Touristenpolizei (DEAT).",
    },
  ],
  ctaDraw: "Alle 64 Spiele, Gruppen & Anstoßzeiten",
  ctaStadiums: "8 Stadien & Klimamatrix",
  ctaTeams: "Qualifizierte Teams (29/32)",
  faqHeading: "FAQ zu Tickets, Einreise & Brasilien-Reise 2027",
  faqs: [
    {
      q: "Was kosten die Tickets in Phase 3 und wie funktionieren Final- & PMA-Fan-Tickets?",
      a: "Einzeltickets in Kategorie 3 starten ab 30 BRL (~5 USD; meia-entrada ab 15 BRL). Nach 1.097.053 verkauften Tickets und dem Ende des Visa-Vorverkaufs ist Phase 3 vom 21. Dez. bis 23. März 2027 für alle Karten mit neuen Kontingenten für alle 64 Spiele inkl. Eröffnung und Finale offen. PMA-Fan-Tickets laufen bis 27. Jan. 2027 auf FIFA.com/tickets.",
    },
    {
      q: "Brauchen Fans aus Deutschland, Österreich, der Schweiz oder den USA ein Visum für Brasilien?",
      a: "Reisende aus Deutschland, Österreich, der Schweiz, der EU, Großbritannien, Mercosur, Japan und der Türkei benötigen für touristische Aufenthalte bis 90 Tage kein Visum. Staatsbürger der USA, Kanadas und Australiens brauchen seit dem 10. April 2025 ein Online-e-Visum (80,90 USD über brazil.vfsevisa.com; ein Match-Ticket ist für den Antrag nicht nötig).",
    },
    {
      q: "Werden ausgedruckte Tickets, PDFs oder Screenshots am Stadion akzeptiert?",
      a: "Nein. Laut FIFA sind Papierausdrucke, PDFs und Screenshots an den Drehkreuzen ungültig. Der Zutritt erfolgt ausschließlich über die offizielle App FIFA Women's World Cup Tickets (verfügbar frühestens Ende April 2027; App-Nutzung ab 16+, Kauf ab 18+) mit dynamischem QR-Code wenige Stunden vor Stadionöffnung.",
    },
    {
      q: "Wie ist das Wetter im Juni und Juli in den 8 brasilianischen Spielorten?",
      a: "Juni und Juli liegen im brasilianischen Winter. Recife und Salvador sind warm (27–28 °C), erleben aber ihre regenreichste Zeit (Regenponcho statt Schirm mitnehmen). Fortaleza liegt bei 24–31 °C, Rio (20–26 °C) und São Paulo (14–23 °C) sind mild und trocken, Brasília (1.120 m) ist sehr trocken mit kühlen 15-°C-Abenden, und im südlichen Porto Alegre wird es mit 10–19 °C winterlich frisch.",
    },
    {
      q: "Wie plant man Inlandsflüge zwischen den WM-Spielorten am besten?",
      a: "Alle 8 Städte liegen in derselben Zeitzone (BRT, UTC-3), doch zwischen Fortaleza und Porto Alegre liegen 3.193 km (~4,5 Flugstunden). Nutze den am 11. Dezember bestätigten 64-Spiele-Plan für Buchungen bei GOL, LATAM oder Azul und wähle 1–2 feste Basisstädte. Über Land ist nur Rio ↔ São Paulo (~430 km, 6 Std. Bus oder 1 Std. Flug) sinnvoll.",
    },
    {
      q: "Brauchen ausländische Besucher eine CPF-Nummer oder Pix zum Bezahlen?",
      a: "Nein. Pix ist auf brasilianische Konten mit CPF beschränkt; internationale Fans zahlen problemlos kontaktlos per Visa, Mastercard, Apple Pay oder Google Pay. Am Terminal immer Abrechnung in BRL wählen und Bargeld nur in Einkaufszentren oder Flughäfen abheben.",
    },
    {
      q: "Welche WM-2027-Ticketpakete gibt es und wo spielt Gastgeber Brasilien?",
      a: "Phase-1-Pakete (Team Pass ab 205 BRL, Arena Pass) endeten am 8. Dez.; VIP-Hospitality, Phase-3-Einzeltickets (21. Dez. – 23. März, ab 30 BRL) und PMA-Fan-Tickets (bis 27. Jan.) sind offen. Brasilien (A1) spielt am 24. Juni im Maracanã (Rio), am 29. Juni in der Arena Itaquera (São Paulo) und am 4. Juli im Mané Garrincha (Brasília).",
    },
  ],
};

const AR: WwcTicketsCopy = {
  eyebrow: "كأس العالم للسيدات 2027 · التذاكر الرسمية والتأشيرة ودليل البرازيل",
  h1: "تذاكر كأس العالم للسيدات 2027: الأسعار (30 ريالاً) والمرحلة 3 ودليل السفر",
  lead:
    "تُباع التذاكر الرسمية لمونديال البرازيل 2027 (24 يونيو – 25 يوليو 2027) عبر \u2066FIFA.com/tickets\u2069، وقد تجاوز الإجمالي مليون+ تذكرة ليصل رسمياً إلى 1,097,053 تذكرة مباعة عبر المرحلة 1 (596,521 تذكرة في 111 دولة) وبيع Visa المسبق (400,000+ في أول 9 ساعات) والضيافة (أكثر 5 دول شراءً: البرازيل، أمريكا، بريطانيا، المكسيك، فرنسا). المرحلة 3 العامة (حتى 23 مارس 2027) وتذاكر مشجعي PMA (حتى 27 يناير 2027) مفتوحة الآن من 30 ريالاً.",
  officialBannerLabel: "مفتوح الآن · المرحلة 3 العامة وتذاكر PMA (1,097,053 تذكرة)",
  officialBannerText:
    "موقع WorldCupMatchDay دليل تحريري مستقل ولا يبيع التذاكر. بعد بيع 1,097,053 تذكرة (نفدت حصص Visa للافتتاح والنهائي خلال 70 دقيقة)، فُتحت المرحلة 3 العامة يوم 21 ديسمبر (10:00 برازيليا / 16:00 مكة) لجميع البطاقات مع دفعات إضافية لجميع الـ64 مباراة (18+، حد 10 للمباراة / 100 للأسرة). وتستمر تذاكر PMA حتى 27 يناير 2027.",
  officialPortalCta: "زيارة \u2066FIFA.com/tickets\u2069 ↗",
  phasesHeading: "مراحل بيع تذاكر الفيفا الرسمية والأسعار من 30 ريالاً برازيلياً",
  phasesLead:
    "بعد بيع 596,521 تذكرة في المرحلة الأولى، أضاف بيع Visa المسبق (14–21 ديسمبر) أكثر من 400,000+ تذكرة في 9 ساعات ليصل الإجمالي الرسمي إلى أكثر من مليون+ (1,097,053 تذكرة). المفتوح الآن: المرحلة 3 العامة (حتى 23 مارس 2027) وتذاكر مشجعي PMA (حتى 27 يناير 2027). أكثر 5 مباريات إقصائية طلباً: ربع ونصف النهائي والنهائي في ماراكانا، وربع النهائي في مينيراو، وثمن النهائي في كاستيلاو.",
  phasesTableCaption: "الجدول الرسمي لمراحل بيع تذاكر كأس العالم للسيدات 2027",
  colPhase: "مرحلة البيع",
  colTiming: "الفترة الرسمية",
  colAccess: "الأهلية والآلية",
  colDetails: "المباريات والأسعار",
  statusCompleted: "مكتملة",
  statusNext: "مفتوح الآن",
  statusUpcoming: "المرحلة القادمة",
  phases: [
    {
      id: "packages",
      phase: "المرحلة 1 — باقات المباريات المتعددة",
      timing: "1 – 8 ديسمبر 2026",
      access: "أسبقية الحجز عبر \u2066FIFA.com/tickets\u2069",
      details:
        "بيع 596,521 تذكرة في 111 دولة؛ نفدت باقة Brazil Team Pass (من 205 ريالات لمباريات 24 يونيو ريو و29 يونيو ساو باولو و4 يوليو برازيليا) خلال 90 دقيقة.",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "المرحلة 2 — البيع المسبق الحصري لحاملي Visa (الـ64 مباراة)",
      timing: "14 ديسمبر (10:00 برازيليا) – 21 ديسمبر 2026 (06:00 برازيليا / 12:00 مكة)",
      access: "بطاقات Visa المؤهلة (+ PIX) · أُغلقت في 21 ديسمبر",
      details:
        "400,000+ تذكرة خلال 9 ساعات (الإجمالي الرسمي 1,097,053 تذكرة، أكثر من مليون+)؛ نفدت حصص Visa للافتتاح ونهائي ماراكانا في 70 دقيقة.",
      status: "completed",
    },
    {
      id: "general-public",
      phase: "المرحلة 3 — البيع العام للجمهور (تذاكر فردية)",
      timing: "21 ديسمبر 2026 (16:00 مكة / 10:00 برازيليا) – 23 مارس 2027 (10:00 برازيليا)",
      access: "جميع المشجعين والبطاقات (Visa وMastercard وPIX في البرازيل)",
      details:
        "مفتوحة الآن بدفعات إضافية لجميع المباريات الـ64 بما فيها الافتتاح ونهائي ماراكانا (الفئات 1–3 من 30 ريالاً / ~5$، وmeia-entrada من 15 ريالاً؛ حد 10 للمباراة / 100 للأسرة).",
      status: "next",
    },
    {
      id: "pma-supporters",
      phase: "تذاكر مشجعي PMA (مدرجات المنتخبات)",
      timing: "21 ديسمبر 2026 (10:00 برازيليا) – 27 يناير 2027 (10:00 برازيليا)",
      access: "مشجعو المنتخبات الـ29 المتأهلة · بطاقة PMA Supporter Tickets",
      details:
        "مقاعد دور المجموعات مجتمعة مع مشجعي نفس المنتخب (الفئات 1–3؛ بحد أقصى 4 تذاكر للمباراة في حصة PMA — للعائلات من 5 إلى 10 أشخاص يُنصح بالمرحلة 3 العامة التي تتيح حتى 10 تذاكر للمباراة). الأدوار الإقصائية بعد التأهل، وللمتأهلات الثلاث من الملحق مرحلة Last Qualifiers.",
      status: "next",
    },
    {
      id: "last-minute",
      phase: "المرحلة 4 — المتأهلات الأخيرات واللحظة الأخيرة وإعادة البيع",
      timing: "ربيع 2027 حتى 25 يوليو 2027",
      access: "\u2066FIFA.com/tickets\u2069 ومنصة إعادة البيع الرسمية للفيفا",
      details:
        "مرحلة مخصصة لمنتخبات الملحق الثلاثة المتأهلة من الرباط (26 فبراير)، المقاعد المتبقية وإعادة البيع الرسمية عبر التطبيق الرقمي.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "الأسعار المؤكدة من الفيفا: الفئة 3 من 30 ريالاً (~5 دولارات)، مع meia-entrada بنصف السعر (من 15 ريالاً) للطلاب وكبار السن (60+) ومسجلي CadÚnico في البرازيل (Lei nº 15.421/2026)، ودعم الدفع عبر PIX داخل البرازيل.",
  rulesHeading: "5 قواعد إلزامية من الفيفا وتطبيق التذاكر الرقمي",
  rules: [
    {
      title: "حساب FIFA ID مجاني، عمر 18+ وحد 10/100 تذكرة:",
      body: "يشترط أن لا يقل عمر المشتري عن 18 عاماً مع تسجيل FIFA ID عبر \u2066FIFA.com/tickets\u2069، وبحد أقصى 10 تذاكر لكل مباراة و100 تذكرة إجمالاً لكل عنوان أسرة.",
    },
    {
      title: "دخول عبر تطبيق الهاتف فقط — لا تُقبل التذاكر المطبوعة أو PDF أو لقطات الشاشة:",
      body: "لن تُقبل الأوراق المطبوعة أو ملفات PDF أو صور الشاشة عند بوابات الملاعب. تصدر جميع التذاكر عبر التطبيق الرسمي FIFA Women's World Cup Tickets (يُطرح في أواخر أبريل 2027 كأقرب موعد؛ عمر المستخدم 16+ ورمز QR ديناميكي يُفعّل قبل فتح البوابات بساعات).",
    },
    {
      title: "لا توجد شبابيك بيع تذاكر في الملاعب:",
      body: "لا تُباع أي تذاكر ورقية أو فورية عند الملاعب الثمانية طوال فترة البطولة.",
    },
    {
      title: "انتهاء المرحلتين 1 و2 · المرحلة 3 وPMA والضيافة متاحة الآن:",
      body: "أُغلقت باقات المرحلة 1 (8 ديسمبر) وبيع Visa المسبق (21 ديسمبر) بإجمالي 1,097,053 تذكرة مباعة. وتبقى المرحلة 3 العامة (21 ديسمبر – 23 مارس 2027)، وتذاكر مشجعي PMA (21 ديسمبر – 27 يناير 2027)، والضيافة الرسمية عبر \u2066FIFA.com/hospitality\u2069 مفتوحة الآن.",
    },
    {
      title: "استخدم منصة إعادة البيع الرسمية للفيفا فقط:",
      body: "تجنب مواقع الوسطاء غير المعتمدين لتفادي إلغاء التذكرة الرقمية تلقائياً.",
    },
  ],
  travelHeading: "تأشيرة البرازيل وطقس يونيو–يوليو والرحلات الداخلية وعملة BRL",
  travelLead:
    "دليل عملي للمشجعين المسافرين بين 24 يونيو و25 يوليو 2027 حول التأشيرة الإلكترونية والإعفاءات، وأمطار الشمال الشرقي مقابل برودة الجنوب، والطيران الداخلي والدفع بالريال البرازيلي.",
  travelCards: [
    {
      id: "evisa-entry",
      title: "التأشيرة الإلكترونية (80.90 دولاراً) والإعفاء من التأشيرة",
      badge: "الجوازات والتأشيرات",
      body: "منذ 10 أبريل 2025، يحتاج حاملو جوازات الولايات المتحدة وكندا وأستراليا إلى تأشيرة إلكترونية مسبقة (80.90 دولاراً حصرياً عبر البوابة الرسمية \u2066brazil.vfsevisa.com\u2069؛ ولا يُشترط امتلاك تذكرة مباراة للتقديم). بينما يدخل مواطنو المغرب (حتى 90 يوماً بدون تأشيرة سياحية)، والاتحاد الأوروبي، والمملكة المتحدة، وتركيا، واليابان، ودول ميركوسور بدون تأشيرة لمدة تصل إلى 90 يوماً (يُنصح لمواطني باقي الدول بمراجعة القنصلية البرازيلية مبكراً).",
    },
    {
      id: "brl-currency",
      title: "العملة: الريال البرازيلي (BRL / R$) ونصيحة الدفع",
      badge: "البطاقات والدفع",
      body: "العملة الرسمية هي الريال البرازيلي (BRL، الرمز R$). بطاقات Visa وMastercard اللاتلامسية وApple/Google Pay مقبولة في كافة المدن الثماني؛ اختر دائماً الخصم بعملة BRL على جهاز الدفع لتفادي عمولات التحويل.",
    },
    {
      id: "pix-note",
      title: "لا حاجة لرقم CPF: نظام Pix مقابل البطاقات الدولية",
      badge: "الأمان المالي",
      body: "يستخدم السكان نظام Pix المرتبط بحساب محلي ورقم CPF، لكن السائح الأجنبي لا يحتاج إلى CPF؛ احمل بطاقتين دوليتين واسحب النقد فقط من أجهزة الصراف داخل المطارات أو المراكز التجارية.",
    },
    {
      id: "winter-packing",
      title: "طقس يونيو–يوليو: أمطار ريسيفي وسلفادور مقابل 10°م جنوباً",
      badge: "شتاء البرازيل",
      body: "ريسيفي وسلفادور دافئتان (27–28°م) لكنهما في ذروة موسم الأمطار الساحلي (18–23 يوماً ماطراً في يونيو — احمل معطف مطر خفيف لأن المظلات الطويلة مقيدة في المدرجات). فورتاليزا حارة (24–31°م)، وريو (20–26°م) وساو باولو (14–23°م) معتدلتان وجافتان، وبرازيليا (1,120 م) جافة جداً بليالٍ حول 15°م، بينما تنخفض بورتو أليغري جنوباً إلى 10–19°م وتتطلب سترة شتوية.",
    },
    {
      id: "flights-timezone",
      title: "قاعدة مدينتين، الطيران الداخلي وتوقيت موحّد (BRT)",
      badge: "الطيران والمسافات",
      body: "تشترك المدن الثماني في توقيت برازيليا (BRT، UTC-3). ونظراً لأن المسافة بين فورتاليزا وبورتو أليغري تبلغ 3,193 كم (~4.5 ساعات طيران)، اختر مدينة أو مدينتين كقاعدة إقامة عبر شركات GOL وLATAM وAzul، وخطّط لرحلاتك الداخلية وفق جدول المباريات الـ64 الرسمي المُعتمد في قرعة 11 ديسمبر. برياً، يقتصر التنقل السهل على خط ريو ↔ ساو باولو (~430 كم، حافلة 6 ساعات أو طيران ساعة).",
    },
    {
      id: "matchday-safety",
      title: "قطارات الملاعب وتطبيقات Uber/99 وشرطة السياحة (DEAT)",
      badge: "تنقل يوم المباراة",
      body: "تصل خطوط المترو والقطار مباشرة إلى ماراكانا (ريو) وأرينا إيتاكيرا (ساو باولو) وفونتي نوفا وريسيفي. احتفظ بهاتفك في جيبك على الرصيف أثناء انتظار Uber أو 99 في النقاط المخصصة، وتتوفر شرطة دعم السياح (DEAT) في المدن المستضيفة.",
    },
  ],
  ctaDraw: "جدول الـ64 مباراة والمجموعات والمواعيد",
  ctaStadiums: "8 ملاعب ومصفوفة الطقس",
  ctaTeams: "المنتخبات المتأهلة (29/32)",
  faqHeading: "الأسئلة الشائعة: التذاكر والتأشيرة والسفر إلى البرازيل",
  faqs: [
    {
      q: "كم أسعار تذاكر المرحلة 3 وكيف أحصل على تذاكر النهائي وPMA؟",
      a: "تبدأ تذاكر الفئة 3 من 30 ريالاً (~5 دولارات؛ وmeia-entrada من 15 ريالاً). بعد بيع 1,097,053 تذكرة وإغلاق بيع Visa المسبق، فُتحت المرحلة 3 العامة يوم 21 ديسمبر حتى 23 مارس 2027 لجميع البطاقات بدفعات جديدة للـ64 مباراة بما فيها الافتتاح والنهائي، كما تستمر تذاكر مشجعي PMA حتى 27 يناير 2027 عبر \u2066FIFA.com/tickets\u2069.",
    },
    {
      q: "هل يحتاج المشجعون إلى تأشيرة دخول للبرازيل في 2027 وهل التذكرة شرط للتقديم؟",
      a: "حاملو جوازات الولايات المتحدة وكندا وأستراليا يحتاجون إلى التأشيرة الإلكترونية (80.90 دولاراً عبر البوابة الرسمية \u2066brazil.vfsevisa.com\u2069)، وتؤكد الفيفا أن تذكرة المباراة ليست شرطاً للتقديم. أما مواطنو المغرب والاتحاد الأوروبي والمملكة المتحدة وتركيا واليابان ودول ميركوسور فيدخلون البرازيل بدون تأشيرة سياحية حتى 90 يوماً.",
    },
    {
      q: "هل تُقبل التذاكر الورقية المطبوعة أو ملفات PDF أو لقطات الشاشة عند الملاعب؟",
      a: "لا. أكدت الفيفا عدم قبول أي تذاكر مطبوعة أو PDF أو صور شاشة عند البوابات. يتم الدخول حصرياً عبر تطبيق FIFA Women's World Cup Tickets الرسمي (يُطرح في أواخر أبريل 2027 كأقرب موعد؛ عمر حامل التطبيق 16+ والمشتري 18+) برمز QR ديناميكي يتفعل قبل فتح الأبواب بساعات.",
    },
    {
      q: "كيف يكون الطقس في مدن البرازيل الثماني خلال يونيو ويوليو؟",
      a: "يونيو ويوليو هما فصل الشتاء في البرازيل: ريسيفي وسلفادور دافئتان (27–28°م) لكنهما في موسم أمطار غزيرة (احمل معطف مطر بدلاً من المظلة)، وفورتاليزا حارة (24–31°م)، وريو (20–26°م) وساو باولو (14–23°م) معتدلتان، وبرازيليا جافة بليالٍ حول 15°م، بينما تنخفض الحرارة في بورتو أليغري جنوباً إلى 10–19°م.",
    },
    {
      q: "كيف أخطط للرحلات الجوية الداخلية بين المدن المستضيفة؟",
      a: "تعمل المدن الثماني بتوقيت موحد (BRT، UTC-3)، لكن المسافة بين فورتاليزا وبورتو أليغري تصل إلى 3,193 كم (~4.5 ساعات طيران). اعتمد على جدول الـ64 مباراة المؤكد في قرعة 11 ديسمبر لحجز طيران GOL أو LATAM أو Azul، واختر مدينة أو مدينتين كقاعدة.",
    },
    {
      q: "هل يحتاج الزائر الأجنبي إلى رقم CPF أو نظام Pix للدفع في البرازيل؟",
      a: "لا، نظام Pix مخصص للحسابات البرازيلية المزودة برقم CPF. يمكن للزوار الدفع في كل مكان تقريباً ببطاقات Visa وMastercard اللاتلامسية مع اختيار الدفع بعملة BRL دائماً.",
    },
    {
      q: "ما هي باقات تذاكر كأس العالم للسيدات 2027 وأين يلعب منتخب البرازيل؟",
      a: "أُغلقت باقات المرحلة الأولى (Team Pass وArena Pass) في 8 ديسمبر، وتستمر باقات الضيافة الرسمية VIP مع المرحلة 3 العامة (21 ديسمبر – 23 مارس، من 30 ريالاً) وتذاكر مشجعي PMA (حتى 27 يناير). تواجه البرازيل (A1) نيوزيلندا يوم 24 يونيو في ماراكانا، وكوريا الشمالية يوم 29 يونيو في ساو باولو، والمسار 1 يوم 4 يوليو في برازيليا.",
    },
  ],
};

const JA: WwcTicketsCopy = {
  eyebrow: "2027 FIFA女子ワールドカップ · 公式チケット・ビザ・現地観戦ガイド",
  h1: "2027女子W杯チケット：価格（30レアル〜）・第3期一般販売・旅行ガイド",
  lead:
    "ブラジル2027（2027年6月24日〜7月25日）の公式チケットはFIFA.com/tickets限定で販売され、第1期（596,521枚・111カ国）、Visa先行販売（初日9時間で400,000枚+）、公式ホスピタリティの合計は100万枚を突破し公式発表1,097,053枚に達しました（上位5カ国：ブラジル、米国、英国、メキシコ、フランス）。第3期一般販売（2027年3月23日まで）とPMAサポーターチケット（2027年1月27日まで）が現在販売中です。",
  officialBannerLabel: "販売中 · 第3期一般販売＆PMA枠（累計1,097,053枚）",
  officialBannerText:
    "WorldCupMatchDayは独立系編集ガイドでありチケット販売は行いません。累計1,097,053枚の販売（開幕戦・決勝Visa枠は70分で完売）を経て、12月21日 10:00 BRT（22:00 JST）より全カード対応の第3期一般販売が追加在庫付きで開始されました（18歳以上・1試合最大10枚／1世帯100枚）。PMA枠は2027年1月27日まで受付中です。",
  officialPortalCta: "FIFA.com/tickets を開く ↗",
  phasesHeading: "FIFA公式チケット販売フェーズ＆最低価格30レアル（約5ドル）",
  phasesLead:
    "第1期（596,521枚）に続き、Visa先行販売（12/14〜21）は初日9時間で400,000枚+を追加し累計100万枚超（公式1,097,053枚）を達成しました。現在は第3期一般販売（3/23まで）とPMAサポーターチケット（1/27まで）が受付中。人気上位5カードはリオ準々決勝・準決勝・決勝、ベロオリゾンテ準々決勝、フォルタレザR16です。",
  phasesTableCaption: "2027 FIFA女子ワールドカップ 公式チケット販売カレンダー",
  colPhase: "販売フェーズ",
  colTiming: "公式期間（現地BRT / 日本時間）",
  colAccess: "対象・購入方式",
  colDetails: "対象試合・価格ハイライト",
  statusCompleted: "終了",
  statusNext: "販売中",
  statusUpcoming: "次回フェーズ",
  phases: [
    {
      id: "packages",
      phase: "フェーズ1 — 複数試合パッケージ",
      timing: "2026年12月1日〜8日",
      access: "FIFA.com/tickets 先着順",
      details:
        "111カ国で596,521枚を販売。開催国ブラジルのグループ3試合（6/24リオ、6/29サンパウロ、7/4ブラジリア・205レアル〜）を対象としたBrazil Team Passは90分で完売。",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "フェーズ2 — Visa限定先行販売（全64試合の単券）",
      timing: "12月14日 10:00 BRT 〜 12月21日 06:00 BRT（18:00 JST）",
      access: "対象Visaカード（ブラジル国内はPIX対応） · 12/21終了",
      details:
        "最初の9時間で400,000枚+を販売（累計100万枚超・公式1,097,053枚に到達）。マラカナン開幕戦と決勝のVisa枠は70分で完売。",
      status: "completed",
    },
    {
      id: "general-public",
      phase: "フェーズ3 — 一般販売（単券）",
      timing: "2026年12月21日 22:00 JST（10:00 BRT）〜 2027年3月23日 10:00 BRT",
      access: "全ファン・主要決済手段（Visa・Mastercard・ブラジルPIX等）",
      details:
        "開幕戦・マラカナン決勝含む全64試合の追加在庫を販売中（カテゴリー1〜3、30レアル〜、meia-entrada 15レアル〜、1試合最大10枚・1世帯100枚）。",
      status: "next",
    },
    {
      id: "pma-supporters",
      phase: "PMAサポーターチケット（代表国応援席）",
      timing: "2026年12月21日 10:00 BRT 〜 2027年1月27日 10:00 BRT",
      access: "出場決定29カ国のサポーター · 「PMA Supporter Tickets」カード",
      details:
        "グループリーグを同じ国のファン同士でまとまって観戦できる専用枠（カテゴリー1〜3、PMA枠は1試合上限4枚。5〜10名の家族・グループは1試合10枚まで買えるフェーズ3一般販売が有利）。決勝T分は進出決定後、PO勝者3カ国はLast Qualifiers Sales Phaseで販売。",
      status: "next",
    },
    {
      id: "last-minute",
      phase: "フェーズ4 — PO勝者枠・直前販売＆FIFA公式リセール",
      timing: "2027年春〜7月25日",
      access: "FIFA.com/tickets・FIFA公式リセールプラットフォーム",
      details:
        "2月26日ラバトの大陸間プレーオフ勝者3カ国向け専用販売、直前残席放出、公式アプリ経由の定価公式リセール。",
      status: "upcoming",
    },
  ],
  pricingNote:
    "FIFA公式確認価格：カテゴリー3は30レアル（約5米ドル）〜、ブラジル法（Lei nº 15.421/2026）により学生・60歳以上・CadÚnico対象者は半額のmeia-entrada（15レアル〜）。ブラジル国内購入者はFIFA.com/ticketsでPIX決済も利用可能です。",
  rulesHeading: "購入前に必読のFIFA公式ルール＆モバイルアプリ入場規定（5項目）",
  rules: [
    {
      title: "無料FIFA ID登録・購入者18歳以上・10/100枚の上限:",
      body: "チケット購入者は18歳以上で、FIFA.com/ticketsにて無料FIFA IDの登録が必要です。FIFA規定により1試合最大10枚、1世帯（登録住所）通算100枚までに制限されています。",
    },
    {
      title: "スマホアプリ限定入場 — 紙の印刷・PDF・スクショは入場不可:",
      body: "紙に印刷したチケット、PDFファイル、画面のスクリーンショットはゲートで一切認められません。2027年4月下旬以降に配信される公式アプリ「FIFA Women's World Cup Tickets」（利用者16歳以上・開場数時間前に有効化される動的QRコード）が必須です。",
    },
    {
      title: "スタジアム窓口での当日券販売なし:",
      body: "大会期間中、全8スタジアムに物理的な当日券売り場は設置されません。",
    },
    {
      title: "第1・2期終了 ＆ 第3期一般販売・PMA枠・ホスピタリティ発売中:",
      body: "第1期パッケージ（12/8終了）とVisa先行販売（12/21終了）で累計1,097,053枚を販売。現在は第3期一般販売（12/21〜3/23）、PMAサポーターチケット（12/21〜1/27）、FIFA公式ホスピタリティ（FIFA.com/hospitality）が受付中です。",
    },
    {
      title: "非公式転売サイトは厳禁（FIFA公式リセールのみ）:",
      body: "非公式ブローカー経由の譲渡はデジタルチケット無効化のリスクがあるため、必ず公式リセールを利用してください。",
    },
  ],
  travelHeading: "日本人のビザ免除・6〜7月の雨季と寒暖差・国内線・通貨BRLガイド",
  travelLead:
    "なでしこジャパン（グループG・G1確定）を現地で応援するサポーター向けに、ビザ要件、北東部の雨季と南部の冬の冷え込み、広大な国内線移動、レアル（BRL）決済のコツを整理しました。",
  travelCards: [
    {
      id: "evisa-entry",
      title: "日本・欧州・英国は90日ビザ免除／米国・カナダ・豪州はe-Visa必須",
      badge: "パスポート・入国",
      body: "日本、EU諸国、英国、メルコスール、トルコのパスポート保有者は観光目的で最大90日間ビザなしでブラジルに入国できます。一方、米国・カナダ・オーストラリア国籍者は2025年4月10日以降オンラインe-Visa（80.90米ドル、公式サイト brazil.vfsevisa.com 限定・申請時に観戦チケットは不要）の事前取得が必要です。",
    },
    {
      id: "brl-currency",
      title: "通貨：ブラジル・レアル（BRL / R$）と端末決済のコツ",
      badge: "カード・決済",
      body: "現地通貨はブラジル・レアル（BRL、記号R$）。8開催都市すべてでVisa・Mastercardのタッチ決済やApple Pay／Google Payがほぼどこでも使えます。決済端末では割高な自動換算を避けるため必ず「BRL建て」を選びましょう。",
    },
    {
      id: "pix-note",
      title: "CPF番号は不要：現地Pixと海外カード・安全なATM利用",
      badge: "お金の安全対策",
      body: "現地の即時決済Pixにはブラジル銀行口座とCPF番号が必要ですが、外国人旅行者にCPFは不要です。海外事務手数料の安いカードを2枚携行し、現金引き出しは空港または大型ショッピングモール内の銀行ATMに限定してください。",
    },
    {
      id: "winter-packing",
      title: "6〜7月の気候：レシフェ／サルバドールの雨季 vs ポルトアレグレ10°C",
      badge: "南半球の冬・服装",
      body: "レシフェとサルバドールは27〜28°Cと暖かいものの6月は雨季のピーク（月18〜23日が雨。スタンドは長傘持ち込み制限があるためレインポンチョ必携）。フォルタレザは24〜31°C、リオ（20〜26°C）とサンパウロ（14〜23°C）は穏やかな乾季、標高1,120mのブラジリアは極度に乾燥し夜15°C、最南端ポルトアレグレは10〜19°Cまで冷え込むため防寒ジャケットが必要です。",
    },
    {
      id: "flights-timezone",
      title: "拠点1〜2都市戦略・国内線ハブ＆統一タイムゾーン（BRT）",
      badge: "国内線・時差",
      body: "全8都市はブラジリア時間（BRT、UTC-3／日本との時差−12時間）で統一。フォルタレザ〜ポルトアレグレ間は3,193km（空路約4.5時間）離れているため、12月11日抽選会後の日程を見て拠点1〜2都市に絞り、GOL・LATAM・Azul便（サンパウロGRU/CGH、リオGIG/SDU、ブラジリアBSB経由）を予約しましょう。陸路移動が現実的なのはリオ↔サンパウロ間（約430km、長距離バス6時間またはシャトル便1時間）のみです。",
    },
    {
      id: "matchday-safety",
      title: "スタジアム鉄道アクセス・配車アプリ（Uber/99）・観光警察（DEAT）",
      badge: "試合当日の移動",
      body: "マラカナン（リオ地下鉄2号線／SuperVia）、アレーナ・イタケラ（サンパウロ地下鉄3号線／CPTM11号線急行）、フォンチ・ノヴァ、レシフェは鉄道アクセスが便利です。Uberや99を待つ際は歩道でスマホを出しっぱなしにせず、各開催都市の観光客支援警察（DEAT）も把握しておくと安心です。",
    },
  ],
  ctaDraw: "全64試合日程・グループ・開始時間",
  ctaStadiums: "8スタジアム＆気候比較",
  ctaTeams: "出場決定国 (29/32)",
  faqHeading: "2027チケット・ビザ・ブラジル現地観戦FAQ",
  faqs: [
    {
      q: "第3期一般販売の価格と、開幕戦・決勝・PMAサポーターチケットの購入方法は？",
      a: "カテゴリー3の単券は30レアル（約5米ドル）〜、半額対象は15レアル〜です。累計1,097,053枚販売・Visa先行販売終了後、12月21日〜2027年3月23日の第3期一般販売（全カード対応）で開幕戦・決勝を含む全64試合の追加枠が販売中。代表応援席のPMAサポーターチケットは2027年1月27日までFIFA.com/ticketsで受付中です。",
    },
    {
      q: "日本や欧米からブラジルへ観戦に行く場合、ビザは必要ですか？",
      a: "日本、EU、英国、メルコスール、トルコ国籍の旅行者は90日以内の観光滞在ならビザ免除です。一方、米国・カナダ・オーストラリア国籍者は2025年4月10日以降オンラインe-Visa（80.90米ドル、公式サイト brazil.vfsevisa.com・申請時に試合チケットは不要）が必須となっています。",
    },
    {
      q: "紙に印刷したチケットやPDF、スクリーンショットでスタジアムに入場できますか？",
      a: "できません。FIFAは紙の印刷物・PDF・スクリーンショットでの入場を一切認めないと発表しています。2027年4月下旬以降に公開される公式アプリ「FIFA Women's World Cup Tickets」（利用者16歳以上、購入者18歳以上）に表示される動的QRコードのみ有効です。",
    },
    {
      q: "6月〜7月のブラジル8開催都市の気温・服装の注意点は？",
      a: "南半球の冬にあたります。レシフェとサルバドールは27〜28°Cですが雨季のためレインポンチョが必須です。フォルタレザは24〜31°C、リオ（20〜26°C）とサンパウロ（14〜23°C）は乾季で快適、ブラジリア（標高1,120m）は乾燥し夜間15°C前後、南部のポルトアレグレは10〜19°Cまで下がるため冬用アウターが必要です。",
    },
    {
      q: "ブラジル国内線の予約や都市間移動はどう計画すべきですか？",
      a: "全8都市とも同じブラジリア時間（UTC-3）ですが、南北端のフォルタレザ〜ポルトアレグレ間は3,193km（飛行機で約4時間半）離れています。12月11日の抽選会で確定した全64試合スケジュールに合わせてGOL・LATAM・Azulの国内線を手配し、拠点を1〜2都市に絞るのが鉄則です。",
    },
    {
      q: "外国人旅行者もブラジルのCPF番号やPixが必要ですか？",
      a: "不要です。Pixは現地口座とCPFを持つ居住者向けですが、海外からの観戦客はVisa・Mastercardのタッチ決済（Apple Pay／Google Pay対応）でほぼすべて決済可能です。端末では必ずBRL建てを選択してください。",
    },
    {
      q: "2027女子W杯のチケットパッケージの種類と開催国ブラジルの対戦日程は？",
      a: "第1期パック（Team Pass・Arena Pass）は12月8日に終了し、現在は公式ホスピタリティVIP枠、第3期一般販売（12/21〜3/23、30レアル〜）、PMAサポーターチケット（〜1/27）が受付中です。A1ブラジルは6月24日にリオ・マラカナンでNZ、6月29日にサンパウロで北朝鮮、7月4日にブラジリアでパス1勝者と対戦します。",
    },
  ],
};

const DICT: Record<Lang, WwcTicketsCopy> = {
  en: EN,
  tr: TR,
  pt: PT,
  es: ES,
  fr: FR,
  de: DE,
  ar: AR,
  ja: JA,
};

export function getWwcTicketsCopy(lang: Lang): WwcTicketsCopy {
  return DICT[lang] ?? EN;
}

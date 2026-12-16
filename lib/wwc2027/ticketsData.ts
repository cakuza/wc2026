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
    "Official tickets for Brazil 2027 (June 24 – July 25, 2027) are sold exclusively at FIFA.com/tickets. Total tournament sales surpassed 1,000,000+ tickets after Phase 1 (596,521 sold across 111 countries) and opening day of the Exclusive Visa Presale (400,000+ sold in the first 9 hours on Dec 14, led by Brazil, USA, UK, Mexico, and France). The Dec 14–21 Visa Presale is OPEN NOW (from BRL 30 / ~$5), followed immediately by Phase 3 General Public Sales (December 21, 2026 – March 23, 2027) plus Official Hospitality, $80.90 Brazil e-Visa, mobile app, and travel rules.",
  officialBannerLabel: "Live Now · Dec 14–21 Visa Presale (1M+ Tickets Sold)",
  officialBannerText:
    "WorldCupMatchDay is an independent editorial guide and does not sell tickets. After 400,000+ tickets sold in the first 9 hours of the Visa Presale (pushing total sales past 1,000,000+), the Maracanã Opening Match and Final Visa allocations sold out in 70 minutes — FIFA confirmed additional seats for high-demand matches reopen in Phase 3 General Public Sales starting Dec 21 at 10:00 BRT (14:00 CET) for all cards (buyers 18+, max 10/match, 100/household). Official Hospitality is live on FIFA.com/hospitality.",
  officialPortalCta: "Visit FIFA.com/tickets ↗",
  phasesHeading: "Official FIFA Ticket Sales Phases & BRL 30 Pricing",
  phasesLead:
    "FIFA closed Phase 1 multi-match packages on December 8 with 596,521 tickets sold (518,333 in 24 hours; Brazil Team Pass sold out in 90 minutes). On December 14, the Exclusive Visa Presale added 400,000+ opening-day sales in 9 hours to pass 1,000,000+ total tickets across top buyer nations Brazil, the United States, the United Kingdom, Mexico, and France, with open-to-all Phase 3 general sales (and Maracanã restocks) confirmed from December 21 through March 23, 2027.",
  phasesTableCaption: "2027 FIFA Women's World Cup Official Ticket Sales Calendar",
  colPhase: "Sales Phase",
  colTiming: "Official Window",
  colAccess: "Eligibility & Format",
  colDetails: "Matches & Price Highlights",
  statusCompleted: "Completed",
  statusNext: "Open Now · Dec 14–21",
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
      timing: "Dec 14 (10:00 BRT / 14:00 CET) – Dec 21, 2026 (06:00 BRT / 10:00 CET)",
      access: "Qualifying Visa cards (+ PIX in Brazil) · First-come, first-served",
      details:
        "400,000+ tickets sold in the first 9 hours (crossing 1M+ tournament sales); Maracanã Opener & Final Visa allocations sold out in 70 minutes before Phase 3 restocks. Category 3 starts at BRL 30 (~USD 5), plus half-price meia-entrada (from BRL 15) for eligible Brazilian residents (up to 10/match, 100/household).",
      status: "next",
    },
    {
      id: "general-public",
      phase: "Phase 3 — General Public Sales (Individual Tickets)",
      timing: "Dec 21, 2026 (10:00 BRT / 14:00 CET) – Mar 23, 2027 (10:00 BRT / 14:00 CET)",
      access: "All fans & accepted payment methods (Visa, Mastercard, PIX in BR)",
      details:
        "Open-to-all single-match release (opening 4 hours after Visa Presale closes) with confirmed additional inventory for Maracanã Opener, Final, and high-demand matches (up to 10 tickets/match, 100/household).",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "Phase 4 — Last-Minute Sales & Official Resale",
      timing: "Spring 2027 through July 25, 2027",
      access: "FIFA.com/tickets & FIFA Official Resale Platform",
      details:
        "Final seat releases and verified face-value fan-to-fan mobile ticket transfers right up to tournament matchdays.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "Official starting prices verified by FIFA: selected Category 3 single-match tickets start at BRL 30 (~USD 5), with half-price meia-entrada (from BRL 15) guaranteed to eligible Brazilian students, seniors (60+), CadÚnico low-income youth, and fans with disabilities under Brazil's General World Cup Law (Lei nº 15.421/2026). PIX is accepted for Brazilian buyers on FIFA.com/tickets.",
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
      title: "Phase 1 multi-match packages (Team Pass, Arena Pass) & Live Official Hospitality:",
      body: "Multi-match packages (Team Pass from BRL 205, Arena Pass up to 27% savings, and Flex Pass) were sold exclusively during Phase 1 (closed Dec 8). Now, Official FIFA Hospitality packages are live at FIFA.com/hospitality (launched Dec 11), the Exclusive Visa Single-Match Presale for all 64 matches (from BRL 30) is open Dec 14–21, and Phase 3 General Public Sales run Dec 21, 2026 – Mar 23, 2027.",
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
      body: "Since April 10, 2025, citizens of the United States, Canada, and Australia require an approved Brazil e-Visa (US$80.90, applied online exclusively via the official VFS portal brazil.vfsevisa.com; valid 10 years for US passports and 5 years for Canada/Australia, up to 90 days/year). FIFA confirms you do NOT need a match ticket to apply — submit ~2 months early and avoid third-party markup sites. Citizens of the UK, European Union, Mercosur, Japan, and Turkey enter Brazil visa-free for up to 90 days.",
    },
    {
      id: "brl-currency",
      title: "Currency: Brazilian Real (BRL / R$) & Terminal Tip",
      badge: "Payments & Cards",
      body: "Brazil's currency is the Brazilian Real (BRL, symbol R$). Contactless Visa and Mastercard cards (plus Apple Pay and Google Pay) are accepted nearly everywhere across all 8 host cities, from hotels and Uber/99 rides to stadium kiosks. Always choose 'Charge in BRL' on POS terminals to avoid 4–7% dynamic conversion markups, and carry small R$ notes for beach or street stalls.",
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
      q: "When is the 2027 Women's World Cup Visa Presale and how do I get Opener or Final tickets?",
      a: "The Exclusive Visa Presale is open at FIFA.com/tickets from Dec 14 (10:00 BRT) to Dec 21, 2026 (06:00 BRT), selling 400,000+ tickets in its first 9 hours to push overall sales past 1,000,000+. While initial Visa allocations for the Jun 24 Brazil vs. New Zealand Opener and Jul 25 Maracanã Final sold out in 70 minutes, FIFA confirmed additional ticket inventory will open for all payment methods in Phase 3 General Public Sales (Dec 21, 2026 at 10:00 BRT – Mar 23, 2027). Category 3 starts at BRL 30 (~USD 5; meia-entrada from BRL 15; caps 10/match, 100/household).",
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
      a: "FIFA offers three official multi-match package formats — Team Pass (following one nation's 3 group games, from BRL 205 in Phase 1), Arena Pass (city/venue bundles saving up to 27%), and Official FIFA Hospitality lounge packages — plus single-match tickets for all 64 confirmed fixtures starting December 14 (from BRL 30). Following the December 11 Final Draw, host Brazil (A1) plays New Zealand on June 24 at Maracanã (Rio), North Korea on June 29 at Arena Itaquera (São Paulo), and Play-Off Path 1 on July 4 at Mané Garrincha (Brasília).",
    },
  ],
};

const TR: WwcTicketsCopy = {
  eyebrow: "2027 FIFA Kadınlar Dünya Kupası · Bilet, Vize ve Brezilya Rehberi",
  h1: "2027 Kadınlar Dünya Kupası Biletleri ve Brezilya Seyahat Rehberi",
  lead:
    "Brezilya 2027 (24 Haziran – 25 Temmuz 2027) resmi biletleri yalnızca FIFA.com/tickets üzerinden satılıyor. 1. Aşamada 111 ülkeden 596.521 biletin ardından, 14 Aralık'ta başlayan Visa Ön Satışının ilk 9 saatinde 400.000+ bilet daha satılarak toplam 1 Milyon+ bilet barajı aşıldı (en çok alım yapan 5 ülke: Brezilya, ABD, Birleşik Krallık, Meksika, Fransa). 14–21 Aralık Visa Ön Satışı şu an açık; 21 Aralık TSİ 16:00'da ise tüm kartlara açık 3. Aşama Genel Satış başlıyor.",
  officialBannerLabel: "Şu An Açık · 14–21 Ara Visa Ön Satışı (1M+ Bilet Satıldı)",
  officialBannerText:
    "WorldCupMatchDay bağımsız bir rehberdir ve bilet satışı yapmaz. İlk 9 saatte 400.000+ bilet satılıp toplam satış 1 Milyon+ bileti geçerken Maracanã Açılış ve Final Visa kotası 70 dakikada tükendi; FIFA yüksek talep gören bu maçlar için 21 Aralık TSİ 16:00'da (10:00 BRT) tüm kartlara açık 3. Aşama Genel Satış'ta ek kontenjan açılacağını doğruladı (18+ alıcı, maç başı 10 / hane başı 100 bilet).",
  officialPortalCta: "FIFA.com/tickets'a Git ↗",
  phasesHeading: "Resmi FIFA Bilet Satış Takvimi ve R$ 30 Başlangıç Fiyatı",
  phasesLead:
    "1. Aşamada 596.521 bilet satıldı (ilk 24 saatte 518.333 bilet; Brezilya paketi 90 dakikada bitti). 14 Aralık'ta açılan 2. Aşama Visa Ön Satışı'nın ilk 9 saatinde 400.000+ bilet daha satılarak turnuva toplamı 1.000.000+ bilete ulaştı; Brezilya, ABD, İngiltere, Meksika ve Fransa ilk 5 alıcı ülke oldu. Herkese açık 3. Aşama Genel Satış 21 Aralık 2026 – 23 Mart 2027 arasında yapılacak.",
  phasesTableCaption: "2027 FIFA Kadınlar Dünya Kupası Resmi Bilet Satış Takvimi",
  colPhase: "Satış Aşaması",
  colTiming: "Resmi Tarih / Saat",
  colAccess: "Katılım ve Yöntem",
  colDetails: "Kapsam ve Fiyat Özeti",
  statusCompleted: "Tamamlandı",
  statusNext: "Şu An Açık · 14–21 Ara",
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
      timing: "14 Aralık (10:00 BRT / TSİ 16:00) – 21 Aralık 2026 (06:00 BRT / TSİ 12:00)",
      access: "Geçerli Visa kartları (Brezilya içi PIX dahil) · İlk gelen alır",
      details:
        "İlk 9 saatte 400.000+ bilet satılarak toplam 1M+ barajı geçildi; Maracanã Açılış ve Final Visa kotası 70 dakikada tükendi (ek stoklar 3. Aşamada). Seçili 3. Kategori biletler R$ 30 (~5 $) başlangıçlı; yarı fiyatlı meia-entrada R$ 15+ (maç başı 10 / hane başı 100).",
      status: "next",
    },
    {
      id: "general-public",
      phase: "3. Aşama — Genel Satış Dönemi (Tek Maç)",
      timing: "21 Aralık 2026 (10:00 BRT / TSİ 16:00) – 23 Mart 2027 (10:00 BRT / TSİ 16:00)",
      access: "Tüm taraftarlara ve ödeme yöntemlerine (Visa/Mastercard/PIX) açık",
      details:
        "Visa Ön Satışı kapandıktan 4 saat sonra başlar; Maracanã Açılış ve Final dahil yüksek talep gören maçlar için yeni bilet stokları tüm kartlara açılır (maç başı 10 / hane başı 100).",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "4. Aşama — Son Dakika Satışı ve Resmi İkinci El",
      timing: "İlkbahar 2027 – 25 Temmuz 2027",
      access: "FIFA.com/tickets ve FIFA Resmi Yeniden Satış Platformu",
      details:
        "Turnuva sonuna kadar kalan koltuklar ve doğrulanmış taraftardan taraftara resmi mobil bilet devri.",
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
      title: "1. Aşama paketleri (Team Pass, Arena Pass) ve Açık Olan Resmi Hospitality:",
      body: "Çoklu maç paketleri (Team Pass, Arena Pass ve Flex Pass) yalnızca 8 Aralık'ta kapanan 1. Aşamaya özeldi. Şu an FIFA.com/hospitality üzerinden Resmi Hospitality paketleri açık (11 Aralık'tan beri), 14–21 Aralık Visa Ön Satışı'nda 64 maçın tek maçlık biletleri R$ 30'dan satılıyor ve 21 Aralık – 23 Mart 2027 arasında 3. Aşama Genel Satış başlıyor.",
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
      q: "2027 Kadınlar Dünya Kupası Visa Ön Satışı ne zaman ve Açılış/Final bileti kalır mı?",
      a: "Özel Visa Ön Satışı FIFA.com/tickets üzerinde 14 Aralık TSİ 16:00 – 21 Aralık TSİ 12:00 arasında açık; ilk 9 saatte 400.000+ bilet satılarak toplam 1 Milyon+ bilet aşıldı. Maracanã Açılış ve Final Visa kotası 70 dakikada tükense de FIFA, 21 Aralık 2026 TSİ 16:00 – 23 Mart 2027 arasında tüm kartlara açık 3. Aşama Genel Satış'ta bu maçlar için yeni bilet stoklarının açılacağını doğruladı (R$ 30+ / meia-entrada R$ 15+).",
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
      a: "FIFA üç resmi paket tipi sunar: Team Pass (bir takımın 3 grup maçı, R$ 205'ten), Arena Pass (%27'ye varan stadyum paketi indirimi) ve FIFA Resmi Hospitality loca paketleri; ayrıca 14–21 Aralık'ta 64 maçın tek maçlık biletleri R$ 30'dan açılır. 11 Aralık kurasıyla kesinleşen A Grubu'nda Brezilya (A1) 24 Haziran'da Rio Maracanã'da Yeni Zelanda, 29 Haziran'da São Paulo Arena Itaquera'da Kuzey Kore ve 4 Temmuz'da Brasília Mané Garrincha'da Yol 1 galibiyle oynuyor.",
    },
  ],
};

const PT: WwcTicketsCopy = {
  eyebrow: "Copa do Mundo Feminina 2027 · Ingressos, Meia-Entrada e Viagem",
  h1: "Ingressos Copa Feminina 2027: Pré-venda Visa, Preços (R$ 30) e Guia Brasil",
  lead:
    "Os ingressos oficiais para o Brasil 2027 (24 de junho a 25 de julho de 2027) são vendidos exclusivamente em FIFA.com/tickets. O torneio já superou 1 milhão+ de ingressos vendidos após os 596.521 da Fase 1 (111 países) e mais de 400.000 ingressos nas primeiras 9 horas da Pré-venda Visa de 14 de dezembro (liderada por Brasil, EUA, Reino Unido, México e França). A Pré-venda Visa segue até 21 dez (desde R$ 30 e meia-entrada R$ 15 via cartão Visa ou PIX), seguida pela Venda Geral Fase 3 em 21 dez 2026 – 23 mar 2027.",
  officialBannerLabel: "Aberta Agora · Pré-venda Visa 14–21 Dez (1 Milhão+ Vendidos)",
  officialBannerText:
    "O WorldCupMatchDay é um guia editorial independente e não comercializa ingressos. Com 400.000+ bilhetes vendidos nas primeiras 9 horas (superando 1 milhão+ no total), os lotes Visa da Abertura e da Final no Maracanã esgotaram em 70 minutos — mas a FIFA confirmou novos lotes para todos os públicos e cartões na Fase 3 (a partir de 21 dez às 10h00 BRT; limite 10 por jogo / 100 por residência). Hospitalidade oficial segue em FIFA.com/hospitality.",
  officialPortalCta: "Acessar FIFA.com/tickets ↗",
  phasesHeading: "Fases Oficiais de Venda FIFA e Ingressos a Partir de R$ 30",
  phasesLead:
    "Após 596.521 ingressos na Fase 1 (518.333 em 24 horas), a Pré-venda Visa aberta em 14 de dezembro registrou mais 400.000+ vendas em 9 horas e levou o Mundial a 1 milhão+ de ingressos emitidos (top 5 países: Brasil, EUA, Reino Unido, México e França). A 3ª Fase aberta a todos os meios de pagamento e PIX começa em 21 de dezembro às 10h00 BRT até 23 de março de 2027.",
  phasesTableCaption: "Calendário Oficial de Ingressos — Copa do Mundo Feminina 2027",
  colPhase: "Fase de Vendas",
  colTiming: "Janela Oficial (BRT)",
  colAccess: "Elegibilidade e Formato",
  colDetails: "Jogos e Preços Confirmados",
  statusCompleted: "Encerrada",
  statusNext: "Aberta · 14 a 21 Dez",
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
      access: "Cartões Visa elegíveis (+ PIX no Brasil) · Ordem de chegada",
      details:
        "400.000+ ingressos vendidos em 9 horas (superando 1 milhão+ no torneio); lotes Visa de Abertura e Final no Maracanã esgotaram em 70 minutos antes da reposição da Fase 3. Categoria 3 a partir de R$ 30 (~US$ 5) e meia-entrada desde R$ 15 (até 10/jogo, 100/residência).",
      status: "next",
    },
    {
      id: "general-public",
      phase: "Fase 3 — Venda Geral ao Público (Jogos Avulsos)",
      timing: "21 dez 2026 (10h00 BRT) a 23 mar 2027 (10h00 BRT)",
      access: "Todos os torcedores, cartões (Visa, Mastercard, etc.) e PIX",
      details:
        "Abertura geral 4 horas após o fim da Pré-venda Visa, incluindo novos estoques confirmados para Abertura, Final no Maracanã e os 64 jogos (até 10 ingressos/jogo, 100/residência).",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "Fase 4 — Última Hora e Plataforma Oficial de Revenda",
      timing: "Outono de 2027 até 25 de julho de 2027",
      access: "FIFA.com/tickets e Plataforma Oficial de Revenda FIFA",
      details:
        "Assentos remanescentes e transferência oficial verificada entre torcedores pelo aplicativo até os dias de jogo.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "Preços iniciais confirmados pela FIFA: Categoria 3 desde R$ 30 (~US$ 5), com meia-entrada (desde R$ 15) garantida a estudantes, idosos (60+), jovens do CadÚnico (ID Jovem) e PcD pela Lei nº 15.421/2026. Residentes no Brasil podem pagar diretamente via PIX em FIFA.com/tickets.",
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
      title: "Pacotes da Fase 1 (Team Pass, Arena Pass) e Hospitalidade Oficial aberta:",
      body: "Os pacotes de múltiplos jogos (Team Pass desde R$ 205, Arena Pass com até 27% de desconto e Flex Pass) foram vendidos apenas na Fase 1 (encerrada em 8 dez). Já a Hospitalidade Oficial FIFA está aberta em FIFA.com/hospitality (desde 11 dez), a Pré-venda Visa de jogos avulsos (R$ 30+) segue de 14 a 21 dez, e a Venda Geral Fase 3 vai de 21 dez a 23 mar 2027.",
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
      q: "Quando vai até a Pré-venda Visa e ainda haverá ingressos para Abertura e Final no Maracanã?",
      a: "A Pré-venda Visa segue em FIFA.com/tickets até 21 dez (06h00 BRT), somando 400.000+ vendas em 9 horas para superar 1 milhão+ de ingressos no torneio. Os lotes Visa da abertura Brasil x Nova Zelândia (24 jun) e da Final (25 jul) esgotaram em 70 minutos, porém a FIFA confirmou novas cargas para a Venda Geral Fase 3 aberta a todos os cartões e PIX (21 dez às 10h00 BRT – 23 mar 2027), desde R$ 30 (meia R$ 15+).",
    },
    {
      q: "Quais pacotes de ingressos existem e onde o Brasil joga na fase de grupos?",
      a: "A FIFA trabalha com três pacotes oficiais (Team Pass de seleção a partir de R$ 205 na Fase 1, Arena Pass por estádio com até 27% de desconto e pacotes VIP de Hospitalidade Oficial FIFA), além dos ingressos avulsos para todos os 64 jogos a partir de 14 de dezembro (desde R$ 30). Após o Sorteio de 11 de dezembro, o Brasil (A1) enfrenta a Nova Zelândia em 24 de junho no Maracanã (Rio), a Coreia do Norte em 29 de junho na Arena Itaquera (São Paulo) e a vencedora da Chave 1 em 4 de julho no Mané Garrincha (Brasília).",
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
  h1: "Entradas Mundial Femenino 2027: Preventa Visa (14–21 Dic) y Guía de Brasil",
  lead:
    "Las entradas oficiales para Brasil 2027 (24 de junio – 25 de julio de 2027) se venden exclusivamente en FIFA.com/tickets. El torneo superó el millón de entradas vendidas (1.000.000+) tras sumar 596.521 en Fase 1 (111 países) y más de 400.000 en las primeras 9 horas de la Preventa Visa del 14 de diciembre (top 5 países: Brasil, EE. UU., Reino Unido, México y Francia). La Preventa Visa sigue abierta hasta el 21 dic (desde R$ 30 / ~US$ 5), antes de la Fase 3 abierta al público del 21 dic 2026 al 23 mar 2027.",
  officialBannerLabel: "Abierta Ahora · Preventa Visa 14–21 Dic (1M+ Vendidas)",
  officialBannerText:
    "WorldCupMatchDay es una guía editorial independiente y no vende entradas. Tras venderse 400.000+ entradas en 9 horas (superando 1.000.000+ en total), los cupos Visa del estreno y la Final en Maracaná se agotaron en 70 minutos — la FIFA confirmó que abrirá nuevo inventario para partidos clave en la Fase 3 desde el 21 dic a las 10:00 BRT (14:00 CET) para todas las tarjetas (18+, máx. 10/partido y 100/hogar). Hospitalidad oficial activa en FIFA.com/hospitality.",
  officialPortalCta: "Ir a FIFA.com/tickets ↗",
  phasesHeading: "Fases Oficiales de Venta FIFA y Precios desde R$ 30 (~US$ 5)",
  phasesLead:
    "Tras cerrar la Fase 1 con 596.521 entradas (518.333 en 24 horas), la Preventa Visa abrió el 14 de diciembre con 400.000+ ventas en 9 horas superando 1 millón+ en total (Brasil, EE. UU., Reino Unido, México y Francia lideran las compras). La Fase 3 abierta a todos los medios de pago inicia del 21 de diciembre al 23 de marzo de 2027.",
  phasesTableCaption: "Calendario Oficial de Venta de Entradas — Mundial Femenino 2027",
  colPhase: "Fase de Venta",
  colTiming: "Fechas y Horario",
  colAccess: "Requisitos y Formato",
  colDetails: "Partidos y Precios",
  statusCompleted: "Completada",
  statusNext: "Abierta · 14–21 Dic",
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
      timing: "14 dic (10:00 BRT / 14:00 CET) – 21 dic 2026 (06:00 BRT / 10:00 CET)",
      access: "Tarjetas Visa válidas (+ PIX en Brasil) · Por orden de llegada",
      details:
        "400.000+ entradas vendidas en 9 horas (superando 1M+ totales); cupos Visa de Inauguración y Final en Maracaná agotados en 70 minutos antes de reponer en Fase 3. Categoría 3 desde R$ 30 (~US$ 5) y meia-entrada desde R$ 15 (máx. 10/partido, 100/hogar).",
      status: "next",
    },
    {
      id: "general-public",
      phase: "Fase 3 — Venta General al Público (Entradas Individuales)",
      timing: "21 dic 2026 (10:00 BRT / 14:00 CET) – 23 mar 2027 (10:00 BRT / 14:00 CET)",
      access: "Todo el público y tarjetas aceptadas (Visa, Mastercard, PIX en BR)",
      details:
        "Lanzada 4 horas después de cerrar Visa; incluye nueva asignación confirmada para Inauguración, Final en Maracaná y todos los partidos (hasta 10 entradas/partido, 100/hogar).",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "Fase 4 — Última Hora y Reventa Oficial FIFA",
      timing: "Primavera boreal 2027 hasta el 25 jul 2027",
      access: "FIFA.com/tickets y Plataforma Oficial de Reventa FIFA",
      details:
        "Últimos cupos liberados e intercambio oficial verificado entre aficionados mediante la aplicación móvil.",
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
      title: "Paquetes de Fase 1 (Team Pass, Arena Pass) y Hospitality Oficial activo:",
      body: "Los paquetes de varios partidos (Team Pass desde R$ 205, Arena Pass hasta 27% de ahorro y Flex Pass) fueron exclusivos de la Fase 1 (cerrada el 8 dic). Actualmente ya está activo FIFA.com/hospitality (desde el 11 dic), la Preventa Visa suelta (R$ 30+) del 14 al 21 dic, y la Venta General Fase 3 del 21 dic 2026 al 23 mar 2027.",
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
      q: "¿Cuándo termina la Preventa Visa y habrá nuevas entradas para Inauguración y Final?",
      a: "La Preventa Visa sigue en FIFA.com/tickets hasta el 21 dic (06:00 BRT) tras vender 400.000+ entradas en 9 horas y superar 1.000.000+ acumuladas. Aunque los cupos Visa de la Inauguración y la Final en Maracaná volaron en 70 minutos, la FIFA confirmó nuevos lotes para todas las tarjetas en la Fase 3 General (21 dic 10:00 BRT – 23 mar 2027) desde R$ 30.",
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
      a: "La FIFA cuenta con tres formatos de paquetes — Team Pass por selección (desde R$ 205 en Fase 1), Arena Pass por estadio (hasta 27% de ahorro) y Hospitality oficial VIP — junto con entradas individuales para los 64 partidos confirmados desde el 14 de diciembre (R$ 30+). Tras el sorteo del 11 de diciembre, Brasil (A1) juega el 24 de junio ante Nueva Zelanda en Maracaná (Río), el 29 de junio ante Corea del Norte en Arena Itaquera (São Paulo) y el 4 de julio ante la Ruta 1 en Mané Garrincha (Brasilia).",
    },
  ],
};

const FR: WwcTicketsCopy = {
  eyebrow: "Coupe du Monde Féminine 2027 · Billetterie, e-Visa & Guide Brésil",
  h1: "Billets Mondial Féminin 2027 : Prévente Visa (14–21 Déc.) & Voyage Brésil",
  lead:
    "Les billets officiels pour Brésil 2027 (24 juin – 25 juillet 2027) sont vendus sur FIFA.com/tickets. Le tournoi a franchi le cap du 1 million+ de billets vendus : 596 521 en Phase 1 (111 pays) suivis de plus de 400 000 billets écoulés lors des 9 premières heures de la Prévente Visa du 14 décembre (top 5 : Brésil, États-Unis, Royaume-Uni, Mexique et France). La Prévente Visa reste ouverte jusqu'au 21 déc. (dès 30 BRL / ~5 $), avant la Phase 3 grand public du 21 déc. 2026 au 23 mars 2027.",
  officialBannerLabel: "Ouverte Maintenant · Prévente Visa 14–21 Déc. (1M+ Vendus)",
  officialBannerText:
    "WorldCupMatchDay est un guide éditorial indépendant et ne vend aucun billet. Après 400 000+ ventes en 9 heures (dépassant 1 000 000+ au total), les quotas Visa d'Ouverture et de Finale au Maracanã sont partis en 70 minutes — la FIFA ouvrira de nouveaux stocks sur ces affiches en Phase 3 dès le 21 déc. à 14h00 CET (10h00 BRT) pour toutes cartes (18+, max. 10/match et 100/foyer). Hospitalité officielle sur FIFA.com/hospitality.",
  officialPortalCta: "Aller sur FIFA.com/tickets ↗",
  phasesHeading: "Phases Officielles FIFA & Billets dès 30 BRL (~5 $)",
  phasesLead:
    "Après 596 521 billets en Phase 1, la Prévente Visa du 14 décembre a ajouté 400 000+ ventes en 9 heures pour dépasser 1 million+ de billets cumulés (Brésil, États-Unis, Royaume-Uni, Mexique et France en tête). La Phase 3 ouverte à tous les moyens de paiement court du 21 décembre 2026 au 23 mars 2027.",
  phasesTableCaption: "Calendrier Officiel de Billetterie — Coupe du Monde Féminine 2027",
  colPhase: "Phase de Vente",
  colTiming: "Dates & Horaires",
  colAccess: "Éligibilité & Format",
  colDetails: "Matchs & Tarifs",
  statusCompleted: "Terminée",
  statusNext: "Ouverte · 14–21 Déc.",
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
      timing: "14 déc. (10h00 BRT / 14h00 CET) – 21 déc. 2026 (06h00 BRT / 10h00 CET)",
      access: "Cartes Visa éligibles (+ PIX au Brésil) · Premier arrivé",
      details:
        "400 000+ billets écoulés en 9 heures (1M+ au total) ; quotas Visa d'Ouverture et Finale au Maracanã épuisés en 70 min avant réassort en Phase 3. Catégorie 3 dès 30 BRL (~5 $) et demi-tarif meia-entrada dès 15 BRL (max. 10/match, 100/foyer).",
      status: "next",
    },
    {
      id: "general-public",
      phase: "Phase 3 — Vente Générale au Public (Billets à l'Unité)",
      timing: "21 déc. 2026 (10h00 BRT / 14h00 CET) – 23 mars 2027 (10h00 BRT / 14h00 CET)",
      access: "Tous supporters & moyens de paiement (cartes + PIX au Brésil)",
      details:
        "Ouverture 4 heures après la Prévente Visa avec nouveaux contingents confirmés pour l'Ouverture, la Finale au Maracanã et les 64 rencontres (jusqu'à 10 billets/match, 100/foyer).",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "Phase 4 — Dernière Minute & Revente Officielle FIFA",
      timing: "Printemps 2027 jusqu'au 25 juillet 2027",
      access: "FIFA.com/tickets et plateforme officielle de revente FIFA",
      details:
        "Derniers contingents disponibles et revente officielle vérifiée entre supporters via l'application mobile.",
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
      title: "Packs Phase 1 (Team Pass, Arena Pass) & Hospitalité officielle en ligne :",
      body: "Les packs multi-matchs (Team Pass dès 205 BRL, Arena Pass jusqu'à -27 % et Flex Pass) étaient réservés à la Phase 1 (close le 8 déc.). Aujourd'hui, l'Hospitalité officielle est active sur FIFA.com/hospitality (depuis le 11 déc.), la Prévente Visa à l'unité (30 BRL+) est ouverte du 14 au 21 déc., et la Vente Générale Phase 3 court du 21 déc. 2026 au 23 mars 2027.",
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
      q: "Quand se termine la Prévente Visa et y aura-t-il d'autres places pour l'Ouverture et la Finale ?",
      a: "La Prévente Visa court jusqu'au 21 déc. (10h00 CET) sur FIFA.com/tickets, après 400 000+ billets écoulés en 9 heures qui ont porté le total à 1 000 000+. Même si les quotas Visa d'Ouverture et de Finale au Maracanã sont partis en 70 minutes, la FIFA ouvrira de nouveaux stocks pour toutes cartes en Phase 3 (21 déc. 14h00 CET – 23 mars 2027) dès 30 BRL.",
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
      a: "La FIFA propose trois types de packs — Team Pass par sélection (dès 205 BRL en Phase 1), Arena Pass par stade (jusqu'à 27 % d'économie) et Hospitalité officielle VIP — ainsi que les billets individuels des 64 matchs dès le 14 décembre (30 BRL+). Depuis le tirage du 11 décembre, le Brésil (A1) affronte la Nouvelle-Zélande le 24 juin au Maracanã (Rio), la Corée du Nord le 29 juin à l'Arena Itaquera (São Paulo) et la Voie 1 le 4 juillet au Mané Garrincha (Brasília).",
    },
  ],
};

const DE: WwcTicketsCopy = {
  eyebrow: "FIFA Frauen-WM 2027 · Tickets, e-Visum & Brasilien-Reiseguide",
  h1: "Frauen-WM 2027 Tickets: Visa-Vorverkauf (14.–21. Dez.) & Brasilien-Guide",
  lead:
    "Offizielle Tickets für Brasilien 2027 (24. Juni – 25. Juli 2027) gibt es auf FIFA.com/tickets. Nach 596.521 verkauften Tickets in Phase 1 (111 Länder) und über 400.000 Tickets in den ersten 9 Stunden des Visa-Vorverkaufs am 14. Dezember hat das Turnier die Marke von 1 Million+ Tickets überschritten (Top-5-Käuferländer: Brasilien, USA, Großbritannien, Mexiko, Frankreich). Der Visa-Vorverkauf läuft noch bis 21. Dez. (ab 30 BRL / ~5 USD), direkt gefolgt von Phase 3 für alle Fans (21. Dez. 2026 – 23. März 2027).",
  officialBannerLabel: "Jetzt Offen · Visa-Vorverkauf 14.–21. Dez. (1M+ Verkauft)",
  officialBannerText:
    "WorldCupMatchDay ist ein unabhängiger Guide und verkauft keine Tickets. Nach 400.000+ verkauften Tickets in den ersten 9 Stunden (über 1.000.000+ gesamt) waren die Visa-Kontingente für Eröffnungsspiel und Finale im Maracanã nach 70 Minuten vergriffen — laut FIFA öffnen für diese Top-Spiele ab 21. Dez. um 14:00 MEZ (10:00 BRT) neue Kontingente für alle Karten in Phase 3 (18+, max. 10/Spiel, 100/Haushalt).",
  officialPortalCta: "Zu FIFA.com/tickets ↗",
  phasesHeading: "Offizielle FIFA-Verkaufsphasen & Preise ab 30 BRL (~5 $)",
  phasesLead:
    "Nach 596.521 Tickets in Phase 1 brachte der Start des Visa-Vorverkaufs am 14. Dezember weitere 400.000+ Verkäufe in 9 Stunden — damit liegt die Gesamtzahl über 1 Million+ (Top 5: Brasilien, USA, UK, Mexiko, Frankreich). Phase 3 für alle Zahlungsarten läuft vom 21. Dezember 2026 bis 23. März 2027.",
  phasesTableCaption: "Offizieller Ticket-Verkaufskalender — FIFA Frauen-WM 2027",
  colPhase: "Verkaufsphase",
  colTiming: "Offizielles Zeitfenster",
  colAccess: "Berechtigung & Format",
  colDetails: "Spiele & Preisdetails",
  statusCompleted: "Abgeschlossen",
  statusNext: "Offen · 14.–21. Dez.",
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
      timing: "14. Dez. (10:00 BRT / 14:00 MEZ) – 21. Dez. 2026 (06:00 BRT / 10:00 MEZ)",
      access: "Berechtigte Visa-Karten (+ PIX in Brasilien) · First-come",
      details:
        "400.000+ Tickets in 9 Stunden verkauft (über 1M+ gesamt); Visa-Kontingente für Eröffnung & Maracanã-Finale nach 70 Min. vergriffen (Nachschub in Phase 3). Kategorie 3 ab 30 BRL (~5 $) & meia-entrada ab 15 BRL (max. 10/Spiel, 100/Haushalt).",
      status: "next",
    },
    {
      id: "general-public",
      phase: "Phase 3 — Freier Verkauf (Einzeltickets)",
      timing: "21. Dez. 2026 (10:00 BRT / 14:00 MEZ) – 23. März 2027 (10:00 BRT / 14:00 MEZ)",
      access: "Alle Fans & Zahlungsarten (Visa, Mastercard, PIX in Brasilien)",
      details:
        "Startet 4 Stunden nach Ende des Visa-Vorverkaufs inklusive neuer Kontingente für Eröffnung, Maracanã-Finale & alle 64 Partien (max. 10/Spiel, 100/Haushalt).",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "Phase 4 — Last-Minute-Verkauf & Offizieller Wiederverkauf",
      timing: "Frühjahr 2027 bis 25. Juli 2027",
      access: "FIFA.com/tickets & Offizielle FIFA-Wiederverkaufsplattform",
      details:
        "Restkontingente und verifizierter Weiterverkauf zum Originalpreis über die offizielle Ticket-App.",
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
      title: "Phase-1-Pakete (Team Pass, Arena Pass) & Laufende FIFA-Hospitality:",
      body: "Mehrfachpakete (Team Pass ab 205 BRL, Arena Pass mit bis zu 27 % Rabatt und Flex Pass) galten nur für Phase 1 (beendet am 8. Dez.). Aktuell laufen Hospitality-Pakete auf FIFA.com/hospitality (seit 11. Dez.), der Visa-Einzelvorverkauf (14.–21. Dez., ab 30 BRL) sowie Phase 3 im freien Verkauf vom 21. Dez. 2026 bis 23. März 2027.",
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
      q: "Wie lange läuft der Visa-Vorverkauf und gibt es noch Final-Tickets?",
      a: "Der Visa-Vorverkauf auf FIFA.com/tickets läuft bis 21. Dez. (10:00 MEZ) und verzeichnete über 400.000 Verkäufe in 9 Stunden (über 1 Million+ Gesamttickets). Zwar waren die Visa-Kontingente für Eröffnungsspiel und Maracanã-Finale nach 70 Minuten vergriffen, doch die FIFA bestätigt für Phase 3 (21. Dez. 14:00 MEZ – 23. März 2027) neue Ticketkontingente für alle Karten ab 30 BRL.",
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
      a: "Die FIFA bietet drei Paketformate — Team Pass (ab 205 BRL in Phase 1), Arena Pass (Stadionbündel mit bis zu 27 % Rabatt) und offizielle FIFA-Hospitality-Pakete — sowie ab 14. Dezember Einzeltickets für alle 64 bestätigten Partien (ab 30 BRL). Nach der Auslosung vom 11. Dezember spielt Brasilien (A1) am 24. Juni im Maracanã (Rio) gegen Neuseeland, am 29. Juni in der Arena Itaquera (São Paulo) gegen Nordkorea und am 4. Juli im Mané Garrincha (Brasília) gegen Pfad 1.",
    },
  ],
};

const AR: WwcTicketsCopy = {
  eyebrow: "كأس العالم للسيدات 2027 · التذاكر الرسمية والتأشيرة ودليل البرازيل",
  h1: "تذاكر كأس العالم للسيدات 2027: بيع Visa المسبق (14–21 ديسمبر) ودليل السفر",
  lead:
    "تُباع التذاكر الرسمية لمونديال البرازيل 2027 (24 يونيو – 25 يوليو 2027) عبر FIFA.com/tickets، وقد تجاوز إجمالي المبيعات مليون+ تذكرة (1,000,000+) بعد بيع 596,521 تذكرة في المرحلة الأولى (111 دولة) وأكثر من 400,000 تذكرة في أول 9 ساعات من بيع Visa المسبق يوم 14 ديسمبر (أكثر 5 دول شراءً: البرازيل، أمريكا، بريطانيا، المكسيك، فرنسا). يستمر بيع Visa المسبق حتى 21 ديسمبر (من 30 ريالاً / ~5 دولارات)، وتليه المرحلة 3 العامة من 21 ديسمبر 2026 إلى 23 مارس 2027.",
  officialBannerLabel: "مفتوح الآن · بيع Visa المسبق 14–21 ديسمبر (أكثر من مليون تذكرة)",
  officialBannerText:
    "موقع WorldCupMatchDay دليل تحريري مستقل ولا يبيع التذاكر. بعد بيع 400,000+ تذكرة في أول 9 ساعات (متجاوزاً مليون+ تذكرة إجمالاً)، نفدت حصص Visa للافتتاح والنهائي في ماراكانا خلال 70 دقيقة — وأكدت الفيفا طرح تذاكر إضافية للمباريات عالية الطلب في المرحلة 3 العامة ابتداءً من 21 ديسمبر الساعة 10:00 برازيليا (16:00 مكة) لجميع البطاقات (18+، حد 10 للمباراة / 100 للأسرة).",
  officialPortalCta: "زيارة FIFA.com/tickets ↗",
  phasesHeading: "مراحل بيع تذاكر الفيفا الرسمية والأسعار من 30 ريالاً برازيلياً",
  phasesLead:
    "بعد بيع 596,521 تذكرة في المرحلة الأولى، أضاف بيع Visa المسبق في 14 ديسمبر أكثر من 400,000 تذكرة خلال 9 ساعات ليتجاوز المجموع مليون+ تذكرة (بقيادة البرازيل وأمريكا وبريطانيا والمكسيك وفرنسا). وتنطلق المرحلة الثالثة المفتوحة لجميع المشجعين من 21 ديسمبر 2026 حتى 23 مارس 2027.",
  phasesTableCaption: "الجدول الرسمي لمراحل بيع تذاكر كأس العالم للسيدات 2027",
  colPhase: "مرحلة البيع",
  colTiming: "الفترة الرسمية",
  colAccess: "الأهلية والآلية",
  colDetails: "المباريات والأسعار",
  statusCompleted: "مكتملة",
  statusNext: "مفتوح الآن · 14–21 ديسمبر",
  statusUpcoming: "المرحلة القادمة",
  phases: [
    {
      id: "packages",
      phase: "المرحلة 1 — باقات المباريات المتعددة",
      timing: "1 – 8 ديسمبر 2026",
      access: "أسبقية الحجز عبر FIFA.com/tickets",
      details:
        "بيع 596,521 تذكرة في 111 دولة؛ نفدت باقة Brazil Team Pass (من 205 ريالات لمباريات 24 يونيو ريو و29 يونيو ساو باولو و4 يوليو برازيليا) خلال 90 دقيقة.",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "المرحلة 2 — البيع المسبق الحصري لحاملي Visa (الـ64 مباراة)",
      timing: "14 ديسمبر (10:00 برازيليا / 16:00 مكة) – 21 ديسمبر 2026 (06:00 برازيليا / 12:00 مكة)",
      access: "بطاقات Visa المؤهلة (+ PIX في البرازيل) · أسبقية الحجز",
      details:
        "400,000+ تذكرة خلال 9 ساعات (متجاوزاً مليون+ تذكرة)؛ نفدت حصص Visa للافتتاح ونهائي ماراكانا في 70 دقيقة قبل طرح دفعة المرحلة 3. تبدأ الفئة 3 من 30 ريالاً (~5$) وmeia-entrada من 15 ريالاً (حد 10 للمباراة / 100 للأسرة).",
      status: "next",
    },
    {
      id: "general-public",
      phase: "المرحلة 3 — البيع العام للجمهور (تذاكر فردية)",
      timing: "21 ديسمبر 2026 (10:00 برازيليا / 16:00 مكة) – 23 مارس 2027 (10:00 برازيليا / 16:00 مكة)",
      access: "جميع المشجعين والبطاقات (Visa وMastercard وPIX في البرازيل)",
      details:
        "ينطلق بعد 4 ساعات من إغلاق Visa المسبق، متضمناً دفعات إضافية مؤكدة للافتتاح ونهائي ماراكانا وجميع المباريات الـ64 (حتى 10 للمباراة / 100 للأسرة).",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "المرحلة 4 — اللحظة الأخيرة ومنصة إعادة البيع الرسمية",
      timing: "ربيع 2027 حتى 25 يوليو 2027",
      access: "FIFA.com/tickets ومنصة إعادة البيع الرسمية للفيفا",
      details:
        "المقاعد المتبقية وإعادة البيع الرسمية الموثّقة بين المشجعين عبر التطبيق الرقمي حتى أيام المباريات.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "الأسعار المؤكدة من الفيفا: الفئة 3 من 30 ريالاً (~5 دولارات)، مع meia-entrada بنصف السعر (من 15 ريالاً) للطلاب وكبار السن (60+) ومسجلي CadÚnico في البرازيل (Lei nº 15.421/2026)، ودعم الدفع عبر PIX داخل البرازيل.",
  rulesHeading: "5 قواعد إلزامية من الفيفا وتطبيق التذاكر الرقمي",
  rules: [
    {
      title: "حساب FIFA ID مجاني، عمر 18+ وحد 10/100 تذكرة:",
      body: "يشترط أن لا يقل عمر المشتري عن 18 عاماً مع تسجيل FIFA ID عبر FIFA.com/tickets، وبحد أقصى 10 تذاكر لكل مباراة و100 تذكرة إجمالاً لكل عنوان أسرة.",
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
      title: "باقات المرحلة 1 (Team Pass وArena Pass) والضيافة المتاحة حالياً:",
      body: "اقتصر بيع الباقات المتعددة (Team Pass من 205 ريالات، Arena Pass، وFlex Pass) على المرحلة الأولى التي أُغلقت في 8 ديسمبر. أما الآن فتتوفر باقات الضيافة الرسمية على FIFA.com/hospitality (منذ 11 ديسمبر)، والبيع المسبق الفردي لحاملي Visa (من 30 ريالاً) مفتوح من 14 إلى 21 ديسمبر، ثم المرحلة 3 العامة من 21 ديسمبر 2026 إلى 23 مارس 2027.",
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
      body: "منذ 10 أبريل 2025، يحتاج حاملو جوازات الولايات المتحدة وكندا وأستراليا إلى تأشيرة إلكترونية مسبقة (80.90 دولاراً حصرياً عبر البوابة الرسمية brazil.vfsevisa.com؛ ولا يُشترط امتلاك تذكرة مباراة للتقديم). بينما يدخل مواطنو المغرب (حتى 90 يوماً بدون تأشيرة سياحية)، والاتحاد الأوروبي، والمملكة المتحدة، وتركيا، واليابان، ودول ميركوسور بدون تأشيرة لمدة تصل إلى 90 يوماً (يُنصح لمواطني باقي الدول بمراجعة القنصلية البرازيلية مبكراً).",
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
      q: "متى ينتهي بيع Visa المسبق وهل ستتوفر تذاكر للافتتاح والنهائي؟",
      a: "يستمر بيع Visa المسبق عبر FIFA.com/tickets حتى 21 ديسمبر (06:00 برازيليا)، بعد بيع 400,000+ تذكرة في 9 ساعات وتجاوز مليون+ تذكرة إجمالاً. رغم نفاد حصة Visa للافتتاح ونهائي ماراكانا خلال 70 دقيقة، أكدت الفيفا فتح حصص جديدة لجميع البطاقات في المرحلة 3 العامة (21 ديسمبر 10:00 برازيليا – 23 مارس 2027) من 30 ريالاً.",
    },
    {
      q: "هل يحتاج المشجعون إلى تأشيرة دخول للبرازيل في 2027 وهل التذكرة شرط للتقديم؟",
      a: "حاملو جوازات الولايات المتحدة وكندا وأستراليا يحتاجون إلى التأشيرة الإلكترونية (80.90 دولاراً عبر البوابة الرسمية brazil.vfsevisa.com)، وتؤكد الفيفا أن تذكرة المباراة ليست شرطاً للتقديم. أما مواطنو المغرب والاتحاد الأوروبي والمملكة المتحدة وتركيا واليابان ودول ميركوسور فيدخلون البرازيل بدون تأشيرة سياحية حتى 90 يوماً.",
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
      a: "توفر الفيفا ثلاث باقات رسمية (Team Pass للمنتخب من 205 ريالات، وArena Pass للملعب بخصم حتى 27%، وباقات الضيافة الرسمية VIP)، إضافة إلى التذاكر الفردية لجميع المباريات الـ64 بدءاً من 14 ديسمبر (من 30 ريالاً). وعقب قرعة 11 ديسمبر، تواجه البرازيل (A1) نيوزيلندا يوم 24 يونيو في ماراكانا (ريو)، وكوريا الشمالية يوم 29 يونيو في أرينا إيتاكيرا (ساو باولو)، والفائز من المسار 1 يوم 4 يوليو في ماني غارينشا (برازيليا).",
    },
  ],
};

const JA: WwcTicketsCopy = {
  eyebrow: "2027 FIFA女子ワールドカップ · 公式チケット・ビザ・現地観戦ガイド",
  h1: "2027女子W杯チケット：Visa先行販売（12/14〜21）・価格・ブラジル旅行ガイド",
  lead:
    "ブラジル2027（2027年6月24日〜7月25日）の公式チケットはFIFA.com/tickets限定で販売され、第1期の596,521枚（111カ国）と12月14日のVisa先行販売開始9時間での400,000枚+販売により、大会累計販売数は早くも100万枚（1M+）を突破しました（購入上位5カ国：ブラジル、米国、英国、メキシコ、フランス）。12月14〜21日のVisa先行販売に続き、第3期一般販売も12月21日〜2027年3月23日に実施されます。",
  officialBannerLabel: "開催中 · Visa先行販売 12/14〜21（累計100万枚+突破）",
  officialBannerText:
    "WorldCupMatchDayは独立系編集ガイドでありチケット販売は行いません。初日9時間で400,000枚+が売れ累計100万枚+に達し、マラカナン開幕戦・決勝のVisa先行枠は70分で完売しましたが、FIFAは12月21日 10:00 BRT（22:00 JST）開始の第3期一般販売（全カード対応）で人気試合の追加在庫を再放出すると発表済みです（18歳以上・1試合最大10枚／1世帯100枚）。",
  officialPortalCta: "FIFA.com/tickets を開く ↗",
  phasesHeading: "FIFA公式チケット販売フェーズ＆最低価格30レアル（約5ドル）",
  phasesLead:
    "第1期（596,521枚・初日24時間518,333枚）に続き、12月14日のVisa先行販売は最初の9時間で400,000枚+を追加し累計100万枚+（1M+）を突破（上位5カ国：ブラジル・米国・英国・メキシコ・フランス）。全ファン対象の一般販売第3期は12月21日〜2027年3月23日に開催されます。",
  phasesTableCaption: "2027 FIFA女子ワールドカップ 公式チケット販売カレンダー",
  colPhase: "販売フェーズ",
  colTiming: "公式期間（現地BRT / 日本時間）",
  colAccess: "対象・購入方式",
  colDetails: "対象試合・価格ハイライト",
  statusCompleted: "終了",
  statusNext: "開催中 · 12/14〜21",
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
      timing: "12月14日 10:00 BRT（22:00 JST）〜 12月21日 06:00 BRT（18:00 JST）",
      access: "対象Visaカード（ブラジル国内はPIX対応） · 先着順",
      details:
        "最初の9時間で400,000枚+を販売（累計100万枚+突破）。マラカナン開幕戦と決勝のVisa枠は70分で完売（第3期で追加放出）。カテゴリー3は30レアル〜、meia-entradaは15レアル〜（1試合最大10枚・1世帯100枚）。",
      status: "next",
    },
    {
      id: "general-public",
      phase: "フェーズ3 — 一般販売（単券）",
      timing: "2026年12月21日 10:00 BRT（22:00 JST）〜 2027年3月23日 10:00 BRT（22:00 JST）",
      access: "全ファン・主要決済手段（Visa・Mastercard・ブラジルPIX等）",
      details:
        "Visa先行販売終了の4時間後に開始。開幕戦・マラカナン決勝を含む人気カードの追加在庫も全カード向けに開放されます（1試合最大10枚・1世帯100枚）。",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "フェーズ4 — 直前販売＆FIFA公式リセール",
      timing: "2027年春〜7月25日",
      access: "FIFA.com/tickets・FIFA公式リセールプラットフォーム",
      details:
        "大会直前の残席放出および公式モバイルアプリを通じたファン間の定価公式リセール。",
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
      title: "第1期パッケージ（終了）＆ 発売中の公式ホスピタリティ:",
      body: "Team Pass（205レアル〜）・Arena Pass（最大27%割引）・Flex Pass等の複数試合パックは第1期（12月8日終了）限定でした。現在は12月11日開始のFIFA公式ホスピタリティ（FIFA.com/hospitality）、12月14〜21日のVisa単券先行販売（30レアル〜）、そして12月21日〜2027年3月23日の第3期一般販売が案内されています。",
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
      q: "Visa先行販売はいつまでですか？開幕戦や決勝の追加チケットは出ますか？",
      a: "Visa限定先行販売はFIFA.com/ticketsで12月21日 06:00 BRT（18:00 JST）まで実施され、初日9時間で400,000枚+が売れて累計100万枚（1M+）を超えました。開幕戦ブラジル対NZ（6/24）と決勝（7/25）のVisa先行枠は70分で完売しましたが、FIFAは12月21日 22:00 JST開始の第3期一般販売（全カード対応）で追加枠を再販売すると案内しています（30レアル〜）。",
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
      a: "FIFA公式パッケージにはTeam Pass（代表3試合パック、205レアル〜）、Arena Pass（会場別パック、最大27%割引）、公式ホスピタリティVIP枠の3種があり、12月14日からは全64試合の単券（30レアル〜）が発売されます。12月11日の抽選会により、A1ブラジルは6月24日にリオ・マラカナンでニュージーランド、6月29日にサンパウロ・アレーナ・イタケーラで北朝鮮、7月4日にブラジリア・マネ・ガヒンシャでパス1勝者と対戦します。",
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

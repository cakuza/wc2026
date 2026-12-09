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
  eyebrow: "2027 FIFA Women's World Cup · Official Portal & Travel Guide",
  h1: "2027 Women's World Cup Tickets & Brazil Travel Guide",
  lead:
    "Official tickets for Brazil 2027 (June 24 – July 25, 2027) are sold exclusively through FIFA.com/tickets. Track the completed Phase 1 package window, the upcoming Visa Presale and General Public individual ticket releases after the December 11 Final Draw, plus essential Brazilian Real (BRL) currency and travel planning.",
  officialBannerLabel: "Official Sales Portal Only",
  officialBannerText:
    "WorldCupMatchDay is an independent guide and does not sell tickets. Create a free FIFA ID at FIFA.com/tickets before the Visa Presale opens.",
  officialPortalCta: "Visit FIFA.com/tickets ↗",
  phasesHeading: "Official FIFA Ticket Sales Phases",
  phasesLead:
    "FIFA opened multi-match packages on December 1–8, 2026. Individual single-match tickets follow the December 11 Final Draw once the complete 64-match schedule and host city assignments are published.",
  phasesTableCaption: "2027 FIFA Women's World Cup Official Ticket Sales Phases",
  colPhase: "Sales Phase",
  colTiming: "Window / Timing",
  colAccess: "Eligibility & Format",
  colDetails: "What Is Included",
  statusCompleted: "Completed",
  statusNext: "Up Next",
  statusUpcoming: "Upcoming",
  phases: [
    {
      id: "packages",
      phase: "Phase 1 — Multi-Match Packages",
      timing: "Dec 1 – Dec 8, 2026",
      access: "First-come, first-served on FIFA.com/tickets",
      details: "Brazil Team Pass, Arena Pass (by venue), and Flex Pass multi-match bundles.",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "Phase 2 — Visa Presale (Individual Tickets)",
      timing: "After Dec 11 Final Draw (exact dates TBA by FIFA)",
      access: "Visa cardholders · First-come, first-served",
      details: "Single-match tickets once the 64-match fixture calendar and stadium dates are confirmed.",
      status: "next",
    },
    {
      id: "general-public",
      phase: "Phase 3 — General Public (Individual Tickets)",
      timing: "Following Visa Presale (dates TBA by FIFA)",
      access: "All accepted payment methods on FIFA.com/tickets",
      details: "Open individual match tickets across group stage and knockout rounds.",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "Phase 4 — Last-Minute Sales & Official Resale",
      timing: "Closer to June 24 – July 25, 2027",
      access: "FIFA.com/tickets & FIFA Official Resale Platform",
      details: "Remaining seat inventory and verified fan-to-fan ticket exchanges before kickoff.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "Official single-match face-value prices and exact Visa Presale dates are announced by FIFA on FIFA.com/tickets following the December 11 Final Draw.",
  rulesHeading: "Key Rules Before You Buy",
  rules: [
    {
      title: "Free FIFA ID required:",
      body: "Every buyer must register a FIFA ID on FIFA.com/tickets ahead of time to enter virtual waiting rooms when sales open.",
    },
    {
      title: "No box-office ticket sales at stadiums:",
      body: "FIFA does not sell walk-up tickets at host stadiums during the tournament. All match access is digital through the official FIFA ticketing portal and app.",
    },
    {
      title: "Official Hospitality:",
      body: "Fans seeking lounge access or bundled matchday hospitality can register directly on FIFA's official hospitality portal rather than unverified third-party brokers.",
    },
    {
      title: "Avoid unauthorized resellers:",
      body: "Only purchase via FIFA.com/tickets or FIFA's official resale platform to avoid invalid transfers or cancelled mobile tickets.",
    },
  ],
  travelHeading: "Brazil Currency (BRL) & Matchday Travel Essentials",
  travelLead:
    "Planning a trip across Brazil's eight host cities in June and July 2027 starts with local currency basics, austral winter weather differences, and domestic flight distances.",
  travelCards: [
    {
      id: "brl-currency",
      title: "Currency: Brazilian Real (BRL / R$)",
      badge: "Payments & Cards",
      body: "Brazil's currency is the Brazilian Real (BRL, symbol R$). Contactless Visa and Mastercard payments (plus Apple Pay and Google Pay) are accepted almost everywhere across all 8 host cities, including hotels, rideshares, restaurants, and most kiosks. Always choose 'Charge in BRL' on card terminals to avoid poor conversion markups, and keep a small cash reserve for street vendors.",
    },
    {
      id: "pix-note",
      title: "Pix vs. International Cards",
      badge: "Local Tip",
      body: "Pix is Brazil's instant bank-transfer system used daily by locals, but standard Pix accounts require a Brazilian bank and CPF tax ID. International visitors should rely on zero-FX-fee credit/debit cards and official ATMs inside airports, malls, or major bank branches.",
    },
    {
      id: "winter-packing",
      title: "June–July Weather: Tropical North vs. Cool South",
      badge: "Austral Winter",
      body: "June 24 – July 25 falls during Brazil's winter. Expect 26–28°C tropical warmth in Fortaleza, Recife, and Salvador, mild 19–22°C days in Rio de Janeiro and Brasília (chilly evenings at 1,172m), and cool 14–16°C winter nights in Porto Alegre. Pack layers if following a team across regions.",
    },
    {
      id: "flights-timezone",
      title: "Single Time Zone (BRT) & Continent-Scale Flights",
      badge: "Logistics",
      body: "All 8 host cities share Brasília Time (BRT, UTC-3) with no daylight saving shifts in June–July. Because distances reach ~3,200 km (~4.5 hours by air) between Porto Alegre and Fortaleza, wait until the December 11 Final Draw confirms your team's venues before booking non-refundable domestic flights.",
    },
  ],
  ctaDraw: "Dec 11 Final Draw & Schedule",
  ctaStadiums: "8 Stadiums & Climate Matrix",
  ctaTeams: "Qualified Teams (29/32)",
  faqHeading: "Tickets & Brazil Travel FAQ",
  faqs: [
    {
      q: "When do individual 2027 FIFA Women's World Cup tickets go on sale?",
      a: "Multi-match packages (Brazil Team Pass, Arena Pass, and Flex Pass) ran December 1–8, 2026. Individual single-match tickets open after the December 11, 2026 Final Draw — starting with a Visa Presale, followed by General Public and Last-Minute phases on FIFA.com/tickets.",
    },
    {
      q: "Where can I buy official Brazil 2027 tickets, and are tickets sold at stadiums?",
      a: "Official tickets are sold exclusively online at FIFA.com/tickets (a free FIFA ID is required). Tickets are not sold at stadium box offices during the tournament.",
    },
    {
      q: "What currency is used in Brazil for the 2027 Women's World Cup?",
      a: "Brazil uses the Brazilian Real (BRL, symbol R$). Contactless Visa and Mastercard cards work widely across all 8 host cities; choose to pay in BRL on card terminals to avoid dynamic currency conversion fees.",
    },
    {
      q: "When will fans know which Brazilian cities each team plays in?",
      a: "FIFA publishes the full 64-match schedule — including exact stadium assignments and kickoff times across all 8 host cities — immediately after the December 11, 2026 Final Draw in Rio de Janeiro.",
    },
  ],
};

const TR: WwcTicketsCopy = {
  eyebrow: "2027 FIFA Kadınlar Dünya Kupası · Bilet ve Seyahat Rehberi",
  h1: "2027 Kadınlar Dünya Kupası Biletleri ve Brezilya Rehberi",
  lead:
    "Brezilya 2027 (24 Haziran – 25 Temmuz 2027) resmi biletleri yalnızca FIFA.com/tickets üzerinden satılıyor. 1–8 Aralık'ta tamamlanan çoklu maç paketleri, 11 Aralık Kurası sonrası açılacak Visa Ön Satış ve Genel Satış takvimi ile Brezilya Reali (BRL) ve seyahat ipuçlarını burada bulabilirsiniz.",
  officialBannerLabel: "Yalnızca Resmi Satış Portalı",
  officialBannerText:
    "WorldCupMatchDay bağımsız bir rehberdir ve bilet satışı yapmaz. Visa Ön Satışı açılmadan önce FIFA.com/tickets adresinde ücretsiz FIFA ID oluşturun.",
  officialPortalCta: "FIFA.com/tickets'a Git ↗",
  phasesHeading: "Resmi FIFA Bilet Satış Aşamaları",
  phasesLead:
    "1–8 Aralık 2026 paket döneminin ardından tek maçlık biletler, 11 Aralık Final Kurası ve 64 maçlık fikstürün açıklanmasıyla birlikte aşamalı olarak satışa çıkacak.",
  phasesTableCaption: "2027 FIFA Kadınlar Dünya Kupası Resmi Bilet Satış Takvimi",
  colPhase: "Satış Aşaması",
  colTiming: "Tarih / Dönem",
  colAccess: "Katılım ve Yöntem",
  colDetails: "Kapsam",
  statusCompleted: "Tamamlandı",
  statusNext: "Sıradaki",
  statusUpcoming: "Yakında",
  phases: [
    {
      id: "packages",
      phase: "1. Aşama — Çoklu Maç Paketleri",
      timing: "1 – 8 Aralık 2026",
      access: "FIFA.com/tickets üzerinden ilk gelen alır",
      details: "Brazil Team Pass, Arena Pass (stadyum bazlı) ve Flex Pass çoklu maç paketleri.",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "2. Aşama — Visa Ön Satışı (Tek Maç)",
      timing: "11 Aralık Kurası sonrası (kesin tarih FIFA tarafından açıklanır)",
      access: "Visa kart sahipleri · İlk gelen alır",
      details: "64 maçlık fikstür ve şehirler netleştikten sonra tek maçlık biletler.",
      status: "next",
    },
    {
      id: "general-public",
      phase: "3. Aşama — Genel Satış (Tek Maç)",
      timing: "Visa Ön Satışı sonrası (tarih FIFA tarafından duyurulur)",
      access: "FIFA.com/tickets üzerinden tüm geçerli ödeme yöntemleri",
      details: "Grup ve eleme turları için herkese açık tek maçlık bilet satışı.",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "4. Aşama — Son Dakika ve Resmi İkinci El",
      timing: "24 Haziran – 25 Temmuz 2027 yaklaştığında",
      access: "FIFA.com/tickets ve FIFA Resmi Yeniden Satış Platformu",
      details: "Turnuva öncesi kalan koltuklar ve doğrulanmış taraftar devir biletleri.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "Tek maçlık resmi bilet fiyatları ve kesin Visa Ön Satış tarihleri, 11 Aralık Final Kurası sonrasında FIFA tarafından FIFA.com/tickets üzerinden ilan edilecektir.",
  rulesHeading: "Bilet Almadan Önce Bilmeniz Gerekenler",
  rules: [
    {
      title: "Ücretsiz FIFA ID zorunlu:",
      body: "Satış sıralarına girebilmek için önceden FIFA.com/tickets üzerinde ücretsiz FIFA ID hesabı açmanız gerekir.",
    },
    {
      title: "Stadyum gişelerinde bilet satışı yok:",
      body: "Turnuva boyunca stadyum kapılarında bilet satılmayacak; tüm girişler resmi FIFA dijital bilet uygulamasıyla yapılacak.",
    },
    {
      title: "Resmi Hospitality paketleri:",
      body: "VIP/ağırlama paketleri için yalnızca FIFA'nın resmi hospitality kayıt kanalı kullanılmalıdır.",
    },
    {
      title: "Yetkisiz satıcılardan uzak durun:",
      body: "İptal veya geçersiz QR riskine karşı yalnızca FIFA.com/tickets ve FIFA Resmi Yeniden Satış Platformu'nu kullanın.",
    },
  ],
  travelHeading: "Brezilya Para Birimi (BRL) ve Seyahat İpuçları",
  travelLead:
    "Haziran–Temmuz 2027'de Brezilya'nın 8 ev sahibi şehrini takip edecek taraftarlar için para birimi, güney yarımküre kış iklimi ve iç hat uçuş özeti.",
  travelCards: [
    {
      id: "brl-currency",
      title: "Para Birimi: Brezilya Reali (BRL / R$)",
      badge: "Ödeme ve Kartlar",
      body: "Brezilya'nın resmi para birimi Brezilya Reali'dir (BRL, R$). 8 ev sahibi şehrin tamamında temassız Visa/Mastercard ve Apple Pay/Google Pay yaygın şekilde geçer. POS cihazlarında kur farkı ödememek için her zaman 'BRL' seçeneğini işaretleyin; sokak satıcıları için az miktarda nakit bulundurun.",
    },
    {
      id: "pix-note",
      title: "Pix ve Yabancı Kart Kullanımı",
      badge: "Yerel İpucu",
      body: "Brezilya'da yerel anlık transfer sistemi Pix çok yaygındır ancak yerel banka ve CPF vergi numarası gerektirir. Yabancı ziyaretçiler düşük komisyonlu uluslararası kartları ve havalimanı/AVM içindeki büyük banka ATM'lerini tercih etmelidir.",
    },
    {
      id: "winter-packing",
      title: "Haziran–Temmuz İklimi: Sıcak Kuzey, Serin Güney",
      badge: "Güney Kışı",
      body: "Turnuva Brezilya kışına denk gelir. Fortaleza, Recife ve Salvador 26–28°C tropikal sıcaklıktayken Rio ve Brasília 19–22°C ılıman (Brasília geceleri 1.172 m rakımda serin), Porto Alegre ise 14–16°C serin ve nemlidir. Bölgeler arası seyahatte katmanlı giyinin.",
    },
    {
      id: "flights-timezone",
      title: "Tek Saat Dilimi (BRT) ve İç Hat Uçuşları",
      badge: "Lojistik",
      body: "8 ev sahibi şehrin tamamı Brasília Saati'ni (BRT, UTC-3) kullanır. Porto Alegre ile Fortaleza arası ~3.200 km (~4,5 saat uçuş) olduğu için iadesiz iç hat biletlerinizi 11 Aralık Kurası'nda takımınızın şehirleri kesinleştikten sonra alın.",
    },
  ],
  ctaDraw: "11 Aralık Kurası ve Fikstür",
  ctaStadiums: "8 Stadyum ve İklim Matrisi",
  ctaTeams: "Katılan Takımlar (29/32)",
  faqHeading: "Biletler ve Brezilya Seyahati SSS",
  faqs: [
    {
      q: "2027 Kadınlar Dünya Kupası tek maçlık biletleri ne zaman satışa çıkıyor?",
      a: "Çoklu maç paketleri (Brazil Team Pass, Arena Pass, Flex Pass) 1–8 Aralık 2026'da tamamlandı. Tek maçlık biletler 11 Aralık 2026 Kurası sonrasında önce Visa Ön Satışı, ardından Genel Satış ve Son Dakika aşamalarıyla FIFA.com/tickets üzerinden açılacak.",
    },
    {
      q: "Resmi Brezilya 2027 biletleri nereden alınır, stadyum gişesinde satılır mı?",
      a: "Resmi biletler yalnızca FIFA.com/tickets adresinden (ücretsiz FIFA ID ile) satılır. Turnuva sırasında stadyum gişelerinde bilet satışı yapılmaz.",
    },
    {
      q: "Brezilya'da hangi para birimi kullanılıyor?",
      a: "Brezilya Reali (BRL, R$) kullanılır. 8 ev sahibi şehirde temassız Visa ve Mastercard yaygın olarak geçer; kartla öderken POS cihazında BRL cinsinden tahsilat seçmeniz önerilir.",
    },
    {
      q: "Takımların hangi Brezilya şehirlerinde oynayacağı ne zaman kesinleşir?",
      a: "11 Aralık 2026'da Rio'daki Final Kurası tamamlanır tamamlanmaz FIFA 64 maçlık tam fikstürü, stadyumları ve başlama saatlerini yayınlayacaktır.",
    },
  ],
};

const PT: WwcTicketsCopy = {
  eyebrow: "Copa do Mundo Feminina 2027 · Ingressos Oficiais e Viagem",
  h1: "Ingressos Copa Feminina 2027 e Guia de Viagem no Brasil",
  lead:
    "Os ingressos oficiais para o Brasil 2027 (24 de junho a 25 de julho de 2027) são vendidos exclusivamente em FIFA.com/tickets. Acompanhe a Fase 1 concluída de pacotes, a Pré-venda Visa e a Venda Geral de jogos avulsos após o Sorteio de 11 de dezembro, além de dicas práticas sobre moeda (Real / BRL) e deslocamento entre as 8 sedes.",
  officialBannerLabel: "Apenas Portal Oficial da FIFA",
  officialBannerText:
    "O WorldCupMatchDay é um guia independente e não vende ingressos. Crie seu FIFA ID gratuito em FIFA.com/tickets antes da abertura da Pré-venda Visa.",
  officialPortalCta: "Acessar FIFA.com/tickets ↗",
  phasesHeading: "Fases Oficiais de Venda de Ingressos FIFA",
  phasesLead:
    "A janela de pacotes (1 a 8 de dezembro de 2026) já foi encerrada. Os ingressos individuais por partida abrem após o Sorteio Final de 11 de dezembro, quando sai a tabela completa dos 64 jogos.",
  phasesTableCaption: "Calendário Oficial de Venda de Ingressos — Copa Feminina 2027",
  colPhase: "Fase de Vendas",
  colTiming: "Janela / Previsão",
  colAccess: "Acesso e Formato",
  colDetails: "O que Está Incluído",
  statusCompleted: "Encerrada",
  statusNext: "Próxima Fase",
  statusUpcoming: "Em Breve",
  phases: [
    {
      id: "packages",
      phase: "Fase 1 — Pacotes de Múltiplos Jogos",
      timing: "1 a 8 de dezembro de 2026",
      access: "Ordem de chegada em FIFA.com/tickets",
      details: "Brazil Team Pass (jogos do Brasil), Arena Pass (por estádio) e Flex Pass.",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "Fase 2 — Pré-venda Visa (Jogos Avulsos)",
      timing: "Após o Sorteio de 11 dez (datas exatas a confirmar pela FIFA)",
      access: "Portadores de cartão Visa · Ordem de chegada",
      details: "Ingressos individuais após a publicação dos 64 jogos e datas por cidade-sede.",
      status: "next",
    },
    {
      id: "general-public",
      phase: "Fase 3 — Venda Geral (Jogos Avulsos)",
      timing: "Logo após a Pré-venda Visa (datas pela FIFA)",
      access: "Todos os meios aceitos em FIFA.com/tickets",
      details: "Venda aberta ao público geral para fase de grupos e mata-mata.",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "Fase 4 — Última Hora e Revenda Oficial",
      timing: "Próximo a 24 jun – 25 jul 2027",
      access: "FIFA.com/tickets e Plataforma Oficial de Revenda FIFA",
      details: "Lotes remanescentes e revenda verificada entre torcedores.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "Os valores oficiais de face e as datas exatas dos ingressos individuais serão divulgados pela FIFA em FIFA.com/tickets após o Sorteio Final de 11 de dezembro.",
  rulesHeading: "Regras Essenciais Antes de Comprar",
  rules: [
    {
      title: "FIFA ID gratuito obrigatório:",
      body: "Cadastre seu FIFA ID antecipadamente em FIFA.com/tickets para entrar na fila virtual assim que a venda abrir.",
    },
    {
      title: "Sem bilheteria física nos estádios:",
      body: "Não haverá venda de ingressos nas bilheterias das arenas durante o torneio. Todo acesso será digital pelo portal/app oficial da FIFA.",
    },
    {
      title: "Hospitalidade Oficial:",
      body: "Pacotes com áreas VIP e serviços de hospitalidade têm cadastro próprio diretamente nos canais oficiais da FIFA.",
    },
    {
      title: "Evite cambistas e sites não oficiais:",
      body: "Compre apenas em FIFA.com/tickets ou na plataforma oficial de revenda da FIFA para evitar ingressos cancelados.",
    },
  ],
  travelHeading: "Moeda (Real / BRL) e Planejamento entre as 8 Sedes",
  travelLead:
    "Informações práticas para torcedores brasileiros e estrangeiros sobre pagamentos em Real (BRL), diferenças climáticas do inverno brasileiro e voos internos.",
  travelCards: [
    {
      id: "brl-currency",
      title: "Moeda: Real Brasileiro (BRL / R$)",
      badge: "Pagamentos e Cartões",
      body: "A moeda oficial é o Real (BRL, R$). Cartões Visa e Mastercard por aproximação (além de Apple Pay e Google Pay) são aceitos em quase toda a rede hoteleira, restaurantes, aplicativos de transporte e quiosques nas 8 sedes. Visitantes estrangeiros devem sempre escolher cobrança em BRL na maquininha.",
    },
    {
      id: "pix-note",
      title: "Pix no Brasil vs. Cartões Internacionais",
      badge: "Dica Local",
      body: "O Pix domina o dia a dia no Brasil para quem possui conta local e CPF. Torcedores internacionais sem conta brasileira podem viajar tranquilamente com cartões internacionais sem taxa de câmbio e saques apenas em caixas eletrônicos de aeroportos e shoppings.",
    },
    {
      id: "winter-packing",
      title: "Inverno em Junho–Julho: Calor no Nordeste, Frio no Sul",
      badge: "Clima nas Sedes",
      body: "Entre 24 de junho e 25 de julho, Fortaleza, Recife e Salvador seguem quentes (26–28°C), Rio e Brasília ficam amenos (19–22°C, com noites frias e secas em Brasília) e Porto Alegre tem inverno real (14–16°C). Monte a mala conforme a rota da sua seleção.",
    },
    {
      id: "flights-timezone",
      title: "Fuso Único (BRT) e Distâncias Continentais",
      badge: "Logística",
      body: "Todas as 8 cidades-sede seguem o Horário de Brasília (UTC-3). Como a distância entre Porto Alegre e Fortaleza chega a ~3.200 km (~4h30 de voo), aguarde a tabela oficial pós-Sorteio de 11 de dezembro antes de emitir passagens não reembolsáveis.",
    },
  ],
  ctaDraw: "Sorteio de 11 Dez e Tabela",
  ctaStadiums: "8 Estádios e Matriz de Clima",
  ctaTeams: "Seleções Classificadas (29/32)",
  faqHeading: "Dúvidas sobre Ingressos e Viagem",
  faqs: [
    {
      q: "Quando começa a venda de ingressos individuais da Copa Feminina 2027?",
      a: "A Fase 1 de pacotes (Brazil Team Pass, Arena Pass e Flex Pass) ocorreu de 1 a 8 de dezembro de 2026. Os ingressos avulsos abrem após o Sorteio Final de 11 de dezembro, começando pela Pré-venda Visa seguida da Venda Geral em FIFA.com/tickets.",
    },
    {
      q: "Onde comprar ingressos oficiais e haverá venda na bilheteria dos estádios?",
      a: "A venda oficial acontece exclusivamente online em FIFA.com/tickets (com FIFA ID gratuito). Não haverá venda física nas bilheterias dos estádios durante a Copa.",
    },
    {
      q: "Qual moeda é usada no Brasil durante a Copa Feminina 2027?",
      a: "O Real Brasileiro (BRL, símbolo R$). Cartões por aproximação (Visa/Mastercard) funcionam amplamente nas 8 cidades-sede; turistas estrangeiros devem sempre optar pela cobrança em BRL na maquininha.",
    },
    {
      q: "Quando sai a tabela com as cidades onde cada seleção vai jogar?",
      a: "A FIFA publica a tabela completa das 64 partidas — com estádios e horários nas 8 sedes — logo após o Sorteio Final de 11 de dezembro de 2026 no Rio de Janeiro.",
    },
  ],
};

const ES: WwcTicketsCopy = {
  eyebrow: "Mundial Femenino 2027 · Entradas Oficiales y Viaje",
  h1: "Entradas Mundial Femenino 2027 y Guía de Viaje a Brasil",
  lead:
    "Las entradas oficiales para Brasil 2027 (24 de junio – 25 de julio de 2027) se venden únicamente en FIFA.com/tickets. Consulta las fases de venta tras el cierre de paquetes del 1–8 de diciembre, la próxima Preventa Visa y Venta General luego del Sorteo del 11 de diciembre, y guía de moneda (Real brasileño / BRL).",
  officialBannerLabel: "Solo Portal Oficial FIFA",
  officialBannerText:
    "WorldCupMatchDay es una guía independiente y no vende entradas. Crea tu FIFA ID gratuito en FIFA.com/tickets antes de la Preventa Visa.",
  officialPortalCta: "Ir a FIFA.com/tickets ↗",
  phasesHeading: "Fases Oficiales de Venta de Entradas",
  phasesLead:
    "Tras la ventana de paquetes de varios partidos (1–8 dic 2026), las entradas individuales saldrán a la venta después del Sorteo Final del 11 de diciembre y la publicación del calendario de 64 partidos.",
  phasesTableCaption: "Fases Oficiales de Venta de Entradas — Brasil 2027",
  colPhase: "Fase de Venta",
  colTiming: "Fechas / Ventana",
  colAccess: "Acceso y Formato",
  colDetails: "Qué Incluye",
  statusCompleted: "Completada",
  statusNext: "Siguiente",
  statusUpcoming: "Próximamente",
  phases: [
    {
      id: "packages",
      phase: "Fase 1 — Paquetes de Varios Partidos",
      timing: "1 – 8 dic 2026",
      access: "Por orden de llegada en FIFA.com/tickets",
      details: "Brazil Team Pass, Arena Pass (por sede) y Flex Pass.",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "Fase 2 — Preventa Visa (Entradas Individuales)",
      timing: "Tras el Sorteo del 11 dic (fechas exactas por confirmar)",
      access: "Titulares de tarjetas Visa · Por orden de llegada",
      details: "Entradas partido a partido una vez publicados los 64 encuentros y sedes.",
      status: "next",
    },
    {
      id: "general-public",
      phase: "Fase 3 — Venta General (Individuales)",
      timing: "Después de la Preventa Visa (fechas por FIFA)",
      access: "Todos los métodos aceptados en FIFA.com/tickets",
      details: "Venta abierta al público para fase de grupos y eliminatorias.",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "Fase 4 — Última Hora y Reventa Oficial",
      timing: "Cerca del 24 jun – 25 jul 2027",
      access: "FIFA.com/tickets y Plataforma Oficial de Reventa FIFA",
      details: "Entradas remanentes e intercambio verificado antes del torneo.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "Los precios oficiales de entradas individuales y fechas exactas de la Preventa Visa se publican en FIFA.com/tickets después del Sorteo del 11 de diciembre.",
  rulesHeading: "Reglas Clave Antes de Comprar",
  rules: [
    {
      title: "FIFA ID gratuito obligatorio:",
      body: "Registra tu FIFA ID con anticipación en FIFA.com/tickets para entrar a la sala de espera virtual.",
    },
    {
      title: "Sin venta en taquillas de los estadios:",
      body: "No habrá venta presencial en los estadios durante el torneo; el acceso es 100% digital mediante FIFA.",
    },
    {
      title: "Hospitality oficial:",
      body: "Los paquetes VIP y de hospitalidad se gestionan directamente a través del portal oficial de la FIFA.",
    },
    {
      title: "Evita revendedores no autorizados:",
      body: "Compra solo en FIFA.com/tickets o en la reventa oficial de FIFA para evitar entradas canceladas.",
    },
  ],
  travelHeading: "Moneda de Brasil (BRL) y Consejos de Viaje",
  travelLead:
    "Lo esencial sobre el Real brasileño (BRL), el clima de invierno austral en junio–julio y las distancias entre las 8 ciudades sede.",
  travelCards: [
    {
      id: "brl-currency",
      title: "Moneda: Real Brasileño (BRL / R$)",
      badge: "Pagos y Tarjetas",
      body: "La moneda oficial es el Real brasileño (BRL, R$). Las tarjetas contactless Visa y Mastercard (y Apple/Google Pay) funcionan ampliamente en las 8 sedes. Elige siempre cobrar en BRL en el datáfono para evitar recargos de conversión.",
    },
    {
      id: "pix-note",
      title: "Pix frente a Tarjetas Internacionales",
      badge: "Consejo Local",
      body: "Pix es el pago instantáneo local, pero requiere cuenta bancaria brasileña y CPF. Los viajeros internacionales operan sin problemas con tarjetas internacionales sin comisión y cajeros en aeropuertos o centros comerciales.",
    },
    {
      id: "winter-packing",
      title: "Clima Junio–Julio: Norte Tropical vs. Sur Fresco",
      badge: "Invierno Austral",
      body: "Fortaleza, Recife y Salvador rondan los 26–28°C; Río y Brasilia son templados (19–22°C, noches frescas a 1.172 m); Porto Alegre baja a 14–16°C. Empaca capas si sigues a tu selección por varias regiones.",
    },
    {
      id: "flights-timezone",
      title: "Huso Horario Único (BRT) y Vuelos Internos",
      badge: "Logística",
      body: "Las 8 sedes comparten la hora de Brasilia (BRT, UTC-3). Con ~3.200 km (~4,5 h en avión) entre Porto Alegre y Fortaleza, espera al calendario oficial tras el Sorteo del 11 de diciembre antes de comprar vuelos no reembolsables.",
    },
  ],
  ctaDraw: "Sorteo 11 Dic y Calendario",
  ctaStadiums: "8 Estadios y Clima",
  ctaTeams: "Clasificadas (29/32)",
  faqHeading: "Preguntas sobre Entradas y Viaje",
  faqs: [
    {
      q: "¿Cuándo salen a la venta las entradas individuales del Mundial Femenino 2027?",
      a: "Los paquetes (Brazil Team Pass, Arena Pass y Flex Pass) cerraron del 1 al 8 de diciembre de 2026. Las entradas individuales abren tras el Sorteo del 11 de diciembre, empezando con Preventa Visa y luego Venta General en FIFA.com/tickets.",
    },
    {
      q: "¿Dónde comprar entradas oficiales y se venden en los estadios?",
      a: "Solo en FIFA.com/tickets con un FIFA ID gratuito. No se venden entradas en las taquillas de los estadios durante el Mundial.",
    },
    {
      q: "¿Qué moneda se usa en Brasil para el Mundial Femenino 2027?",
      a: "El Real brasileño (BRL, R$). Las tarjetas Visa y Mastercard sin contacto son aceptadas ampliamente en las 8 sedes; paga siempre en BRL en el terminal.",
    },
    {
      q: "¿Cuándo se sabrá en qué ciudades juega cada selección?",
      a: "La FIFA publica el calendario completo de 64 partidos con estadios y horarios inmediatamente después del Sorteo Final del 11 de diciembre de 2026 en Río.",
    },
  ],
};

const FR: WwcTicketsCopy = {
  eyebrow: "Coupe du Monde Féminine 2027 · Billets & Voyage",
  h1: "Billets Mondial Féminin 2027 et Guide Voyage Brésil",
  lead:
    "Les billets officiels pour Brésil 2027 (24 juin – 25 juillet 2027) sont vendus exclusivement sur FIFA.com/tickets. Suivez les phases après les packs du 1er au 8 décembre, la prévente Visa puis la vente générale après le tirage du 11 décembre, ainsi que l'essentiel sur la monnaie (Real brésilien / BRL).",
  officialBannerLabel: "Portail Officiel FIFA Uniquement",
  officialBannerText:
    "WorldCupMatchDay est un guide indépendant et ne vend pas de billets. Créez un FIFA ID gratuit sur FIFA.com/tickets avant l'ouverture de la prévente Visa.",
  officialPortalCta: "Aller sur FIFA.com/tickets ↗",
  phasesHeading: "Phases Officielles de Billetterie FIFA",
  phasesLead:
    "Après les packs multi-matchs (1–8 déc. 2026), les billets à l'unité ouvriront après le tirage au sort du 11 décembre et la publication du calendrier des 64 matchs.",
  phasesTableCaption: "Phases Officielles de Vente de Billets — Brésil 2027",
  colPhase: "Phase de Vente",
  colTiming: "Période",
  colAccess: "Accès et Format",
  colDetails: "Contenu",
  statusCompleted: "Terminée",
  statusNext: "Prochaine",
  statusUpcoming: "À Venir",
  phases: [
    {
      id: "packages",
      phase: "Phase 1 — Packs Multi-Matchs",
      timing: "1er – 8 déc. 2026",
      access: "Premier arrivé, premier servi sur FIFA.com/tickets",
      details: "Brazil Team Pass, Arena Pass (par stade) et Flex Pass.",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "Phase 2 — Prévente Visa (Billets Individuels)",
      timing: "Après le tirage du 11 déc. (dates précises par la FIFA)",
      access: "Titulaires de carte Visa · Premier arrivé, premier servi",
      details: "Billets match par match dès la publication du calendrier des 64 rencontres.",
      status: "next",
    },
    {
      id: "general-public",
      phase: "Phase 3 — Vente Générale (Billets Individuels)",
      timing: "Après la prévente Visa (dates par la FIFA)",
      access: "Tous moyens de paiement sur FIFA.com/tickets",
      details: "Vente ouverte à tous pour les poules et la phase finale.",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "Phase 4 — Dernière Minute & Revente Officielle",
      timing: "À l'approche du 24 juin – 25 juil. 2027",
      access: "FIFA.com/tickets et plateforme officielle de revente FIFA",
      details: "Dernières places disponibles et revente vérifiée entre supporters.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "Les tarifs officiels des billets à l'unité et les dates exactes de la prévente Visa seront publiés par la FIFA sur FIFA.com/tickets après le tirage du 11 décembre.",
  rulesHeading: "Règles Essentielles Avant d'Acheter",
  rules: [
    {
      title: "FIFA ID gratuit obligatoire :",
      body: "Créez votre compte FIFA ID sur FIFA.com/tickets avant l'ouverture pour accéder à la file d'attente virtuelle.",
    },
    {
      title: "Aucune vente aux guichets des stades :",
      body: "Aucun billet n'est vendu sur place aux stades pendant le tournoi ; tous les billets sont numériques via la FIFA.",
    },
    {
      title: "Hospitalité officielle :",
      body: "Les offres VIP et hospitalité s'enregistrent directement via le portail officiel de la FIFA.",
    },
    {
      title: "Évitez les revendeurs non agréés :",
      body: "Utilisez uniquement FIFA.com/tickets ou la plateforme officielle de revente FIFA.",
    },
  ],
  travelHeading: "Devise Brésilienne (BRL) & Conseils Voyage",
  travelLead:
    "Tout savoir sur le Real brésilien (BRL), les écarts de températures en hiver austral et les vols intérieurs entre les 8 villes hôtes.",
  travelCards: [
    {
      id: "brl-currency",
      title: "Devise : Real Brésilien (BRL / R$)",
      badge: "Paiements",
      body: "La monnaie locale est le Real brésilien (BRL, R$). Les cartes sans contact Visa/Mastercard (Apple Pay, Google Pay) sont acceptées presque partout dans les 8 villes hôtes. Choisissez toujours le paiement en BRL sur les terminaux.",
    },
    {
      id: "pix-note",
      title: "Pix vs Cartes Internationales",
      badge: "Astuce Locale",
      body: "Pix est le paiement instantané brésilien, mais il nécessite un compte local et un numéro CPF. Les visiteurs étrangers utilisent sans difficulté une carte internationale sans frais de change.",
    },
    {
      id: "winter-packing",
      title: "Climat Juin–Juillet : Nord Chaud, Sud Frais",
      badge: "Hiver Austral",
      body: "Fortaleza, Recife et Salvador affichent 26–28°C, Rio et Brasília 19–22°C (soirées fraîches à 1 172 m), et Porto Alegre 14–16°C. Prévoyez plusieurs couches si vous changez de région.",
    },
    {
      id: "flights-timezone",
      title: "Fuseau Unique (BRT) & Vols Intérieurs",
      badge: "Logistique",
      body: "Les 8 villes partagent l'heure de Brasília (UTC-3). Avec ~3 200 km (~4h30 de vol) entre Porto Alegre et Fortaleza, attendez le calendrier du 11 décembre avant de réserver vos vols internes.",
    },
  ],
  ctaDraw: "Tirage 11 Déc & Calendrier",
  ctaStadiums: "8 Stades & Climat",
  ctaTeams: "Qualifiées (29/32)",
  faqHeading: "Questions Billets & Voyage Brésil",
  faqs: [
    {
      q: "Quand ouvrent les billets individuels de la Coupe du Monde Féminine 2027 ?",
      a: "Les packs (Brazil Team Pass, Arena Pass, Flex Pass) se sont déroulés du 1er au 8 décembre 2026. Les billets à l'unité ouvrent après le tirage du 11 décembre : d'abord en prévente Visa, puis en vente générale sur FIFA.com/tickets.",
    },
    {
      q: "Où acheter des billets officiels et y a-t-il une billetterie au stade ?",
      a: "Uniquement sur FIFA.com/tickets avec un FIFA ID gratuit. Aucun billet n'est vendu aux guichets des stades pendant la compétition.",
    },
    {
      q: "Quelle est la monnaie au Brésil pour le Mondial Féminin 2027 ?",
      a: "Le Real brésilien (BRL, R$). Les cartes sans contact Visa et Mastercard sont largement acceptées dans les 8 villes hôtes ; payez toujours en BRL sur le terminal.",
    },
    {
      q: "Quand connaîtra-t-on les villes où jouera chaque équipe ?",
      a: "La FIFA publie le calendrier complet des 64 matchs avec stades et horaires juste après le tirage au sort du 11 décembre 2026 à Rio.",
    },
  ],
};

const DE: WwcTicketsCopy = {
  eyebrow: "FIFA Frauen-WM 2027 · Offizielle Tickets & Reise",
  h1: "Frauen-WM 2027 Tickets & Brasilien-Reiseguide",
  lead:
    "Offizielle Tickets für Brasilien 2027 (24. Juni – 25. Juli 2027) gibt es ausschließlich über FIFA.com/tickets. Alle Verkaufsphasen nach dem Paketverkauf (1.–8. Dez.), den kommenden Visa-Vorverkauf und freien Einzelverkauf nach der Auslosung am 11. Dezember sowie Währungstipps (Brasilianischer Real / BRL).",
  officialBannerLabel: "Nur offizielles FIFA-Portal",
  officialBannerText:
    "WorldCupMatchDay ist ein unabhängiger Guide und verkauft keine Tickets. Erstelle rechtzeitig eine kostenlose FIFA ID auf FIFA.com/tickets.",
  officialPortalCta: "Zu FIFA.com/tickets ↗",
  phasesHeading: "Offizielle FIFA-Ticketverkaufsphasen",
  phasesLead:
    "Nach den Mehrfach-Paketen (1.–8. Dez. 2026) folgen die Einzelspiel-Tickets im Anschluss an die Auslosung am 11. Dezember und den 64-Spiele-Spielplan.",
  phasesTableCaption: "Offizielle Ticketphasen — FIFA Frauen-WM 2027",
  colPhase: "Verkaufsphase",
  colTiming: "Zeitraum",
  colAccess: "Zugang & Format",
  colDetails: "Enthalten",
  statusCompleted: "Abgeschlossen",
  statusNext: "Als Nächstes",
  statusUpcoming: "Demnächst",
  phases: [
    {
      id: "packages",
      phase: "Phase 1 — Mehrfach-Ticketpakete",
      timing: "1. – 8. Dez. 2026",
      access: "First-come, first-served auf FIFA.com/tickets",
      details: "Brazil Team Pass, Arena Pass (pro Stadion) und Flex Pass.",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "Phase 2 — Visa-Vorverkauf (Einzeltickets)",
      timing: "Nach der Auslosung am 11. Dez. (Termine durch FIFA)",
      access: "Visa-Karteninhaber · First-come, first-served",
      details: "Einzelspiel-Tickets nach Veröffentlichung der 64 Spieltermine und Spielorte.",
      status: "next",
    },
    {
      id: "general-public",
      phase: "Phase 3 — Freier Verkauf (Einzeltickets)",
      timing: "Nach dem Visa-Vorverkauf (Termine durch FIFA)",
      access: "Alle Zahlungsarten auf FIFA.com/tickets",
      details: "Offener Verkauf für Gruppenphase und K.o.-Runden.",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "Phase 4 — Last-Minute & Offizieller Wiederverkauf",
      timing: "Vor dem 24. Juni – 25. Juli 2027",
      access: "FIFA.com/tickets & FIFA-Wiederverkaufsplattform",
      details: "Restkontingente und verifizierter Weiterverkauf zwischen Fans.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "Offizielle Einzelpreise und die exakten Termine für den Visa-Vorverkauf gibt die FIFA nach der Auslosung am 11. Dezember auf FIFA.com/tickets bekannt.",
  rulesHeading: "Wichtige Regeln vor dem Ticketkauf",
  rules: [
    {
      title: "Kostenlose FIFA ID nötig:",
      body: "Registriere vorab eine FIFA ID auf FIFA.com/tickets, um beim Verkaufsstart direkt in die Warteschlange zu kommen.",
    },
    {
      title: "Kein Verkauf an Stadionkassen:",
      body: "Während des Turniers gibt es keinen Vor-Ort-Ticketverkauf an den Stadien; alle Tickets laufen digital über die FIFA.",
    },
    {
      title: "Offizielle Hospitality:",
      body: "VIP- und Hospitality-Pakete werden ausschließlich über das offizielle FIFA-Portal vergeben.",
    },
    {
      title: "Keine inoffiziellen Zweitmarkthändler:",
      body: "Kaufe nur über FIFA.com/tickets oder den offiziellen FIFA-Wiederverkauf, um Stornierungen zu vermeiden.",
    },
  ],
  travelHeading: "Währung (BRL) & Brasilien-Reisetipps",
  travelLead:
    "Das Wichtigste zu Brasilianischem Real (BRL), südlichem Winterklima im Juni/Juli und Inlandsflügen zwischen den 8 Spielorten.",
  travelCards: [
    {
      id: "brl-currency",
      title: "Währung: Brasilianischer Real (BRL / R$)",
      badge: "Bezahlen",
      body: "Landeswährung ist der Brasilianische Real (BRL, R$). Kontaktlose Visa- und Mastercard-Zahlungen (sowie Apple/Google Pay) werden in allen 8 Spielorten fast überall akzeptiert. Am Terminal immer Abrechnung in BRL wählen.",
    },
    {
      id: "pix-note",
      title: "Pix vs. Internationale Karten",
      badge: "Praxistipp",
      body: "Pix ist Brasiliens Sofortzahlungssystem, erfordert aber ein lokales Konto samt CPF-Steuernummer. Internationale Gäste zahlen am besten mit gebührenfreien Kredit-/Debitkarten.",
    },
    {
      id: "winter-packing",
      title: "Juni–Juli-Wetter: Tropischer Norden, Kühler Süden",
      badge: "Südhalbkugel-Winter",
      body: "Fortaleza, Recife und Salvador liegen bei 26–28°C, Rio und Brasília bei milden 19–22°C (kühle Abende auf 1.172 m) und Porto Alegre bei 14–16°C. Zwiebellook für mehrere Spielorte einpacken.",
    },
    {
      id: "flights-timezone",
      title: "Eine Zeitzone (BRT) & Große Distanzen",
      badge: "Logistik",
      body: "Alle 8 Spielorte liegen in der Brasília-Zeit (UTC-3). Da Porto Alegre und Fortaleza ~3.200 km (~4,5 Flugstunden) trennen, erst nach dem Spielplan am 11. Dezember nicht stornierbare Inlandsflüge buchen.",
    },
  ],
  ctaDraw: "Auslosung 11. Dez & Spielplan",
  ctaStadiums: "8 Stadien & Klimamatrix",
  ctaTeams: "Qualifizierte Teams (29/32)",
  faqHeading: "Häufige Fragen zu Tickets & Reise",
  faqs: [
    {
      q: "Wann startet der Einzelverkauf für die Frauen-WM 2027?",
      a: "Die Paketphase (Brazil Team Pass, Arena Pass, Flex Pass) lief vom 1.–8. Dezember 2026. Einzeltickets starten nach der Auslosung am 11. Dezember zuerst im Visa-Vorverkauf und anschließend im freien Verkauf auf FIFA.com/tickets.",
    },
    {
      q: "Wo kann ich offizielle Tickets kaufen – auch direkt am Stadion?",
      a: "Offizielle Tickets gibt es nur online auf FIFA.com/tickets mit kostenloser FIFA ID. An den Stadionkassen findet während des Turniers kein Verkauf statt.",
    },
    {
      q: "Welche Währung gilt in Brasilien bei der Frauen-WM 2027?",
      a: "Der Brasilianische Real (BRL, R$). Kontaktlose Visa- und Mastercards werden in allen 8 Spielorten breit akzeptiert; am Kartenterminal stets in BRL abrechnen lassen.",
    },
    {
      q: "Wann steht fest, in welchen Städten welche Teams spielen?",
      a: "Direkt nach der Gruppenauslosung am 11. Dezember 2026 in Rio veröffentlicht die FIFA den kompletten 64-Spiele-Plan mit allen Stadien und Anstoßzeiten.",
    },
  ],
};

const AR: WwcTicketsCopy = {
  eyebrow: "كأس العالم للسيدات 2027 · التذاكر الرسمية والسفر",
  h1: "تذاكر كأس العالم للسيدات 2027 ودليل السفر إلى البرازيل",
  lead:
    "تُباع التذاكر الرسمية لمونديال البرازيل 2027 (24 يونيو – 25 يوليو 2027) حصرياً عبر FIFA.com/tickets. تعرّف على مراحل البيع بعد انتهاء باقات 1–8 ديسمبر، ومرحلة البيع المسبق لحاملي Visa ثم البيع العام بعد قرعة 11 ديسمبر، إضافة إلى دليل عملة الريال البرازيلي (BRL) والسفر.",
  officialBannerLabel: "البوابة الرسمية للفيفا فقط",
  officialBannerText:
    "موقع WorldCupMatchDay دليل مستقل ولا يبيع التذاكر. أنشئ حساب FIFA ID مجاناً عبر FIFA.com/tickets قبل انطلاق بيع Visa المسبق.",
  officialPortalCta: "زيارة FIFA.com/tickets ↗",
  phasesHeading: "مراحل بيع تذاكر الفيفا الرسمية",
  phasesLead:
    "بعد اختتام باقات المباريات المتعددة (1–8 ديسمبر 2026)، تنطلق التذاكر الفردية عقب قرعة 11 ديسمبر ونشر جدول الـ64 مباراة.",
  phasesTableCaption: "مراحل بيع التذاكر الرسمية — كأس العالم للسيدات 2027",
  colPhase: "مرحلة البيع",
  colTiming: "الموعد / الفترة",
  colAccess: "الأهلية والآلية",
  colDetails: "ما تشمله المرحلة",
  statusCompleted: "مكتملة",
  statusNext: "القادمة",
  statusUpcoming: "قريباً",
  phases: [
    {
      id: "packages",
      phase: "المرحلة 1 — باقات المباريات المتعددة",
      timing: "1 – 8 ديسمبر 2026",
      access: "أسبقية الحجز عبر FIFA.com/tickets",
      details: "باقات Brazil Team Pass وArena Pass (حسب الملعب) وFlex Pass.",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "المرحلة 2 — البيع المسبق Visa (تذاكر فردية)",
      timing: "بعد قرعة 11 ديسمبر (تحدد الفيفا التواريخ الدقيقة)",
      access: "حاملو بطاقات Visa · أسبقية الحجز",
      details: "تذاكر المباريات الفردية فور تثبيت جدول الـ64 مباراة والملاعب.",
      status: "next",
    },
    {
      id: "general-public",
      phase: "المرحلة 3 — البيع العام (تذاكر فردية)",
      timing: "عقب البيع المسبق لـ Visa",
      access: "جميع وسائل الدفع المعتمدة على FIFA.com/tickets",
      details: "تذاكر مفتوحة للجمهور لمباريات المجموعات والأدوار الإقصائية.",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "المرحلة 4 — اللحظة الأخيرة وإعادة البيع الرسمية",
      timing: "قبيل 24 يونيو – 25 يوليو 2027",
      access: "FIFA.com/tickets ومنصة إعادة البيع الرسمية للفيفا",
      details: "المقاعد المتبقية وتبادل التذاكر الموثّق قبل انطلاق المباريات.",
      status: "upcoming",
    },
  ],
  pricingNote:
    "تُعلن الفيفا الأسعار الرسمية للتذاكر الفردية والمواعيد الدقيقة لبيع Visa عبر FIFA.com/tickets بعد قرعة 11 ديسمبر.",
  rulesHeading: "قواعد مهمة قبل شراء التذاكر",
  rules: [
    {
      title: "حساب FIFA ID مجاني إلزامي:",
      body: "أنشئ حساب FIFA ID مسبقاً عبر FIFA.com/tickets للدخول إلى قوائم الانتظار الرقمية فور فتح البيع.",
    },
    {
      title: "لا يوجد بيع تذاكر في شبابيك الملاعب:",
      body: "لا تُباع التذاكر عند بوابات الملاعب أثناء البطولة؛ الدخول رقمي بالكامل عبر منصة وتطبيق الفيفا.",
    },
    {
      title: "باقات الضيافة الرسمية (Hospitality):",
      body: "يتم التسجيل لباقات الضيافة مباشرة عبر القنوات الرسمية للفيفا.",
    },
    {
      title: "تجنّب الوسطاء غير المعتمدين:",
      body: "اشترِ فقط من FIFA.com/tickets أو منصة إعادة البيع الرسمية للفيفا لتفادي إلغاء التذاكر.",
    },
  ],
  travelHeading: "عملة البرازيل (BRL) وأساسيات السفر بين الملاعب الثمانية",
  travelLead:
    "معلومات عملية حول الريال البرازيلي (BRL)، وطقس الشتاء الجنوبي في يونيو ويوليو، والرحلات الداخلية بين المدن المستضيفة.",
  travelCards: [
    {
      id: "brl-currency",
      title: "العملة: الريال البرازيلي (BRL / R$)",
      badge: "المدفوعات والبطاقات",
      body: "العملة الرسمية هي الريال البرازيلي (BRL). بطاقات Visa وMastercard اللاتلامسية وApple/Google Pay مقبولة على نطاق واسع في المدن الثماني. اختر دائماً الدفع بعملة BRL على أجهزة الدفع لتجنب رسوم تحويل العملة.",
    },
    {
      id: "pix-note",
      title: "نظام Pix مقابل البطاقات الدولية",
      badge: "نصيحة محلية",
      body: "يُعد Pix نظام الدفع الفوري المحلي لكنه يتطلب حساباً بنكياً برازيلياً ورقم CPF. يعتمد الزوار الدوليون بسهولة على البطاقات الدولية والصرافات داخل المطارات والمراكز التجارية.",
    },
    {
      id: "winter-packing",
      title: "طقس يونيو–يوليو: شمال دافئ وجنوب بارد",
      badge: "شتاء النصف الجنوبي",
      body: "تتراوح الحرارة بين 26–28°م في فورتاليزا وريسيفي وسلفادور، و19–22°م في ريو وبرازيليا (ليالٍ باردة على ارتفاع 1,172 م)، و14–16°م في بورتو أليغري.",
    },
    {
      id: "flights-timezone",
      title: "توقيت موحّد (BRT) ومسافات قارية",
      badge: "التنقل",
      body: "تشترك المدن الثماني في توقيت برازيليا (UTC-3). وبسبب المسافة (~3,200 كم بين بورتو أليغري وفورتاليزا)، يُفضّل انتظار جدول 11 ديسمبر قبل حجز الرحلات الداخلية غير القابلة للاسترداد.",
    },
  ],
  ctaDraw: "قرعة 11 ديسمبر والجدول",
  ctaStadiums: "8 ملاعب ومصفوفة الطقس",
  ctaTeams: "المنتخبات المتأهلة (29/32)",
  faqHeading: "أسئلة شائعة حول التذاكر والسفر",
  faqs: [
    {
      q: "متى تُطرح التذاكر الفردية لكأس العالم للسيدات 2027؟",
      a: "اختتمت مرحلة الباقات في 1–8 ديسمبر 2026، وتنطلق التذاكر الفردية بعد قرعة 11 ديسمبر بدءاً بالبيع المسبق لـ Visa ثم البيع العام عبر FIFA.com/tickets.",
    },
    {
      q: "من أين أشتري التذاكر الرسمية وهل تُباع في الملاعب؟",
      a: "تُباع حصرياً عبر الإنترنت في FIFA.com/tickets باستخدام حساب FIFA ID مجاني، ولا تُباع في شبابيك الملاعب أثناء البطولة.",
    },
    {
      q: "ما هي العملة المستخدمة في البرازيل؟",
      a: "الريال البرازيلي (BRL / R$). بطاقات Visa وMastercard مقبولة على نطاق واسع؛ اختر دائماً الدفع بعملة BRL على جهاز الدفع.",
    },
    {
      q: "متى نعرف المدن التي سيلعب فيها كل منتخب؟",
      a: "تنشر الفيفا جدول الـ64 مباراة الكامل شاملاً الملاعب والمواعيد فور انتهاء قرعة 11 ديسمبر 2026 في ريو دي جانيرو.",
    },
  ],
};

const JA: WwcTicketsCopy = {
  eyebrow: "2027 FIFA女子ワールドカップ · 公式チケット＆旅行ガイド",
  h1: "2027女子W杯チケット購入方法・日程＆ブラジル旅行ガイド",
  lead:
    "ブラジル2027（2027年6月24日〜7月25日）の公式チケットはFIFA.com/ticketsでのみ販売されます。12月1〜8日に終了したパッケージ販売、12月11日抽選会後のVisa先行・一般単券販売の流れ、ブラジル通貨レアル（BRL）と現地移動のポイントをまとめました。",
  officialBannerLabel: "FIFA公式ポータル限定",
  officialBannerText:
    "WorldCupMatchDayは独立系ガイドでありチケット販売は行いません。Visa先行販売前にFIFA.com/ticketsで無料のFIFA IDを作成してください。",
  officialPortalCta: "FIFA.com/tickets を開く ↗",
  phasesHeading: "FIFA公式チケット販売フェーズ",
  phasesLead:
    "複数試合パッケージ（2026年12月1〜8日）終了後、12月11日の組み合わせ抽選会と全64試合の日程確定を受けて1試合単位のチケット販売が始まります。",
  phasesTableCaption: "2027 FIFA女子W杯 公式チケット販売スケジュール",
  colPhase: "販売フェーズ",
  colTiming: "時期・日程",
  colAccess: "対象・購入方法",
  colDetails: "内容",
  statusCompleted: "終了",
  statusNext: "次のフェーズ",
  statusUpcoming: "今後予定",
  phases: [
    {
      id: "packages",
      phase: "フェーズ1 — 複数試合パッケージ",
      timing: "2026年12月1日〜8日",
      access: "FIFA.com/tickets 先着順",
      details: "Brazil Team Pass、Arena Pass（会場別）、Flex Pass。",
      status: "completed",
    },
    {
      id: "visa-presale",
      phase: "フェーズ2 — Visa先行販売（単券）",
      timing: "12月11日抽選会後（正式日程はFIFA発表）",
      access: "Visaカード会員 · 先着順",
      details: "全64試合の日程・会場確定後の1試合単位チケット。",
      status: "next",
    },
    {
      id: "general-public",
      phase: "フェーズ3 — 一般販売（単券）",
      timing: "Visa先行販売後（日程はFIFA発表）",
      access: "FIFA.com/tickets 対応決済手段すべて",
      details: "グループステージおよび決勝トーナメントの一般単券。",
      status: "upcoming",
    },
    {
      id: "last-minute",
      phase: "フェーズ4 — 直前販売＆公式リセール",
      timing: "2027年6月24日〜7月25日直前",
      access: "FIFA.com/tickets・FIFA公式リセールプラットフォーム",
      details: "残席販売およびファン間の公式リセールチケット。",
      status: "upcoming",
    },
  ],
  pricingNote:
    "1試合券の公式定価およびVisa先行販売の正確な開始日時は、12月11日の抽選会後にFIFA.com/ticketsで発表されます。",
  rulesHeading: "購入前に知っておくべき基本ルール",
  rules: [
    {
      title: "無料FIFA IDの事前登録が必須:",
      body: "販売開始時の待機列に入るには、事前にFIFA.com/ticketsでFIFA IDを作成しておく必要があります。",
    },
    {
      title: "スタジアム窓口での当日販売なし:",
      body: "大会期間中の会場チケット窓口販売はありません。すべてFIFA公式のデジタルチケット運用となります。",
    },
    {
      title: "公式ホスピタリティ:",
      body: "ラウンジ付き観戦パッケージもFIFA公式ホスピタリティ窓口から申し込めます。",
    },
    {
      title: "非公式転売サイトに注意:",
      body: "無効・キャンセルのリスクを避けるため、必ずFIFA.com/ticketsまたはFIFA公式リセールを利用してください。",
    },
  ],
  travelHeading: "ブラジル通貨（BRL）＆8都市移動ガイド",
  travelLead:
    "6〜7月のブラジル現地観戦に向けた通貨レアル（BRL）、南半球の冬の寒暖差、国内線移動の基本情報です。",
  travelCards: [
    {
      id: "brl-currency",
      title: "通貨：ブラジル・レアル（BRL / R$）",
      badge: "決済・カード",
      body: "通貨はブラジル・レアル（BRL、R$）。8開催都市すべてでVisa・Mastercardのタッチ決済（Apple Pay/Google Pay含む）が広く使えます。端末では不利な換算手数料を避けるため必ず「BRL建て」を選択しましょう。",
    },
    {
      id: "pix-note",
      title: "現地決済Pixと国際クレジットカード",
      badge: "現地ヒント",
      body: "ブラジルでは即時送金Pixが普及していますが、現地銀行口座とCPF番号が必要です。海外からの旅行者は国際カードと空港・モール内ATMの利用が基本です。",
    },
    {
      id: "winter-packing",
      title: "6〜7月の気候：暑い北部と寒い南部",
      badge: "南半球の冬",
      body: "フォルタレザ・レシフェ・サルバドールは26〜28°Cの熱帯気候、リオとブラジリアは19〜22°C（標高1,172mのブラジリアは夜冷え込み）、ポルトアレグレは14〜16°Cと本格的に冷え込みます。",
    },
    {
      id: "flights-timezone",
      title: "統一タイムゾーン（BRT）と国内線距離",
      badge: "移動計画",
      body: "全8開催都市はブラジリア時間（UTC-3・日本時間−12時間）で統一されています。ポルトアレグレ〜フォルタレザ間は約3,200km（空路約4.5時間）あるため、国内線予約は12月11日の日程確定後が安全です。",
    },
  ],
  ctaDraw: "12/11 抽選会＆日程",
  ctaStadiums: "8スタジアム＆気候比較",
  ctaTeams: "出場決定国 (29/32)",
  faqHeading: "チケット・ブラジル旅行FAQ",
  faqs: [
    {
      q: "2027女子ワールドカップの1試合チケットはいつ発売されますか？",
      a: "パッケージ販売は2026年12月1〜8日に終了しました。1試合券は12月11日の組み合わせ抽選会後、まずVisa先行販売、続いて一般販売・直前販売の順でFIFA.com/ticketsにて発売されます。",
    },
    {
      q: "公式チケットはどこで買えますか？スタジアム窓口でも買えますか？",
      a: "FIFA.com/tickets（要・無料FIFA ID）でのオンライン販売限定です。大会期間中のスタジアム窓口販売はありません。",
    },
    {
      q: "ブラジル現地で使う通貨は何ですか？",
      a: "ブラジル・レアル（BRL / R$）です。8開催都市ではタッチ決済対応のVisa・Mastercardが広く使え、決済端末ではBRL建てを選ぶのがお得です。",
    },
    {
      q: "なでしこジャパンなど各代表の試合都市はいつ決まりますか？",
      a: "2026年12月11日のリオ組み合わせ抽選会直後に、FIFAから全64試合の会場・キックオフ時刻が公式発表されます。",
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

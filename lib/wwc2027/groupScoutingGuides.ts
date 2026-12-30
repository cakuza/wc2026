import type { SimGroupLetter } from "@/lib/wwc2027/drawSimulator";

export interface TeamScoutingDossier {
  slotCode: string;
  teamKey: string;
  displayName: string;
  flagCode: string | null;
  headCoach: string;
  tacticalShape: string;
  qualifyingPath: string;
  availabilityAndForm: string;
  tacticalProfile: string;
}

export interface PlayerWatchEntry {
  name: string;
  teamName: string;
  flagCode: string | null;
  roleAndClub: string;
  scoutingNote: string;
}

export interface WwcGroupScoutingGuide {
  slug: string;
  group: SimGroupLetter;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  dek: string;
  datePublished: string;
  dateModified: string;
  tacticalOverview: readonly string[];
  teamDossiers: readonly [
    TeamScoutingDossier,
    TeamScoutingDossier,
    TeamScoutingDossier,
    TeamScoutingDossier,
  ];
  playersToWatch: readonly PlayerWatchEntry[];
  marqueeMatchup: {
    matchNumber: number;
    title: string;
    venueAndDate: string;
    analysis: string;
  };
  advancementVerdict: {
    favoriteNote: string;
    runnerUpRace: string;
    darkHorseScenario: string;
    knockoutPathNote: string;
  };
  faqs: readonly { q: string; a: string }[];
}

export const GROUP_SLUG_TO_LETTER: Record<string, SimGroupLetter> = {
  "group-a": "A",
  "group-b": "B",
  "group-c": "C",
  "group-d": "D",
  "group-e": "E",
  "group-f": "F",
  "group-g": "G",
  "group-h": "H",
};

export const ALL_WWC_GROUP_SLUGS = [
  "group-a",
  "group-b",
  "group-c",
  "group-d",
  "group-e",
  "group-f",
  "group-g",
  "group-h",
] as const;

export const WWC2027_GROUP_SCOUTING_GUIDES: Record<SimGroupLetter, WwcGroupScoutingGuide> = {
  A: {
    slug: "group-a",
    group: "A",
    seoTitle: "WWC 2027 Group A Preview: Brazil, North Korea & New Zealand",
    seoDescription:
      "Tactical guide to 2027 Women's World Cup Group A: hosts Brazil under Arthur Elias, mystery threat North Korea, New Zealand, and Path 1 Austria/El Salvador.",
    eyebrow: "Brazil 2027 · Host Section Dossier",
    headline: "Group A Scouting Preview: Brazil's Home Stage Meets North Korea's Enigma",
    dek: "A Maracanã opener against New Zealand gives Arthur Elias a welcoming runway, yet North Korea's youth-forged senior return ensures the Seleção cannot cruise through Rio, São Paulo, and Brasília.",
    datePublished: "2026-12-30T00:00:00Z",
    dateModified: "2026-12-30T00:00:00Z",
    tacticalOverview: [
      "Hosting South America's first Women's World Cup hands Brazil both emotional jet fuel and unmistakable scrutiny. Placed automatically in A1, the Seleção escape European heavyweights in the opening pool and open against Oceania winners New Zealand at the Maracanã on June 24. That layout invites an aggressive opening tempo designed to put three points on the board before traveling to São Paulo for the section's sharpest tactical puzzle.",
      "What separates Group A from a straightforward procession is the presence of DPR Korea in Pot 2. Returning to a senior Women's World Cup for the first time since 2011, North Korea carry minimal senior tape against South American or European opponents yet bring the athleticism and synchronized habits forged across consecutive U-17 and U-20 World Cup titles. Preparing for a relentless, compact 4-4-2 with scarce scouting footage tests Brazil's coaching staff as much as any familiar top-ten rival.",
      "Geographic rhythm also shapes the pool. Brazil stay in the southern-to-central corridor of Rio de Janeiro, São Paulo, and Brasília's dry 1,120-meter altitude on Matchday 3, avoiding Northeast humidity during the group phase. Meanwhile New Zealand, North Korea, and the eventual Rabat Path 1 winner (Austria or El Salvador) criss-cross Salvador and Recife, meaning recovery management between humid coastal kicks and late evening whistles could quietly tilt the chase for second place.",
    ],
    teamDossiers: [
      {
        slotCode: "A1",
        teamKey: "brazil",
        displayName: "Brazil",
        flagCode: "br",
        headCoach: "Arthur Elias",
        tacticalShape: "3-4-3 / 4-3-3 high-pressing hybrid",
        qualifyingPath: "Automatic berth as 2027 host nation (A1).",
        availabilityAndForm:
          "Entering off 2024 Olympic silver and a Copa América Femenina crown, Brazil racked up 113 goals across Elias's first 50 matches and collected cycle wins over Spain, France, and the USA. Marta turns 41 in February 2027 after announcing international retirement post-Paris 2024, yet Elias has repeatedly kept a home-soil farewell option alive depending on her physical fitness.",
        tacticalProfile:
          "Elias abandoned cautious mid-blocks in favor of bold, front-foot pressing and positional daring. Wingbacks pin opposition fullbacks deep while aggressive forwards such as Gabi Portilho, Kerolin, and Priscila attack loose clearances and isolate center-backs in transition. The downside of that vertical audacity appears whenever opponents break the first pressing wave, turning matches into stretched, end-to-end exchanges. With massive home crowds urging every forward surge, channeling risk around the center circle will determine whether Brazil merely top Group A or march deep into July.",
      },
      {
        slotCode: "A2",
        teamKey: "new-zealand",
        displayName: "New Zealand",
        flagCode: "nz",
        headCoach: "Michael Mayne",
        tacticalShape: "4-4-2 / 3-5-2 wide rotation",
        qualifyingPath: "Direct OFC winners (5 wins, 25 goals for, 0 conceded).",
        availabilityAndForm:
          "After co-hosting 2023 without escaping their pool, the Football Ferns have exited at the group stage in all six prior World Cups. OFC qualifying offered smooth passage without exposing them to top-20 pressing speed, leaving finishing efficiency in tight fixtures as the primary question entering June.",
        tacticalProfile:
          "Mayne encourages cleaner progression than past Kiwi sides, initiating play through center-backs Kate Taylor and Claudia Bunge before funneling possession into wide corridors. Indiah-Paige Riley and Jacqui Hand rotate relentlessly with advancing fullbacks to manufacture one-versus-one crossing angles. Yet volume from the flanks has rarely converted into clinical central finishing because New Zealand still lack a consistent penalty-box No. 9. Against Brazil and North Korea, surviving early surges and capitalizing on scarce set-piece rebounds represents their clearest route toward an elusive knockout breakthrough.",
      },
      {
        slotCode: "A3",
        teamKey: "north-korea",
        displayName: "North Korea (DPR Korea)",
        flagCode: "kp",
        headCoach: "Pak Song-jin",
        tacticalShape: "4-4-2 / 4-2-3-1 compact pressing",
        qualifyingPath: "Defeated Chinese Taipei 4–0 in the 2026 Asian Cup play-in after a 2–1 quarter-final loss to Australia.",
        availabilityAndForm:
          "Absent from 2019 qualification, banned in 2015, and opting out of the 2023 cycle, North Korea have barely faced non-Asian senior teams in over five years. Their Asian Games core leaned heavily on early-20s graduates from back-to-back U-17 and U-20 world championships, with the oldest squad member just 27.",
        tacticalProfile:
          "Few teams at Brazil 2027 train together as frequently year-round as DPR Korea, and that cohesion shows in razor-sharp pressing triggers and tireless second-half running. Rather than lingering over intricate midfield builds, Pak Song-jin drills a tight two-line 4-4-2 that squeezes space, forces hurried passes, and erupts vertically through wide half-spaces immediately after turnovers. Their youthful exuberance creates unpredictability in both directions: they can rattle complacent Pot 1 favorites, yet unproven exposure to senior South American and European physicality could punish lapses in major-tournament composure.",
      },
      {
        slotCode: "A4",
        teamKey: "po-path-1",
        displayName: "Play-Off Winner 1 (Austria or El Salvador)",
        flagCode: null,
        headCoach: "Lars Søndergaard (AUT) / Eric Acuña (SLV)",
        tacticalShape: "UEFA structured press (AUT) vs resilient block (SLV)",
        qualifyingPath: "Single-leg Rabat Play-Off final on Feb 26, 2027 (16:30 UTC).",
        availabilityAndForm:
          "Austria (FIFA #23) dispatched Kosovo 6–1 on aggregate and edged Switzerland 2–1 via Eileen Campbell's late Vienna equalizer; El Salvador (FIFA #77) upset Costa Rica on penalties after two shootout saves by goalkeeper Riley Melendez. Both nations seek a first-ever senior Women's World Cup berth.",
        tacticalProfile:
          "Whichever team claims Path 1 inherits the toughest preparation window in Group A, with just four months between February's Rabat decider and June's opener against North Korea in Salvador. Austria bring clear ranking pedigree and Bundesliga-hardened tactical discipline behind Campbell, making them formidable spoilers for second place if they qualify. El Salvador would enter as steep underdogs relying on emotional unity, defensive grit, and Melendez's shot-stopping heroics while attempting to absorb relentless territory from Pot 1 and Pot 2 opposition.",
      },
    ],
    playersToWatch: [
      {
        name: "Marta",
        teamName: "Brazil",
        flagCode: "br",
        roleAndClub: "Forward / Attacking Midfielder · All-time WWC scorer (17)",
        scoutingNote:
          "Whether Marta earns a seventh World Cup call-up at 41 depends strictly on spring fitness, yet her creative vision and gravitational pull remain unmatched if Elias invokes her for closing-stage impact at home.",
      },
      {
        name: "Kerolin",
        teamName: "Brazil",
        flagCode: "br",
        roleAndClub: "Wide Forward / Attacker · Brazil",
        scoutingNote:
          "An explosive ball-carrier who thrives inside Elias's chaotic transitions, Kerolin stretches compact defenses diagonally and draws defenders out of zone to unlock late runners across the back post.",
      },
      {
        name: "Gabi Portilho",
        teamName: "Brazil",
        flagCode: "br",
        roleAndClub: "Winger · Brazil",
        scoutingNote:
          "Relentless off-the-ball presser and clutch big-game finisher whose tireless tracking bridges Brazil's adventurous wingbacks with the front three during high-tempo knockout contests.",
      },
      {
        name: "Indiah-Paige Riley",
        teamName: "New Zealand",
        flagCode: "nz",
        roleAndClub: "Wide Attacker · New Zealand",
        scoutingNote:
          "New Zealand's premier ball-progressor out wide, tasked with beating fullbacks one-on-one and manufacturing cut-backs when the Football Ferns spend long spells defending deeper territory.",
      },
      {
        name: "Eileen Campbell",
        teamName: "Austria (Path 1 contender)",
        flagCode: "at",
        roleAndClub: "Forward · Austria",
        scoutingNote:
          "If Austria defeat El Salvador in Rabat, Campbell brings lethal playoff composure after netting twice in the UEFA play-offs, including the decisive equalizer against Switzerland.",
      },
    ],
    marqueeMatchup: {
      matchNumber: 18,
      title: "Brazil vs. North Korea",
      venueAndDate: "Matchday 2 · Jun 29, 2027 · 20:00 BRT · Arena Itaquera, São Paulo",
      analysis:
        "Match #18 pits football's most recognizable home-soil entertainer against its most secretive qualifier. With Arena Itaquera's tight touchlines amplifying every duel and roar, Brazil's aggressive front press collides head-on with a young North Korean cohort drilled to punish over-commitment on the break. A host win locks down early qualification and relieves pressure before Brasília's altitude test; dropped points blow the group's seeding wide open.",
    },
    advancementVerdict: {
      favoriteNote:
        "Brazil hold every structural edge — host familiarity, superior attacking firepower, and a friendly opener against New Zealand — making the Seleção strong favorites to finish first in A1.",
      runnerUpRace:
        "North Korea look positioned as second-place frontrunners on athleticism and pressing discipline, though an Austria victory in Rabat would immediately turn Group A into a tense three-way scramble.",
      darkHorseScenario:
        "If North Korea's unfamiliar rhythm disrupts Brazil in São Paulo and New Zealand pinch points on set pieces, goal difference could dictate seeding between Group A's top two ahead of tricky Round of 16 crossovers.",
      knockoutPathNote:
        "Winning Group A sends the victor to Match #49 in Fortaleza against Group B's runner-up (likely Denmark or Colombia). Finishing second forces an immediate showdown in Belo Horizonte against Group B's winner — projected to be England.",
    },
    faqs: [
      {
        q: "When and where does Brazil open the 2027 Women's World Cup?",
        a: "Brazil open Group A against New Zealand on Thursday, June 24, 2027 at 16:00 BRT (19:00 UTC) in Match #1 at Estádio do Maracanã in Rio de Janeiro.",
      },
      {
        q: "How is the fourth team in Group A decided?",
        a: "Austria and El Salvador meet in a single-leg Play-Off Path 1 final on Friday, February 26, 2027 at 16:30 UTC in Rabat, Morocco. The winner takes slot A4 and makes its Women's World Cup debut.",
      },
      {
        q: "Could Marta play for Brazil in Group A?",
        a: "Although Marta stepped away from international football after the 2024 Olympics, head coach Arthur Elias has publicly left the door open for a seventh World Cup appearance in 2027 provided she is fully fit.",
      },
    ],
  },

  B: {
    slug: "group-b",
    group: "B",
    seoTitle: "WWC 2027 Group B Preview: England, Denmark, Colombia & Morocco",
    seoDescription:
      "Inside 2027 Women's World Cup Group B: Euro champions England face unbeaten-run Denmark, Linda Caicedo's Colombia, and semi-finalists Morocco.",
    eyebrow: "Brazil 2027 · Contender Gauntlet",
    headline: "Group B Scouting Preview: Rematches Everywhere for England's Title Bid",
    dek: "No Pot 1 seed faces steeper variety than Sarina Wiegman's Lionesses, paired with resurgent Denmark, South American-backed Colombia, and a Morocco squad that toppled Germany's group in 2023.",
    datePublished: "2026-12-30T00:00:00Z",
    dateModified: "2026-12-30T00:00:00Z",
    tacticalOverview: [
      "Group B radiates tournament history and tactical contrast. England defeated Denmark 1–0 in the 2023 group phase and clawed back to beat Colombia 2–1 in the Sydney quarter-final, while Morocco famously edged Colombia 1–0 in Perth to reach the 2023 knockouts alongside them. Every fixture carries unfinished business rather than novelty.",
      "Travel conditions amplify the test. England begin at São Paulo's crisp evening air against Morocco, climb into Belo Horizonte to confront a roaring Colombian crowd, and finish under the Maracanã lights versus Denmark. Those three Southeast venues favor quick ball circulation and physical tempo, making squad rotation crucial for a Lionesses group carrying thin proven backup at goalkeeper and center-forward.",
      "Meanwhile Denmark arrive from Pot 2 riding arguably Europe's hottest turnaround of 2026, Colombia bring dynamic solo dribbling plus continental traveling support, and Morocco enter under a new French coach tasked with sharpening transitions without losing defensive compactness. On pure competitive density across all four seeds, Group B rivals any pool in Brazil 2027 for upset volatility.",
    ],
    teamDossiers: [
      {
        slotCode: "B1",
        teamKey: "england",
        displayName: "England",
        flagCode: "gb-eng",
        headCoach: "Sarina Wiegman",
        tacticalShape: "3-4-3 dual-10s (shifted from 4-2-3-1)",
        qualifyingPath: "UEFA Play-Off winners (7–0 aggregate vs Ukraine in December 2026).",
        availabilityAndForm:
          "Back-to-back European champions after beating Spain on penalties at Euro 2025, England pivoted sharply after a 4–0 defeat to Spain in June 2026. Key watchpoints include limited experienced cover behind goalkeeper Hannah Hampton, Michelle Agyemang's recovery from an October 2025 ACL injury, and inconsistent striker depth behind Alessia Russo.",
        tacticalProfile:
          "Wiegman's refreshed 3-4-3 places two roving No. 10s beneath Russo while wingbacks stretch the pitch wide. That structure carves central pockets for Lauren James to receive on the half-turn and unleashes Georgia Stanway's aggressive late arrivals into the penalty area. Behind them, Keira Walsh dictates tempo alongside emerging midfielders Laura Blindkilde Brown and Lexi Potter, while veteran Lucy Bronze has been trialed inside the back three. England's tournament pedigree remains unmatched — they escaped multiple scares at Euro 2025 — yet thin specialist depth leaves little margin if injuries bite.",
      },
      {
        slotCode: "B2",
        teamKey: "morocco",
        displayName: "Morocco",
        flagCode: "ma",
        headCoach: "Éric Blahic",
        tacticalShape: "4-4-2 compact mid-block",
        qualifyingPath: "2026 WAFCON semi-finalists (defeated South Africa en route).",
        availabilityAndForm:
          "First Arab nation to qualify for consecutive Women's World Cups, Morocco lost only once in normal time across all of 2026. The federation parted ways with Jorge Vilda in October 2026 and installed Blahic — a former France assistant during the 2023 World Cup — to refresh offensive balance.",
        tacticalProfile:
          "Morocco refuse to surrender central lanes cheaply. Their disciplined 4-4-2 steers opponents toward touchlines, springs coordinated numerical traps, and releases vertical passes immediately once possession flips. Experience flows through 36-year-old captain Ghizlane Chebbak and lively attacker Sakina Ouzraoui, while emerging Barcelona youth prospects Mayssa Baha and Kautar Azraf inject bold one-on-one energy. Breaking down Morocco's stubborn block will demand patience in Match #4, and overlooking them could repeat Germany's painful 2023 mistake.",
      },
      {
        slotCode: "B3",
        teamKey: "colombia",
        displayName: "Colombia",
        flagCode: "co",
        headCoach: "Ángelo Marsiglia",
        tacticalShape: "4-4-2 / 4-3-3 physical transition",
        qualifyingPath: "Unbeaten winners of the inaugural CONMEBOL Women's Nations League.",
        availabilityAndForm:
          "Fresh off an unbeaten South American title run and arriving with shorter travel than any non-Brazilian contender, Colombia expect fervent traveling support across Brasília, Belo Horizonte, and Recife. Their lone caution flags are occasional over-reliance on individual inspiration against elite backlines.",
        tacticalProfile:
          "Marsiglia builds from an assertive midfield engine designed to turn crowded central zones into duel-heavy battlegrounds before feeding fast wide outlets. Almost every decisive sequence funnels toward Real Madrid phenom Linda Caicedo, whose free attacking role lets her drift between flanks, beat markers effortlessly, and thread unexpected through balls. Against England in 2023, Colombia struck first and traded punches deep into the second half; repeating that ferocity in Belo Horizonte gives them a credible swing at top two — or even first place.",
      },
      {
        slotCode: "B4",
        teamKey: "denmark",
        displayName: "Denmark",
        flagCode: "dk",
        headCoach: "Jakob Michelsen",
        tacticalShape: "3-4-3 / 3-5-2 vertical counter",
        qualifyingPath: "UEFA League A Group A1 winners (unbeaten ahead of Sweden and Italy).",
        availabilityAndForm:
          "After exiting Euro 2025 without a single point, Denmark roared back with an 11-match unbeaten surge across 2026, highlighted by a ruthless 4–3 victory away in Canada (with only 38% possession) and a 9–0 rout of Zambia.",
        tacticalProfile:
          "Michelsen stripped away wasted possession and engineered a sleek back-three counter-attacking machine. Wingbacks hold maximal width while Denmark calmly concede sterile territory, waiting for the split second to launch vertical passes into Pernille Harder and striker Amalie Vangsgaard. Short out-to-in triangles and tight ball-side support accelerate their breaks before opponents reorganize. Backed by Tottenham midfielder Olivia Holdt and Harder's clinical Bayern Munich scoring touch, Denmark look built to punish high defensive lines in Brazil.",
      },
    ],
    playersToWatch: [
      {
        name: "Lauren James",
        teamName: "England",
        flagCode: "gb-eng",
        roleAndClub: "Attacking Midfielder / Dual-10 · England",
        scoutingNote:
          "Wiegman's 3-4-3 pivot was practically custom-built to park James inside central half-spaces, turning her physical ball-shielding and whipped finishes into England's prime lock-picker against low blocks.",
      },
      {
        name: "Pernille Harder",
        teamName: "Denmark",
        flagCode: "dk",
        roleAndClub: "Captain / Forward · Bayern Munich",
        scoutingNote:
          "Fresh off finishing second in Bundesliga scoring last season, Harder orchestrates Denmark's vertical counters with ruthless penalty-box movement and surgical decision-making under pressure.",
      },
      {
        name: "Linda Caicedo",
        teamName: "Colombia",
        flagCode: "co",
        roleAndClub: "Forward · Real Madrid",
        scoutingNote:
          "Still just 21 with major-tournament goals already on her resume, Caicedo carries Colombia's creative license and can flip any tight tactical stalemate in one accelerating dribble.",
      },
      {
        name: "Hannah Hampton",
        teamName: "England",
        flagCode: "gb-eng",
        roleAndClub: "Goalkeeper · England",
        scoutingNote:
          "Ranked among the world's top three shot-stoppers, Hampton anchors England's build-up and penalty poise — making her health arguably the Lionesses' single highest-leverage availability variable.",
      },
      {
        name: "Ghizlane Chebbak",
        teamName: "Morocco",
        flagCode: "ma",
        roleAndClub: "Captain / Midfielder · Morocco",
        scoutingNote:
          "At 36, Chebbak remains the tactical compass behind Morocco's vertical releases and dead-ball quality, mentoring teenagers Mayssa Baha and Kautar Azraf on football's grandest stage.",
      },
    ],
    marqueeMatchup: {
      matchNumber: 36,
      title: "Denmark vs. England",
      venueAndDate: "Matchday 3 · Jul 5, 2027 · 16:00 BRT · Estádio do Maracanã, Rio de Janeiro",
      analysis:
        "Even though England have won all four meetings with Denmark since 2009, Jakob Michelsen's unbeaten-run counter-attackers pose an utterly different threat than the side edged 1–0 in 2023. Staged under the Maracanã glare on Matchday 3, this clash will almost certainly decide first place — and with it, whether a team avoids Brazil in Fortaleza during the Round of 16.",
    },
    advancementVerdict: {
      favoriteNote:
        "England enter with unmatched major-tournament composure and a tactical refresh that maximizes Lauren James and Alessia Russo, positioning them narrowly ahead to win Group B.",
      runnerUpRace:
        "Match #3 (Colombia vs. Denmark in Brasília on June 25) could quietly swing the entire pool. Denmark bring sharper tactical efficiency right now; Colombia counter with Linda Caicedo and near-home crowd energy.",
      darkHorseScenario:
        "If Colombia overwhelm Denmark in Brasília or Morocco hold England to a frustrating opener in São Paulo, Group B turns into a razor-thin three-team points logjam entering the final afternoon.",
      knockoutPathNote:
        "First place remains in Belo Horizonte for Match #51 against Group A's runner-up (likely North Korea). Finishing second means traveling north to Fortaleza for Match #49 — a blockbuster collision with hosts Brazil.",
    },
    faqs: [
      {
        q: "Have England played Denmark and Colombia at a recent World Cup?",
        a: "Yes. At the 2023 Women's World Cup, England beat Denmark 1–0 in the group stage and overcame Colombia 2–1 in the quarter-finals after falling behind.",
      },
      {
        q: "Who manages Morocco heading into Brazil 2027?",
        a: "Morocco appointed Éric Blahic in October 2026 after parting ways with Jorge Vilda. Blahic previously served as an assistant coach on France's 2023 Women's World Cup staff.",
      },
      {
        q: "Why is avoiding second place in Group B so important?",
        a: "The runner-up in Group B faces the winner of Group A — widely projected to be host nation Brazil — in Match #49 on July 10 in Fortaleza.",
      },
    ],
  },

  C: {
    slug: "group-c",
    group: "C",
    seoTitle: "WWC 2027 Group C Preview: Spain, Australia, Argentina & Malawi",
    seoDescription:
      "Detailed 2027 Women's World Cup Group C preview: reigning champions Spain, Sam Kerr's Australia, rising Argentina, and Malawi's Chawinga sisters.",
    eyebrow: "Brazil 2027 · Champions' Defence",
    headline: "Group C Scouting Preview: Spain's Title Defence Meets Chawinga Chaos",
    dek: "Reigning champions Spain kick off their crown defence with a first-ever World Cup clash against Australia, while unbeaten Nations League runners-up Argentina and Malawi's superstar sisters aim to spoil the script.",
    datePublished: "2026-12-30T00:00:00Z",
    dateModified: "2026-12-30T00:00:00Z",
    tacticalOverview: [
      "Group C pairs the world's benchmark possession powerhouse with three wildly contrasting challengers. Spain open their defence against 2023 semi-finalists Australia in Belo Horizonte — remarkably the first senior Women's World Cup meeting ever between the pair — before confronting Malawi's explosive direct counters and a resilient, neighbor-supported Argentina side.",
      "Availability storylines sit squarely atop the section. Aitana Bonmatí is working her way back toward full sharpness from a broken leg, while Alexia Putellas enters at 32 adapting to new club life in London. Simultaneously, Australia must balance a seasoned core of veterans over 30 against Joe Montemurro's desire for calmer possession football rather than breathless vertical racing.",
      "Do not dismiss the bottom half of the seeding grid. Argentina beat Germany and held Brazil in late 2026 while chasing a long-awaited maiden World Cup victory, and debutants Malawi possess arguably the most lethal sibling strike force on Earth in Temwa and Tabitha Chawinga. Every defense in Group C will be tested by speed in open space.",
    ],
    teamDossiers: [
      {
        slotCode: "C1",
        teamKey: "spain",
        displayName: "Spain",
        flagCode: "es",
        headCoach: "Sonia Bermúdez",
        tacticalShape: "4-3-3 positional overload & counter-press",
        qualifyingPath: "UEFA League A group winners (defending champions).",
        availabilityAndForm:
          "World No. 1 Spain lost only once across all of 2026 after narrowly falling on penalties to England in the Euro 2025 final. Three-time Ballon d'Or winner Aitana Bonmatí is progressing back from a broken leg, while fellow triple winner Alexia Putellas (32) has been settling into club football in London.",
        tacticalProfile:
          "Under Bermúdez, La Roja have grown even sharper inside the final third without sacrificing their signature ball retention. Wingers and interior midfielders rotate to trap opponents inside their own box while additional runners crash the penalty spot, backed by aggressive immediate counter-pressing. Their sole recurring vulnerability occurs when pushed-up fullbacks leave vacant channels behind them — an opening Australia's wingers and Malawi's Chawinga sisters will relentlessly target on quick outlet balls.",
      },
      {
        slotCode: "C2",
        teamKey: "australia",
        displayName: "Australia",
        flagCode: "au",
        headCoach: "Joe Montemurro",
        tacticalShape: "4-2-3-1 / back-three buildup",
        qualifyingPath: "AFC qualifiers · 2026 Women's Asian Cup runners-up.",
        availabilityAndForm:
          "2026 brought growing pains: a March Asian Cup Final loss to Japan in Sydney and a 4–2 defeat against Germany in October. Veterans Sam Kerr, Caitlin Foord, Steph Catley, Hayley Raso, and Alanna Kennedy are now all over 30, though goalkeeper Teagan Micah's return offers timely stability.",
        tacticalProfile:
          "Appointed in June 2025, Montemurro shifted the Matildas away from pure transition football toward short, patient passing built through a back three. Kyra Cooney-Cross and Mary Fowler form the technical connective tissue, supported by Ellie Carpenter's overlapping energy. Still, inconsistent movement between midfield lines occasionally pins Australia along the touchline, and declining recovery pace invites trouble when possession breaks down. Solving that structural tension before facing Spain on Matchday 1 is Montemurro's defining challenge.",
      },
      {
        slotCode: "C3",
        teamKey: "malawi",
        displayName: "Malawi",
        flagCode: "mw",
        headCoach: "Randy Waldrum",
        tacticalShape: "4-2-3-1 / 4-3-3 ultra-direct",
        qualifyingPath: "2026 WAFCON runners-up (qualified while ranked #153 worldwide).",
        availabilityAndForm:
          "The Scorchers made global football history as the lowest-ranked team ever to qualify for a senior men's or women's World Cup before climbing to #99 ahead of the draw. Former Nigeria coach Randy Waldrum took charge with one urgent priority: fortifying defensive resilience behind their superstar attack.",
        tacticalProfile:
          "Malawi make zero apologies for playing direct. Every recovery aims immediately toward space for sisters Temwa Chawinga (Kansas City Current; 2026 WAFCON Golden Boot with 5 goals and 2 assists) and Tabitha Chawinga (OL Lyonnes; 4 WAFCON goals), who combined for nine goals during Africa's championship run. Even elite European center-backs rarely cope gracefully with dual world-class sprinters attacking in unison. Whether Malawi can restrict shots inside their own box well enough to turn shootouts into points defines their debut.",
      },
      {
        slotCode: "C4",
        teamKey: "argentina",
        displayName: "Argentina",
        flagCode: "ar",
        headCoach: "Germán Portanova",
        tacticalShape: "4-4-2 narrow mid-block",
        qualifyingPath: "Unbeaten runners-up in the CONMEBOL Women's Nations League.",
        availabilityAndForm:
          "Competing in their fifth Women's World Cup, La Albiceleste are still hunting an elusive first-ever tournament victory after four group exits (2003, 2007, 2019, 2023). Late-2026 confidence surged thanks to an upset win over Germany and a draw against Brazil.",
        tacticalProfile:
          "Portanova organizes a disciplined, narrow 4-4-2 designed to suffocate central passing lanes and divert attacks outward. Going forward, wide players drift inside to form triangles around the center-backs and holding midfielder, clearing wide lanes for advancing fullbacks. Captain Aldana Cometti (Bay FC) leads an increasingly abroad-seasoned core across Spain and the United States. Argentina's lingering flaw is turning methodical buildup into clear shots — and exposing flank space behind fullbacks if possession turns over abruptly.",
      },
    ],
    playersToWatch: [
      {
        name: "Aitana Bonmatí",
        teamName: "Spain",
        flagCode: "es",
        roleAndClub: "Midfielder · 3× Ballon d'Or Winner",
        scoutingNote:
          "Returning from a broken leg, Bonmatí's rhythm and durability will be tracked closely every week before June; even at ninety percent sharpness, her tempo control tilts Spain's midfield dominance.",
      },
      {
        name: "Temwa & Tabitha Chawinga",
        teamName: "Malawi",
        flagCode: "mw",
        roleAndClub: "Forwards · Kansas City Current & OL Lyonnes",
        scoutingNote:
          "Potentially the deadliest sister partnership ever assembled at a World Cup. Their blistering transition speed threatens Spain's high fullbacks and Australia's older center-backs alike.",
      },
      {
        name: "Clàudia Pina & Vicky López",
        teamName: "Spain",
        flagCode: "es",
        roleAndClub: "Next-gen Attackers · Spain",
        scoutingNote:
          "Alongside Salma Paralluelo, Spain's emerging wave gives Bermúdez luxury rotation options while easing the minute burden on 32-year-old Putellas and recovering Bonmatí.",
      },
      {
        name: "Mary Fowler",
        teamName: "Australia",
        flagCode: "au",
        roleAndClub: "Forward / Playmaker · Manchester City",
        scoutingNote:
          "With Sam Kerr and Caitlin Foord into their thirties, Fowler's composure between the lines is vital to unlocking Montemurro's possession blueprint against aggressive presses.",
      },
    ],
    marqueeMatchup: {
      matchNumber: 5,
      title: "Spain vs. Australia",
      venueAndDate: "Matchday 1 · Jun 26, 2027 · 15:00 BRT · Estádio Mineirão, Belo Horizonte",
      analysis:
        "It seems almost impossible that the 2023 world champions and 2023 semi-finalist co-hosts have never met on the Women's World Cup stage — yet Match #5 delivers that maiden collision immediately on Day 3. Spain's methodical box overloads face Australia's evolving back-three build-up under warm afternoon Belo Horizonte skies, with the victor instantly seizing control of first place.",
    },
    advancementVerdict: {
      favoriteNote:
        "Depth sets Spain miles apart. Even if Bonmatí eases back carefully, combining Putellas and Irene Paredes with Paralluelo, Pina, and Vicky López gives Bermúdez clear favorite status for C1.",
      runnerUpRace:
        "Australia retain the tournament pedigree to edge second, yet Argentina's late-2026 surge (beating Germany and drawing Brazil) makes Match #21 at the Maracanã on June 30 a genuine elimination-level clash.",
      darkHorseScenario:
        "Malawi are the tournament's ultimate wildcard: conceding freely could sink them on goal difference, but one electric counter-attacking afternoon from Temwa and Tabitha Chawinga could wreck either Australia's or Argentina's plans.",
      knockoutPathNote:
        "Topping Group C sends Spain or Australia to Recife's Match #50 against Group D's runner-up. Finishing second triggers a steep Round of 16 date in São Paulo (Match #52) against Group D's winner (Canada or Italy).",
    },
    faqs: [
      {
        q: "Have Spain and Australia ever played at a Women's World Cup before?",
        a: "No. Match #5 in Belo Horizonte on June 26, 2027 will be the very first FIFA Women's World Cup meeting between Spain and Australia.",
      },
      {
        q: "Why is Malawi considered the biggest debut story of Group C?",
        a: "Malawi qualified as 2026 WAFCON runners-up while ranked 153rd worldwide — the lowest-ranked nation ever to reach a senior World Cup — led by sisters Temwa and Tabitha Chawinga.",
      },
      {
        q: "Has Argentina ever won a Women's World Cup match?",
        a: "Not yet. Across four previous appearances (2003, 2007, 2019, and 2023), Argentina exited at the group stage without a victory, making Brazil 2027 a prime chance for a breakthrough.",
      },
    ],
  },

  D: {
    slug: "group-d",
    group: "D",
    seoTitle: "WWC 2027 Group D Preview: Canada, Italy, China & Play-Off 2",
    seoDescription:
      "2027 Women's World Cup Group D scouting preview: CONCACAF champions Canada, Euro semi-finalists Italy, rejuvenated China PR, and Venezuela/South Africa.",
    eyebrow: "Brazil 2027 · Tactical Chess Match",
    headline: "Group D Scouting Preview: Canada and Italy Race to Dodge Spain's Bracket",
    dek: "Both Canada and Italy enter on soaring momentum beneath new coaches, turning their São Paulo clash into a potential lifeline away from defending champions Spain in the Round of 16.",
    datePublished: "2026-12-30T00:00:00Z",
    dateModified: "2026-12-30T00:00:00Z",
    tacticalOverview: [
      "While bigger headlines surround Brazil, England, Spain, and USA vs. Sweden, Group D shapes up as a gripping coaching duel with massive bracket implications. Winning the section keeps a team on the favorable side against Group C's runner-up in São Paulo; slipping to second likely books a punishing Round of 16 trip to Recife against world champions Spain.",
      "Canada grabbed Pot 1 status by edging ahead of the Netherlands and Sweden in the December 7 rankings, freshly crowned CONCACAF W champions under Casey Stoney. Yet Italy emerge from Pot 2 riding arguably their finest generation in decades after taking England to extra time in the Euro 2025 semi-finals and marching cleanly through tough European qualifying.",
      "Behind the top two, China PR reset under newly installed head coach Chang Weiwei alongside enduring creative icon Wang Shuang, while February's Rabat curtain-raiser pits debut-hungry Venezuela against 2023 Round of 16 survivors South Africa. Expect low-margin, disciplined football where set-piece marking and defensive transitions decide razor-thin tables.",
    ],
    teamDossiers: [
      {
        slotCode: "D1",
        teamKey: "canada",
        displayName: "Canada",
        flagCode: "ca",
        headCoach: "Casey Stoney",
        tacticalShape: "4-2-3-1 selective press & vertical attack",
        qualifyingPath: "2026 CONCACAF W Championship winners (beat Jamaica 3–1 on Dec 5).",
        availabilityAndForm:
          "Capturing Canada's first CONCACAF W title in 16 years boosted morale dramatically after earlier 2026 defeats to Brazil and Denmark highlighted lingering growing pains. Stoney broadened her selection pool beyond Europe by promoting domestic Northern Super League risers.",
        tacticalProfile:
          "Stoney favors defensive organization and rapid vertical breaks once possession turns over. Arsenal winger Olivia Smith provides electrifying wide threat, complemented by direct young forwards Annabelle Chukwu and Kaylee Hunter alongside Evelyne Viens, while tournament MVP Simi Awujo stitches midfield transitions together. Compared to their blunt 2023 side, Canada look far sharper in front of goal. The tactical caveat hides in their 4-1-4-1 defensive block, where occasional vertical gaps between midfield and backline invite smart line-breaking passers like Italy's Manuela Giugliano.",
      },
      {
        slotCode: "D2",
        teamKey: "china",
        displayName: "China PR",
        flagCode: "cn",
        headCoach: "Chang Weiwei",
        tacticalShape: "4-4-2 wide traps & back-three buildup",
        qualifyingPath: "AFC qualifiers (9th Women's World Cup appearance).",
        availabilityAndForm:
          "Having failed to reach the knockouts since 2015 and absorbing a 5–1 loss to England in 2023, China turned to Chang Weiwei in November 2026 to replace Ante Milicic, blending former U-20 graduates with battle-tested veterans.",
        tacticalProfile:
          "Alongside former U-20 coach Wang Jun, Chang is building a sharper, quicker collective. Out of possession, China's 4-4-2 funnels rivals toward touchlines to spring wide pressing traps; with the ball, a back-three base feeds central overloads designed for brisk up-back-through combinations. Former PSG forward Wang Shuang (now back at Wuhan Jiangda) remains the team's premier creator and dead-ball weapon, while 20-year-old center-back Jiaxin Huang directly addresses China's recurring weakness defending aerial set pieces inside their own box.",
      },
      {
        slotCode: "D3",
        teamKey: "italy",
        displayName: "Italy",
        flagCode: "it",
        headCoach: "Andrea Soncin",
        tacticalShape: "3-5-2 / 4-3-3 shapeshifters (5-3-2 block)",
        qualifyingPath: "UEFA Play-Off winners (3–0 aggregate shutout vs Finland).",
        availabilityAndForm:
          "While Italy's men have missed recent World Cups, Le Azzurre arrive riding genuine momentum: pushing England to extra time in the Euro 2025 semi-final, conceding just four goals in six World Cup group qualifiers, and blanking Finland across both playoff legs.",
        tacticalProfile:
          "Soncin's tactical agility makes Italy miserable to scout. Depending on the opponent, they toggle smoothly between a wingback-powered 3-5-2 and an assertive 4-3-3, settling defensively into a watertight 5-3-2 bank that denies central entry and welcomes contested long balls. In attack, their central striker holds territory with back-to-goal play so Roma captain Manuela Giugliano can unleash line-breaking forward passes. Having survived far more grueling qualification than Canada, Italy bring battle-hardened tournament resilience to São Paulo.",
      },
      {
        slotCode: "D4",
        teamKey: "po-path-2",
        displayName: "Play-Off Winner 2 (Venezuela or South Africa)",
        flagCode: null,
        headCoach: "Ricardo Belli (VEN) / Desiree Ellis (RSA)",
        tacticalShape: "Physical press (VEN) vs seasoned block (RSA)",
        qualifyingPath: "Single-leg Rabat Play-Off final on Feb 26, 2027 (13:00 UTC).",
        availabilityAndForm:
          "Venezuela (FIFA #42) lost just twice in eight CONMEBOL Nations League matches (both 2–1 to Colombia and Argentina) behind three goals each from Deyna Castellanos and Gabriela García. South Africa (FIFA #49) beat Nigeria in CAF play-in action and won all three Rabat preliminary fixtures without conceding.",
        tacticalProfile:
          "February's opening Rabat tie pits continental hunger against knockout poise. Seeking their maiden Women's World Cup, Venezuela bring combative energy and established Spanish/global-league quality through Castellanos and García — plus short South American acclimation if they advance. South Africa counter with World Cup memory: Banyana Banyana reached the 2023 Round of 16 and defended the exact same Rabat academy pitches across December's preliminary sweep, turning D4 into a credible headache for China PR and even Group D's seeded duo.",
      },
    ],
    playersToWatch: [
      {
        name: "Olivia Smith",
        teamName: "Canada",
        flagCode: "ca",
        roleAndClub: "Winger · Arsenal",
        scoutingNote:
          "Canada's brightest wide spark thrives running directly at back threes and isolated fullbacks, giving Stoney an unpredictable match-winner in tight knockout margins.",
      },
      {
        name: "Simi Awujo",
        teamName: "Canada",
        flagCode: "ca",
        roleAndClub: "Midfielder · 2026 CONCACAF W MVP",
        scoutingNote:
          "The engine inside Canada's title run balances ball-winning bite with crisp forward progression, crucial for shielding spaces in front of Canada's back four against Italy.",
      },
      {
        name: "Manuela Giugliano",
        teamName: "Italy",
        flagCode: "it",
        roleAndClub: "Midfielder / Captain · AS Roma",
        scoutingNote:
          "Soncin's entire attacking rhythm revolves around Giugliano's vision and disguised passes breaking through midfield lines whenever Italy shift from 5-3-2 into front-foot transitions.",
      },
      {
        name: "Wang Shuang",
        teamName: "China PR",
        flagCode: "cn",
        roleAndClub: "Forward / Playmaker · Wuhan Jiangda",
        scoutingNote:
          "Turning 32 by kickoff, the former PSG, Racing Louisville, and Tottenham creator stays China's primary set-piece menace and creative hub during rapid central interchanges.",
      },
      {
        name: "Deyna Castellanos",
        teamName: "Venezuela (Path 2 contender)",
        flagCode: "ve",
        roleAndClub: "Forward · Venezuela",
        scoutingNote:
          "An icon of FIFA youth tournaments (11 goals across the 2014 and 2016 U-17 World Cups), Castellanos needs one decisive Rabat afternoon against South Africa to earn her senior debut stage.",
      },
    ],
    marqueeMatchup: {
      matchNumber: 24,
      title: "Canada vs. Italy",
      venueAndDate: "Matchday 2 · Jul 1, 2027 · 17:00 BRT · Arena Itaquera, São Paulo",
      analysis:
        "Two resurgent sides with fresh identities collide under São Paulo's cool winter sky with an enormous bracket carrot dangling above them. Both teams prioritize defensive discipline and sharp vertical transitions, making midfield duels between Awujo and Giugliano pivotal. Avoiding second place — and a probable collision with defending champions Spain in Recife — elevates Match #24 into a must-watch strategic battle.",
    },
    advancementVerdict: {
      favoriteNote:
        "Canada's CONCACAF championship momentum and attacking edge give them slight favoritism to claim D1, though Italy hold virtually equal tactical footing.",
      runnerUpRace:
        "Italy enter heavily favored to secure at least second behind a stingy defense that conceded just four goals in six group qualifiers; China PR must upset either Canada or Italy to avoid another early departure.",
      darkHorseScenario:
        "Do not ignore the Rabat Path 2 winner: South Africa kept three straight Rabat clean sheets and reached 2023's Round of 16, while Venezuela lost only 2–1 apiece to Colombia and Argentina in qualifiers.",
      knockoutPathNote:
        "Finishing first keeps the winner in São Paulo (Match #52, July 11) against Group C's runner-up. Finishing second triggers an arduous trip to Recife (Match #50, July 10) likely facing defending champions Spain.",
    },
    faqs: [
      {
        q: "How did Canada earn a Pot 1 seed ahead of the Netherlands and Sweden?",
        a: "Canada sat #8 in the official December 7, 2026 FIFA Women's World Ranking — just ahead of the Netherlands (#9) and Sweden (#10) — claiming the final Pot 1 berth alongside host Brazil.",
      },
      {
        q: "Who plays in the Group D Play-Off final?",
        a: "Venezuela and South Africa play on Friday, February 26, 2027 at 13:00 UTC in Rabat, Morocco (Path 2) for the final slot (D4) in Group D.",
      },
      {
        q: "Why does winning Group D carry extra importance?",
        a: "The Group D runner-up crosses over against the Group C winner — heavily projected to be defending champions Spain — in Match #50 on July 10 in Recife.",
      },
    ],
  },

  E: {
    slug: "group-e",
    group: "E",
    seoTitle: "WWC 2027 Group E Preview: Germany, Norway & South Korea Guide",
    seoDescription:
      "2027 Women's World Cup Group E tactical guide: Germany rematch South Korea and 1995 final rivals Norway, awaiting Haiti or Ghana from Rabat Path 3.",
    eyebrow: "Brazil 2027 · Ghosts of Tournaments Past",
    headline: "Group E Scouting Preview: Germany's Revenge Tour Against Norway and South Korea",
    dek: "Christian Wück's revitalized Germany get an immediate chance to bury 2023's South Korea trauma and extend qualifying dominance over Norway — while Haiti's Melchie Dumornay or Ghana lurk in Path 3.",
    datePublished: "2026-12-30T00:00:00Z",
    dateModified: "2026-12-30T00:00:00Z",
    tacticalOverview: [
      "Draw day delivered exquisite psychological symmetry for Group E. Germany face both Norway — who beat them in the 1995 World Cup final — and South Korea, whose 1–1 stalemate in Brisbane condemned Germany to an unforgettable 2023 group-stage elimination. Far from intimidated, Christian Wück's squad swept Norway 6–0 across home-and-away qualifying meetings without conceding a single goal.",
      "Still, comfort can deceive in Brazil's Northeast heat. Group E opens across Recife's humidity and Brasília's dry elevation before sending Germany to Fortaleza against South Korea on July 2 and Belo Horizonte against Norway on July 7. Norway pile up goals relentlessly against lower-tier opposition yet still hunt cohesive major-tournament nerve after Euro 2025 quarter-final and 2023 Round of 16 exits.",
      "Adding volatile spice, the eventual Rabat Path 3 winner carries serious athletic menace: Haiti feature global phenom Melchie Dumornay under veteran coach Pia Sundhage, while Ghana poured in 13 goals across three Rabat preliminary wins seeking their first World Cup since 2007.",
    ],
    teamDossiers: [
      {
        slotCode: "E1",
        teamKey: "germany",
        displayName: "Germany",
        flagCode: "de",
        headCoach: "Christian Wück",
        tacticalShape: "4-2-3-1 (4-2-4 aggressive high press)",
        qualifyingPath: "Unbeaten UEFA League A group winners (6–0 agg over Norway).",
        availabilityAndForm:
          "Transformed since 2023's early collapse, Germany lost just once across 2026 and fired 16 goals via nine different scorers during late-year victories over Australia (4–2), Japan, and Peru. The lone unsettled puzzle remains Wück's definitive first-choice No. 9.",
        tacticalProfile:
          "Wück embraces high-intensity player-oriented pressing in a 4-2-4 shape on goal kicks, hunting quick turnovers high up the pitch before slashing directly toward goal. Attacking responsibility spreads effortlessly across wide threats Klara Bühl and Jule Brand plus tireless midfielder Sjoeke Nüsken. Where technical opponents occasionally hurt Germany is through the central corridor: bypass the first pressing wave and the double pivot can look stretched, demanding disciplined recovery runs from center-backs across expansive Brazilian pitches.",
      },
      {
        slotCode: "E2",
        teamKey: "po-path-3",
        displayName: "Play-Off Winner 3 (Haiti or Ghana)",
        flagCode: null,
        headCoach: "Pia Sundhage (HAI) / Kim Björkegren (GHA)",
        tacticalShape: "Transition punch (HAI) vs high-scoring athleticism (GHA)",
        qualifyingPath: "Single-leg Rabat Play-Off final on Feb 26, 2027 (20:00 UTC).",
        availabilityAndForm:
          "Haiti (FIFA #45) crushed Panama 6–0 in CONCACAF play-in action behind Brittany Raphino's hat-trick and now benefit from veteran coach Pia Sundhage. Ghana (FIFA #55) defeated Côte d'Ivoire before sweeping Ecuador, Uzbekistan, and Papua New Guinea in Rabat (13 goals scored, 1 conceded).",
        tacticalProfile:
          "Whoever claims Path 3 will refuse to sit quietly as a doormat. Haiti already pushed England (1–0), China PR (1–0), and Denmark (2–0) hard in 2023 and now boast one of the planet's most electrifying players in Melchie Dumornay alongside Batcheba Louis and Raphino. Ghana answer with ferocious attacking momentum powered by Ajegipina Zakaria's five-goal haul against PNG and Bénédicte Simon's decisive strikes against Ecuador and Uzbekistan, aiming to end a 20-year World Cup drought.",
      },
      {
        slotCode: "E3",
        teamKey: "south-korea",
        displayName: "South Korea (Korea Republic)",
        flagCode: "kr",
        headCoach: "Shin Sang-woo",
        tacticalShape: "4-2-3-1 / 4-4-2 disciplined block",
        qualifyingPath: "Direct AFC qualification spot.",
        availabilityAndForm:
          "Having carried the oldest roster at the 2023 World Cup (29.4 average age), South Korea still lean on stalwarts aged 32 and over — Ji So-yun, Kim Hye-ri, Choe Yu-ri, and Lee Geum-min — and stumbled late in 2026 by losing three of their final four fixtures.",
        tacticalProfile:
          "Shin Sang-woo toggles between back-four and back-three setups depending on opposition strength while carefully blending youth such as midfielder Kim Shin-ji and striker Casey Phair into his core. In possession, South Korea circulate cleanly with patient short passing; without the ball, a tidy 4-4-2 shuts down central entries to provoke risky passes, launching wide overlapping combinations into crosses once possession flips. The central worry heading into Brazil is physical legs: can an aging spine withstand Germany's and Norway's high-intensity tempo across three games in eleven days?",
      },
      {
        slotCode: "E4",
        teamKey: "norway",
        displayName: "Norway",
        flagCode: "no",
        headCoach: "Gemma Grainger",
        tacticalShape: "3-4-2-1 / 4-3-3 (5-4-1 defensive shell)",
        qualifyingPath: "UEFA Play-Off winners (9–1 aggregate rout of Wales).",
        availabilityAndForm:
          "Norway won eight of ten matches across 2026 while blasting 28 goals — yet both defeats came at Germany's hands without scoring. After underwhelming runs at Euro 2022, WWC 2023, and Euro 2025, pressure mounts on their elite generation to finally gel on the biggest stage.",
        tacticalProfile:
          "Grainger has brought overdue defensive organization to a famously top-heavy squad. Settling into a disciplined 5-4-1 off the ball allows wingbacks to push boldly in a 3-4-2-1 build-up, freeing creative outlets Caroline Graham Hansen, Guro Reiten, and rising star Signe Gaupset behind Ada Hegerberg, Elisabeth Terland, and Cathinka Tandberg. If the younger midfield legs successfully link defense to Norway's glittering frontline, few Pot 2 sides match their ceiling on rapid breaks.",
      },
    ],
    playersToWatch: [
      {
        name: "Klara Bühl & Jule Brand",
        teamName: "Germany",
        flagCode: "de",
        roleAndClub: "Wide Forwards · Germany",
        scoutingNote:
          "With Germany still auditioning options at No. 9, Bühl and Brand supply Wück's primary width, pressing aggression, and cutting-inside goal threat against deep-lying back lines.",
      },
      {
        name: "Caroline Graham Hansen",
        teamName: "Norway",
        flagCode: "no",
        roleAndClub: "Winger / Playmaker · Norway",
        scoutingNote:
          "Paired with Ada Hegerberg and rising creator Signe Gaupset, Graham Hansen's club-level magic remains Norway's defining weapon for cracking disciplined blocks and punishing high presses.",
      },
      {
        name: "Melchie Dumornay",
        teamName: "Haiti (Path 3 contender)",
        flagCode: "ht",
        roleAndClub: "Forward / Midfielder · Haiti",
        scoutingNote:
          "Should Haiti beat Ghana in Rabat, Dumornay instantly becomes one of Brazil 2027's must-see attractions — capable of single-handedly dominating transitions against top-15 opposition.",
      },
      {
        name: "Ji So-yun",
        teamName: "South Korea",
        flagCode: "kr",
        roleAndClub: "Playmaker · South Korea",
        scoutingNote:
          "Still the rhythmic metronome steering South Korea's patient circulation and set pieces, Ji So-yun anchors the transitional bridge toward teenage forward Casey Phair and Kim Shin-ji.",
      },
    ],
    marqueeMatchup: {
      matchNumber: 42,
      title: "Norway vs. Germany",
      venueAndDate: "Matchday 3 · Jul 7, 2027 · 14:00 BRT · Estádio Mineirão, Belo Horizonte",
      analysis:
        "Thirty-two years after contesting the 1995 Women's World Cup Final in Solna, European giants Germany and Norway collide to close Group E. Qualifying gave Germany emphatic bragging rights (6–0 aggregate across two shutouts), yet Norway's 28-goal 2026 haul proves they can punish any defensive hesitation. Match #42 could double as a decisive battle for first place — and momentum entering the Round of 16.",
    },
    advancementVerdict: {
      favoriteNote:
        "Germany hold undisputed command of Group E thanks to unbeaten qualifying, pressing intensity, and already blanking Norway twice during the cycle.",
      runnerUpRace:
        "Norway's attacking depth makes them firm favorites for second place ahead of an aging South Korea squad and whichever Path 3 winner arrives late from Rabat.",
      darkHorseScenario:
        "Watch Path 3 closely: if Haiti arrive under Pia Sundhage with Dumornay flying — or Ghana carry their Rabat scoring groove into Recife — both possess the athletic edge to snatch points off Norway or South Korea.",
      knockoutPathNote:
        "Top two advance into cross-sectional ties against Group F: 1E meets 2F in Porto Alegre (Match #53, Jul 12), while 2E travels north to Fortaleza (Match #55, Jul 13) likely confronting France.",
    },
    faqs: [
      {
        q: "How did Germany perform against Norway in 2027 World Cup qualifying?",
        a: "Germany defeated Norway both home and away during UEFA League A qualifying, scoring six goals across the two matches without conceding.",
      },
      {
        q: "Who determines the final spot in Group E?",
        a: "Haiti and Ghana play in the final Rabat Play-Off match (Path 3) on Friday, February 26, 2027 at 20:00 UTC. The winner takes slot E2.",
      },
      {
        q: "When do Germany play South Korea in their 2023 rematch?",
        a: "Match #25 between Germany and South Korea takes place on Friday, July 2, 2027 at 16:00 BRT (19:00 UTC) at Arena Castelão in Fortaleza.",
      },
    ],
  },

  F: {
    slug: "group-f",
    group: "F",
    seoTitle: "WWC 2027 Group F Preview: France, Jamaica, Cameroon & Iceland",
    seoDescription:
      "2027 Women's World Cup Group F guide: favorites France face WAFCON champions Cameroon, Bunny Shaw's Jamaica, and debutants Iceland.",
    eyebrow: "Brazil 2027 · Physical & Athletic Showdown",
    headline: "Group F Scouting Preview: France's Golden Runway vs. Three Stubborn Spoilers",
    dek: "France landed the lowest-ranked Pot 2 and Pot 3 draws on paper — yet Cameroon's African champions, Bunny Shaw's Jamaica, and towering debutants Iceland promise bruised shins and zero free goals.",
    datePublished: "2026-12-30T00:00:00Z",
    dateModified: "2026-12-30T00:00:00Z",
    tacticalOverview: [
      "On pure seeding math, Laurent Bonadei's France emerged as the draw's biggest winners, pairing off against Pot 2's lowest-ranked side (Iceland, #16) and Pot 3's lowest seed (Jamaica, #35) plus African champions Cameroon (#60). Still, history warns Les Bleues against treating favorable paper draws as formalities: France drew 0–0 with Jamaica at the 2023 opener and exited three straight World Cups at the quarter-final stage.",
      "What makes Group F genuinely fascinating is the three-way fight behind France. Every challenger brings a completely distinct physical signature: Iceland weaponize height and mammoth long throws, Jamaica guard clean sheets fiercely around target forward Khadija 'Bunny' Shaw, and Cameroon carry the swagger of shocking WAFCON 2026 champions who have never been eliminated in a Women's World Cup group stage.",
      "Match #12 on June 27 in São Paulo immediately frames that race as Cameroon collide with Jamaica in a tantalizing 'Bunny Shaw vs. Michaely Bihina' showdown. With France closing at the Maracanã against Jamaica on July 7, expect tight low-scoring chess matches whenever any combination of these three spoilers meets.",
    ],
    teamDossiers: [
      {
        slotCode: "F1",
        teamKey: "france",
        displayName: "France",
        flagCode: "fr",
        headCoach: "Laurent Bonadei",
        tacticalShape: "4-3-3 morphing into 2-3-2-3 wing play",
        qualifyingPath: "UEFA League A group winners.",
        availabilityAndForm:
          "Only a defeat to the Netherlands blemished France's 2026 calendar, though they faced no other top-ten rival during the year. Haunted by quarter-final exits in 2015, 2019, and 2023 — plus Euro 2025 elimination against 10-player Germany — efficiency inside the box remains their chief test.",
        tacticalProfile:
          "Bonadei channels relentless volume down the wings, sliding fullbacks and wingers fluidly between touchline width and half-space interiors while packing five attackers onto the opposition backline. Selma Bacha's wicked left-footed crossing feeds elite finishers Marie-Antoinette Katoto, Kadidiatou Diani, Delphine Cascarino, Océane Hurtré, and late-arriving midfielder Grace Geyoro. Defensively, France's 4-1-4-1 mid-block is generally tidy, yet disjointed individual high pressing occasionally leaves wide spaces flanking the lone holding midfielder when composed opponents break free.",
      },
      {
        slotCode: "F2",
        teamKey: "iceland",
        displayName: "Iceland",
        flagCode: "is",
        headCoach: "Thorsteinn Halldórsson",
        tacticalShape: "4-3-3 physical mid-block & aerial set plays",
        qualifyingPath: "UEFA Play-Off winners (5–2 aggregate vs Portugal) — World Cup debut.",
        availabilityAndForm:
          "Avenging their 2023 qualifying heartbreak against Portugal, Iceland booked their maiden Women's World Cup ticket. Notably, they pushed France hard in a narrow 3–2 loss in Le Mans last year — proof their physical edge worries Les Bleues.",
        tacticalProfile:
          "Bringing one of the tallest squads in Brazil, Halldórsson turns every corner, free kick, and sideline throw-in into a genuine shooting opportunity. Captain Glódís Perla Viggósdóttir dominates aerial duels inside both boxes, while Sveindís Jane Jónsdóttir's flat, bullet-like long throws turn the attacking third into immediate penalty-area turmoil. In open play, Iceland defend stubbornly in a narrow mid-block and play directly out wide on turnovers, accepting low possession shares as the cost of grinding rivals down.",
      },
      {
        slotCode: "F3",
        teamKey: "cameroon",
        displayName: "Cameroon",
        flagCode: "cm",
        headCoach: "Valentine Nguele",
        tacticalShape: "4-2-3-1 / 4-3-3 compact & duel-heavy",
        qualifyingPath: "2026 WAFCON champions (3rd World Cup; first since 2019).",
        availabilityAndForm:
          "Remarkably, Cameroon hadn't even originally qualified for WAFCON 2026 before lifting the trophy! Named just weeks before that tournament as the first woman to lead the senior team, Valentine Nguele preserved Cameroon's proud legacy: they have escaped the group stage in both previous World Cups (2015 and 2019).",
        tacticalProfile:
          "Nguele forged a ferociously disciplined, physically imposing unit anchored by Washington Spirit captain and WAFCON MVP Monique Ngock alongside breakout CAF Goalkeeper of the Year Michaely Bihina. Rather than over-extending, Cameroon win individual duels relentlessly, compress central passing lanes, and counter with varied attacking runners. Landing in arguably the most welcoming African draw on paper gives the Indomitable Lionesses realistic confidence of extending their unbroken World Cup knockout streak.",
      },
      {
        slotCode: "F4",
        teamKey: "jamaica",
        displayName: "Jamaica",
        flagCode: "jm",
        headCoach: "Hubert Busby Jr.",
        tacticalShape: "4-4-2 / 4-2-3-1 low-to-mid compact block",
        qualifyingPath: "2026 CONCACAF W Championship runners-up (upset USA in semi-final).",
        availabilityAndForm:
          "Third straight Women's World Cup after earning their first-ever win over the United States in the CONCACAF W semi-finals before losing 3–1 to Canada in the final. Remember too: Jamaica did not concede a single group-stage goal across all three matches at the 2023 World Cup.",
        tacticalProfile:
          "Comfortably conceding possession, Busby's Reggae Girlz operate a stingy player-oriented mid-to-low block designed to frustrate technical midfields before launching direct outlets toward Manchester City striker Khadija 'Bunny' Shaw. Shaw's power and hold-up craft drag teammates Jody Brown, Drew Spence, and Kiki Van Zanten forward into shooting zones and turn every set piece into danger. Having already rattled France 0–0 four years ago, Jamaica thrive as tournament spoilers.",
      },
    ],
    playersToWatch: [
      {
        name: "Khadija 'Bunny' Shaw",
        teamName: "Jamaica",
        flagCode: "jm",
        roleAndClub: "Striker / Captain · Manchester City",
        scoutingNote:
          "One of world football's premier target forwards, Shaw shoulders Jamaica's transition hold-up and box finishing — capable of punishing any center-back pair during low-scoring dogfights.",
      },
      {
        name: "Michaely Bihina",
        teamName: "Cameroon",
        flagCode: "cm",
        roleAndClub: "Goalkeeper · CAF Goalkeeper of the Year",
        scoutingNote:
          "The revelation of WAFCON 2026 delivered nine saves against Nigeria in the quarter-final and four penalty stops (three in the shootout) against hosts Morocco in the semi-final.",
      },
      {
        name: "Selma Bacha",
        teamName: "France",
        flagCode: "fr",
        roleAndClub: "Left-back / Wing-back · France",
        scoutingNote:
          "Bacha's pinpoint left-footed delivery drives France's entire wide-overload machine, supplying Katoto and Diani while forcing opposing wingers onto defensive duty.",
      },
      {
        name: "Monique Ngock",
        teamName: "Cameroon",
        flagCode: "cm",
        roleAndClub: "Midfielder / Captain · Washington Spirit (22)",
        scoutingNote:
          "Named 2026 WAFCON MVP at just 22 years old, Ngock dictates Cameroon's tempo, shields the back four, and keeps composure during frenetic physical battles.",
      },
      {
        name: "Glódís Perla Viggósdóttir",
        teamName: "Iceland",
        flagCode: "is",
        roleAndClub: "Center-back / Captain · Iceland",
        scoutingNote:
          "Iceland's towering defensive organizer and primary aerial target on corners ensures debut nerves rarely break their penalty-box structure.",
      },
    ],
    marqueeMatchup: {
      matchNumber: 12,
      title: "Cameroon vs. Jamaica",
      venueAndDate: "Matchday 1 · Jun 27, 2027 · 18:00 BRT · Arena Itaquera, São Paulo",
      analysis:
        "Billed instantly as 'Bunny vs. Bihina,' Match #12 pits Manchester City's unstoppable striker against Africa's breakout penalty-saving goalkeeper on Day 4. Cameroon's physical midfield aims to preserve their unbeaten record of advancing from every World Cup group; Jamaica want to replicate 2023's clean-sheet template. Whoever takes all three points seizes pole position for second place behind France.",
    },
    advancementVerdict: {
      favoriteNote:
        "France possess overwhelming attacking talent from Pot 1 and a clear qualitative cushion over three sides who prefer defending deeper without heavy possession.",
      runnerUpRace:
        "Exceptionally open. Cameroon's WAFCON triumph, Jamaica's USA-beating confidence, and Iceland's set-piece firepower leave virtually zero separation among the trio for slot F2.",
      darkHorseScenario:
        "If France repeat Euro 2025's bluntness against low blocks — dropping draws against Iceland and Cameroon — first place could hinge on late goals at the Maracanã against Jamaica on July 7.",
      knockoutPathNote:
        "Group F crosses with Group E in the Round of 16: winning F sends the leader to Fortaleza (Match #55, Jul 13) likely versus Norway; second place flies south to Porto Alegre (Match #53, Jul 12) likely meeting Germany.",
    },
    faqs: [
      {
        q: "Have Cameroon ever been knocked out in a Women's World Cup group stage?",
        a: "No. In both previous appearances (2015 and 2019), Cameroon advanced out of the group stage to reach the Round of 16.",
      },
      {
        q: "Who is Iceland's biggest threat on set pieces?",
        a: "Captain Glódís Perla Viggósdóttir leads Iceland's towering aerial attack on corners and free kicks, complemented by Sveindís Jane Jónsdóttir's long throw-ins.",
      },
      {
        q: "What happened when France played Jamaica at the 2023 World Cup?",
        a: "Jamaica frustrated France to a 0–0 opening draw in Sydney and did not concede a single goal during the entire 2023 group stage.",
      },
    ],
  },

  G: {
    slug: "group-g",
    group: "G",
    seoTitle: "WWC 2027 Group G Preview: Japan, Netherlands, Mexico & Algeria",
    seoDescription:
      "2027 Women's World Cup Group G preview: Asian champions Japan, Arjan Veurink's Netherlands, Liga MX-fueled Mexico, and debutants Algeria.",
    eyebrow: "Brazil 2027 · Pure Technical Intrigue",
    headline: "Group G Scouting Preview: Japan and Netherlands Meet Again Amid Mexico's Revival",
    dek: "Asian Cup winners Japan and familiar rivals Netherlands renew their 2–1 knockout rivalry at the Maracanã — while a surging, Liga MX-driven Mexico side threaten to crash the top two.",
    datePublished: "2026-12-30T00:00:00Z",
    dateModified: "2026-12-30T00:00:00Z",
    tacticalOverview: [
      "Group G stands out as one of Brazil 2027's most unpredictable tactical puzzles. Japan and the Netherlands traded identical 2–1 Round of 16 victories in 2015 and 2019, and their Matchday 2 showdown at the Maracanã on July 3 writes the rubber match. Yet neither European nor Asian powerhouse can dismiss Mexico, returning for their first World Cup since 2015 armed with victories over the USA, Brazil, and Australia across the cycle.",
      "Playing styles contrast sharply. Japan dominate half-spaces through synchronized passing rotations without relying on a traditional target striker; the Netherlands attack at breakneck wing tempo yet concede stretched defensive spaces lacking a natural holding No. 6; Mexico press aggressively on one flank using domestic club chemistry; and debutants Algeria arrive built around stingy defensive grit honed at consecutive WAFCON tournaments.",
      "With matches divided between Fortaleza's coastal breeze, Recife, Belo Horizonte, São Paulo, and Rio de Janeiro, adaptability across climates and midfield control will determine whether the favorites escape cleanly or Mexico snap their nine-match World Cup winless streak in style.",
    ],
    teamDossiers: [
      {
        slotCode: "G1",
        teamKey: "japan",
        displayName: "Japan",
        flagCode: "jp",
        headCoach: "Michihisa Kano",
        tacticalShape: "4-4-2 fluid striker-less rotations",
        qualifyingPath: "2026 Women's Asian Cup champions (beat Australia in Sydney final).",
        availabilityAndForm:
          "Many analysts' dark horse to lift the trophy, Nadeshiko beat Australia in March's Asian Cup Final before Kano replaced Nils Nielsen — and closed 2026 unbeaten across two fixtures against hosts Brazil (a draw and a win). Fifteen recent squad members play club football in England's WSL.",
        tacticalProfile:
          "Kano layers pressing traps and staggered midfield geometry over Japan's trademark technical purity. Rather than parking a fixed traditional No. 9, Japan rotate attacking profiles to draw center-backs astray, creating half-space runways for Momoko Tanikawa, Maika Hamano, and 2023 Golden Boot winner Hinata Miyazawa. Possession shifts cleanly from one crowded flank into isolated opposite corridors. Occasional defensive vulnerability emerges from aggressive rotational movement and lighter aerial physicality, giving power-running opponents an avenue if they disrupt Japan's first pass.",
      },
      {
        slotCode: "G2",
        teamKey: "mexico",
        displayName: "Mexico",
        flagCode: "mx",
        headCoach: "Pedro López",
        tacticalShape: "4-2-3-1 proactive hybrid press",
        qualifyingPath: "CONCACAF W Championship semi-finalists (first WWC since 2015).",
        availabilityAndForm:
          "Mexico are still hunting their first-ever Women's World Cup victory (winless across nine previous matches), though defeats to Canada and USA in the late-2026 CONCACAF W knockouts shouldn't obscure earlier cycle triumphs against the USA, Brazil, and Australia.",
        tacticalProfile:
          "Seventeen of Mexico's 23 CONCACAF squad players compete domestically in booming Liga MX Femenil, lending enviable daily familiarity across López's pressing system. Their hybrid press compresses play toward one sideline to trigger quick turnovers before releasing wide danger led by Orlando Pride star Lizbeth 'Jacquie' Ovalle — formerly a world-record transfer — alongside prolific finisher Charlyn Corral and versatile midfield anchor Rebeca Bernal. Squeezing one flank can leave far-side switches exposed against Japan's crisp tempo, yet Mexico carry genuine firepower to hurt every pool rival.",
      },
      {
        slotCode: "G3",
        teamKey: "netherlands",
        displayName: "Netherlands",
        flagCode: "nl",
        headCoach: "Arjan Veurink",
        tacticalShape: "4-3-3 / 4-2-3-1 high-tempo interchange",
        qualifyingPath: "UEFA Play-Off winners (7–1 aggregate vs Slovenia).",
        availabilityAndForm:
          "Back in charge after eight years assisting Sarina Wiegman with England and the Oranje, Veurink watched a 3–2 qualifier slip against Ireland push his side into December's playoffs. Upcoming 2027 Nations League clashes against Sweden and Germany will sharpen their readiness.",
        tacticalProfile:
          "Veurink's OranjeLeeuwinnen move fast, pushing fullbacks high while forwards Lineth Beerensteyn and Esmee Brugts interchange fluidly across attacking lanes, reinforced by dynamic midfield runners. Their structural Achilles' heel is stark: lacking a natural tempo-dictating holding No. 6, matches frequently stretch end-to-end. Having failed to record a single Nations League clean sheet in 2025 and shipped nine goals in six World Cup group qualifiers, young center-backs Veerle Buurman and Renee van Asten face ruthless transition scrutiny against Japan and Mexico.",
      },
      {
        slotCode: "G4",
        teamKey: "algeria",
        displayName: "Algeria",
        flagCode: "dz",
        headCoach: "Farid Benstiti",
        tacticalShape: "4-2-3-1 / 3-5-2 (4-1-4-1 defensive block)",
        qualifyingPath: "2026 WAFCON 3rd-place finishers (World Cup debut).",
        availabilityAndForm:
          "Former Lyon and PSG coach Benstiti guided Algeria to back-to-back third-place WAFCON runs (2024 and 2026), conceding just once across six total group matches with five clean sheets.",
        tacticalProfile:
          "Built heavily around disciplined dual-nationality players schooled in European structures, Les Fennecs prioritize defensive steel above all else. Their tight 4-1-4-1 bank clogs space between midfield and back four, challenging favored opponents to thread impossible passes while hunting set-piece opportunities. Moving the ball smoothly through midfield remains tough — wide distances between teammates limit sustained possession and they lack an elite clinical No. 9 — yet frustrating the Netherlands or Mexico for an hour would put immense nerves on their higher-ranked foes.",
      },
    ],
    playersToWatch: [
      {
        name: "Hinata Miyazawa",
        teamName: "Japan",
        flagCode: "jp",
        roleAndClub: "Midfielder / Forward · Manchester United",
        scoutingNote:
          "The 2023 Golden Boot winner famously exploded in Japan's 4–0 rout of Spain. Linking seamlessly with WSL-seasoned teammates in Kano's fluid attack can reignite that unstoppable tournament spark.",
      },
      {
        name: "Lizbeth 'Jacquie' Ovalle",
        teamName: "Mexico",
        flagCode: "mx",
        roleAndClub: "Winger · Orlando Pride",
        scoutingNote:
          "Formerly commanding a world-record transfer fee, Ovalle anchors Mexico's explosive transition threat out wide alongside 2026 Women's Striker of the Year Charlyn Corral.",
      },
      {
        name: "Esmee Brugts",
        teamName: "Netherlands",
        flagCode: "nl",
        roleAndClub: "Wide Forward / Wing-back · Netherlands",
        scoutingNote:
          "Relentlessly interchanging with Lineth Beerensteyn inside Veurink's high-tempo 4-3-3, Brugts supplies decisive ball-carrying and cut-inside finishing when Dutch games stretch wide open.",
      },
      {
        name: "Momoko Tanikawa",
        teamName: "Japan",
        flagCode: "jp",
        roleAndClub: "Attacking Midfielder · Japan",
        scoutingNote:
          "One of the prime beneficiaries of Japan's striker-less rotations, Tanikawa ghosts into vacant half-spaces behind distracted center-backs to punish high defensive lines.",
      },
    ],
    marqueeMatchup: {
      matchNumber: 30,
      title: "Japan vs. Netherlands",
      venueAndDate: "Matchday 2 · Jul 3, 2027 · 20:00 BRT · Estádio do Maracanã, Rio de Janeiro",
      analysis:
        "Having traded 2–1 Round of 16 knockouts in 2015 (Japan) and 2019 (Netherlands), two of women's football's sharpest stylistic rivals meet inside Rio's cathedral on Matchday 2. Japan's synchronized half-space circulation aims straight at the Netherlands' absent No. 6, while Dutch runners look to punish Japan's lighter physical frame in transition — almost certainly deciding first place and the Group H crossover.",
    },
    advancementVerdict: {
      favoriteNote:
        "Fresh off lifting the 2026 Asian Cup and going unbeaten in two clashes against hosts Brazil, Japan enter narrowly favored for G1.",
      runnerUpRace:
        "Watch Match #45 in Fortaleza (Mexico vs. Netherlands, Jul 8). Although the Dutch have never exited a World Cup group in three tries, Mexico's Liga MX chemistry and Ovalle-Corral firepower create a legitimate knockout coin flip.",
      darkHorseScenario:
        "If Algeria's stubborn 4-1-4-1 pilfers a shock draw in Fortaleza on Matchday 1 or Recife on Matchday 2, goal difference swings heavily toward whoever cuts through Les Fennecs most ruthlessly.",
      knockoutPathNote:
        "Group G directly crosses with Group H's heavyweight duelists: 1G heads to Salvador (Match #54, Jul 12) facing 2H, while 2G faces 1H in Brasília (Match #56, Jul 13) — meaning a high chance of meeting either the USA or Sweden immediately.",
    },
    faqs: [
      {
        q: "How have Japan and the Netherlands fared against each other at past World Cups?",
        a: "Japan beat the Netherlands 2–1 in the 2015 Round of 16, and the Dutch avenged that loss by the identical 2–1 score at the same stage in 2019.",
      },
      {
        q: "How many Mexico players come from the domestic Liga MX Femenil?",
        a: "Seventeen of the 23 players selected for Mexico's 2026 CONCACAF W Championship squad competed in Liga MX Femenil, giving Pedro López tight domestic club chemistry.",
      },
      {
        q: "Who won the 2026 Women's Asian Cup heading into Group G?",
        a: "Japan defeated co-hosts Australia in the March 2026 Women's Asian Cup Final in Sydney before Michihisa Kano succeeded Nils Nielsen as head coach.",
      },
    ],
  },

  H: {
    slug: "group-h",
    group: "H",
    seoTitle: "WWC 2027 Group H Preview: USA vs Sweden, Ireland & Philippines",
    seoDescription:
      "2027 Women's World Cup Group H preview: 8th all-time USA vs Sweden clash, surging Ireland under Carla Ward, and the Philippines.",
    eyebrow: "Brazil 2027 · Iconic Rivalry Section",
    headline: "Group H Scouting Preview: USA and Sweden Meet for a Record Eighth World Cup",
    dek: "Dropped out of FIFA's top two before draw day, Emma Hayes's USWNT stare straight at 2023 nemesis Sweden on July 8 in Brasília — with Carla Ward's resurgent Ireland threatening both.",
    datePublished: "2026-12-30T00:00:00Z",
    dateModified: "2026-12-30T00:00:00Z",
    tacticalOverview: [
      "No pairing defines Women's World Cup folklore quite like United States vs. Sweden. Drawn together yet again for their eighth all-time World Cup meeting and seventh consecutive tournament showdown, their Matchday 3 collision at Estádio Nacional Mané Garrincha in Brasília carries raw memories of Sweden's dramatic 2023 Round of 16 shootout triumph.",
      "Crucially, neither giant enters at bulletproof peak height. Emma Hayes delivered 2024 Olympic gold immediately upon arrival, yet never named the same starting XI twice in a row throughout 2026 while absorbing four defeats — including a shock CONCACAF W semi-final upset to Jamaica that knocked the USWNT from #2 to #4 and onto the tough side of the draw. Sweden meanwhile stumbled into Pot 2 mid-retransition under Tony Gustavsson, scraping past Scotland 2–1 on aggregate in December's playoffs.",
      "Enter Republic of Ireland — the top seed of Pot 3 at #17 — who arrive hardened by five clean sheets in seven matches, a stunning win over the Netherlands, and a clean 3–0 aggregate win against Poland. Philippines round out the strongest Pot 4-augmented pool by ranking depth, ensuring Group H demands sharp focus across Porto Alegre, Salvador, Fortaleza, São Paulo, and Brasília.",
    ],
    teamDossiers: [
      {
        slotCode: "H1",
        teamKey: "united-states",
        displayName: "United States",
        flagCode: "us",
        headCoach: "Emma Hayes",
        tacticalShape: "4-3-3 (3-2-5 buildup / 4-4-2 mid-block)",
        qualifyingPath: "2026 CONCACAF W Championship semi-finalists (3rd-place winner).",
        availabilityAndForm:
          "Injuries and relentless pool testing meant Hayes never fielded an unchanged starting XI in consecutive 2026 matches. Four losses — including 2–0 to Spain (before a 2–2 draw), 2–1 to Brazil (before a 1–0 win), and the shock semi-final loss to Jamaica — slid the USWNT from #2 to #4 in FIFA rankings.",
        tacticalProfile:
          "Hayes's positional blueprint defends tightly inside a 4-4-2 mid-block before transforming into a 3-2-5 attacking shape with soaring fullbacks and rotating midfield hubs. Yet settling on a definitive midfield triangle — toggling between double pivot, single No. 6, and diamond — remains unfinished business entering spring. Historically overwhelming against Ireland (winning all 17 prior meetings), the four-time champions hold unmatched individual talent, yet finding cohesive midfield rhythm before July 8 against Sweden in Brasília is non-negotiable.",
      },
      {
        slotCode: "H2",
        teamKey: "philippines",
        displayName: "Philippines",
        flagCode: "ph",
        headCoach: "Mark Torcaso",
        tacticalShape: "5-3-2 / 4-4-2 deep reactive block",
        qualifyingPath: "AFC direct qualification (2nd straight World Cup).",
        availabilityAndForm:
          "Forever remembered for upsetting co-hosts New Zealand 1–0 during their 2023 debut, the Filipinas endured stark reality checks in 2026 via heavy defeats against Japan (7–0 and 4–0), China PR (5–1), and New Zealand (3–0 twice).",
        tacticalProfile:
          "Drawing heavily from heritage players across the United States, Australia, and Europe, Torcaso prioritizes defensive damage control inside a narrow 5-3-2 or 4-4-2 shell that guards central corridors and channels hurried recoveries straight toward wide lanes. Without a settled focal No. 9 or tempo-controlling midfielder, escaping aggressive high presses has proven exceptionally difficult, concentrating attacking hopes on early crosses and set-piece scrambles — starting with an emotion-charged Porto Alegre opener against the USA.",
      },
      {
        slotCode: "H3",
        teamKey: "ireland",
        displayName: "Republic of Ireland",
        flagCode: "ie",
        headCoach: "Carla Ward",
        tacticalShape: "5-3-2 shifting into 3-5-2",
        qualifyingPath: "UEFA Play-Off winners (3–0 aggregate vs Poland).",
        availabilityAndForm:
          "Pot 3's top seed (FIFA #17) turned around an early 4–0 stumble against Slovenia in spectacular style: reverting to a back three ignited five clean sheets in seven games, a landmark 3–2 victory over the Netherlands, and clinical playoff passage over Poland.",
        tacticalProfile:
          "Ward's back-three foundation unlocks her veteran spine — 15 recent squad players are aged 28 or older. In possession, a deep-lying midfielder threads play out from the center-backs, freeing Denise O'Sullivan and Marissa Sheva to press fiercely and combine inside central lanes while captain Katie McCabe wreaks havoc down the left wingback corridor. Pairing two complementary strikers (hold-up link play plus runs in behind) makes Ireland extraordinarily dangerous spoilers for Sweden on Matchday 1 in Salvador.",
      },
      {
        slotCode: "H4",
        teamKey: "sweden",
        displayName: "Sweden",
        flagCode: "se",
        headCoach: "Tony Gustavsson",
        tacticalShape: "4-4-2 / 4-2-3-1 / 4-3-3 in transition",
        qualifyingPath: "UEFA Play-Off winners (2–1 aggregate vs Scotland after 3rd in Group A1).",
        availabilityAndForm:
          "A painful generational shift left Gustavsson W5-D3-L6 across his first 14 games in charge. International retirements of defensive pillars Magdalena Eriksson and Linda Sembrant combined with injuries to creative catalyst Kosovare Asllani slowed Sweden's rhythm considerably, pushing them out of Pot 1 just days before the draw.",
        tacticalProfile:
          "Gustavsson has cycled repeatedly between a flat 4-4-2, 4-2-3-1, and 4-3-3 trying to recapture aggressive pressing bite without Asllani's central orchestration. Against compact deep blocks, Swedish buildup occasionally turns slow and overly reliant on crosses and long balls. Still, tournament muscle memory dies hard: with Stina Blackstenius, Evelyn Ijeh, and Felicia Schröder leading an explosive frontline behind 2023 shootout heroine Zećira Mušović, Sweden retain every ounce of psychological edge over the United States.",
      },
    ],
    playersToWatch: [
      {
        name: "Katie McCabe",
        teamName: "Republic of Ireland",
        flagCode: "ie",
        roleAndClub: "Captain / Left Wing-back · Arsenal",
        scoutingNote:
          "Combative, tireless, and deadly from set pieces, McCabe defines Ireland's edge and sets the emotional tone as the Girls in Green attempt to upset Sweden and pressure the USWNT.",
      },
      {
        name: "Stina Blackstenius",
        teamName: "Sweden",
        flagCode: "se",
        roleAndClub: "Striker · Sweden",
        scoutingNote:
          "Blistering runs behind high defensive lines make Blackstenius Sweden's deadliest counter-attacking outlet alongside emerging threats Evelyn Ijeh and Felicia Schröder.",
      },
      {
        name: "Denise O'Sullivan",
        teamName: "Republic of Ireland",
        flagCode: "ie",
        roleAndClub: "Midfielder · Republic of Ireland",
        scoutingNote:
          "Freed by Ward's back-three shield, O'Sullivan's ferocious pressing and crisp central combinations alongside Marissa Sheva give Ireland real midfield bite against heavyweight rivals.",
      },
      {
        name: "Zećira Mušović",
        teamName: "Sweden",
        flagCode: "se",
        roleAndClub: "Goalkeeper · Sweden",
        scoutingNote:
          "Forever etched into USWNT nightmares after her heroic 2023 Round of 16 display, Mušović's command and poise give Sweden vital grounding during a defensive transition era.",
      },
    ],
    marqueeMatchup: {
      matchNumber: 47,
      title: "Sweden vs. United States",
      venueAndDate: "Matchday 3 · Jul 8, 2027 · 21:00 BRT · Estádio Nacional Mané Garrincha, Brasília",
      analysis:
        "Extending the most-played fixture record in FIFA Women's World Cup history to eight meetings (and seven consecutive tournaments), Match #47 brings ghosts of 2023's millimeter-thin VAR penalty shootout directly into Brasília's 72,788-seat bowl. Neither side looks settled yet in late 2026 — making Match #47 both a psychological referendum on Hayes's rebuild and a probable decider for Group H's top seed.",
    },
    advancementVerdict: {
      favoriteNote:
        "Despite 2026 experimentation hiccups, sheer athletic ceiling and depth still make the United States slight favorites to clinch Group H — provided Hayes locks in a coherent midfield before June.",
      runnerUpRace:
        "Match #16 (Republic of Ireland vs. Sweden in Salvador on June 29) looms massive. On recent form Ireland look remarkably sharper, meaning a rusty, Asllani-less Sweden must beware an opening-night shock.",
      darkHorseScenario:
        "If Ireland frustrate Sweden in Salvador and ride McCabe's dead-ball menace deep into São Paulo against the USA, Group H's top-two assumption could shatter completely before Matchday 3.",
      knockoutPathNote:
        "Crossing directly against Group G means zero soft landings: first place takes Brasília (Match #56, Jul 13) likely versus the Netherlands or Mexico, while second travels to Salvador (Match #54, Jul 12) likely colliding with Asian champions Japan.",
    },
    faqs: [
      {
        q: "How many times have the USA and Sweden played at the Women's World Cup?",
        a: "Brazil 2027 will mark their 8th all-time Women's World Cup meeting and 7th consecutive tournament matchup — extending the record for the most-played fixture in competition history.",
      },
      {
        q: "What happened to the USA in 2026 qualification and rankings?",
        a: "After a 2026 featuring four losses — including a shock semi-final upset to Jamaica at the CONCACAF W Championship — the USWNT slipped from #2 to #4 in the December 7, 2026 FIFA rankings.",
      },
      {
        q: "Why are the Republic of Ireland seen as serious dark horses in Group H?",
        a: "Ranked #17 (top of Pot 3), Carla Ward's side kept five clean sheets in seven matches after shifting to a back three, defeated the Netherlands 3–2, and swept Poland 3–0 on aggregate in the playoffs.",
      },
    ],
  },
};

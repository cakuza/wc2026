"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import type { Lang } from "@/lib/i18n";
import type { QuizQuestion } from "@/lib/quiz";
import { QUIZ_I18N } from "@/lib/quizI18n";

// Fisher-Yates shuffle (returns a new array).
function shuffle<T>(input: T[]): T[] {
  const a = [...input];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Shuffle each question’s options. `correct` stays the same string for comparison.
function buildDeck(questions: QuizQuestion[]): QuizQuestion[] {
  return questions.map((q) => ({ ...q, options: shuffle(q.options) }));
}

const QUIZ_TIERS: Record<
  Lang,
  readonly [
    { title: string; sub: string },
    { title: string; sub: string },
    { title: string; sub: string },
    { title: string; sub: string },
    { title: string; sub: string },
  ]
> = {
  en: [
    { title: "World Cup Mastermind", sub: "You know everything about the beautiful game" },
    { title: "Cup Historian", sub: "Impressive football knowledge" },
    { title: "Group Stage Regular", sub: "Solid — with room to grow" },
    { title: "Casual Fan", sub: "You follow the highlights" },
    { title: "First Timer", sub: "Time to explore the tournament archives!" },
  ],
  tr: [
    { title: "Dünya Kupası Dehası", sub: "Turnuva tarihine tamamen hâkimsin" },
    { title: "Kupa Tarihçisi", sub: "Çok etkileyici bir futbol bilgisi" },
    { title: "Grup Aşaması Müdavimi", sub: "Gayet sağlam bir performans" },
    { title: "Turnuva Takipçisi", sub: "Önemli anları kaçırmıyorsun" },
    { title: "Yeni Başlayan", sub: "Turnuva arşivini keşfetme zamanı!" },
  ],
  es: [
    { title: "Maestro del Mundial", sub: "Lo sabes todo sobre la Copa del Mundo" },
    { title: "Historiador Mundialista", sub: "Conocimiento futbolístico impresionante" },
    { title: "Habitual de Fase de Grupos", sub: "Buen nivel con margen para subir" },
    { title: "Aficionado Casual", sub: "Sigues los grandes momentos" },
    { title: "Debutante", sub: "¡Hora de explorar el archivo del Mundial!" },
  ],
  fr: [
    { title: "Maître de la Coupe du Monde", sub: "Vous connaissez tout du tournoi" },
    { title: "Historien du Mondial", sub: "Culture footballistique impressionnante" },
    { title: "Habitué des Poules", sub: "Solide score avec une belle marge" },
    { title: "Supporter Occasionnel", sub: "Vous suivez les grands rendez-vous" },
    { title: "Première Sélection", sub: "Explorez les archives pour progresser !" },
  ],
  de: [
    { title: "WM-Meisterstratege", sub: "Überragendes Weltmeisterschafts-Wissen" },
    { title: "WM-Historiker", sub: "Beeindruckende Fußballkenntnisse" },
    { title: "Gruppenphasen-Stammgast", sub: "Solide Basis mit Luft nach oben" },
    { title: "Gelegenheitsfan", sub: "Die großen Spiele kennst du" },
    { title: "WM-Debütant", sub: "Zeit für einen Blick ins Turnierarchiv!" },
  ],
  pt: [
    { title: "Mestre das Copas", sub: "Você domina a história do Mundial" },
    { title: "Historiador da Copa", sub: "Conhecimento impressionante de futebol" },
    { title: "Presença na Fase de Grupos", sub: "Bom resultado, quase no mata-mata" },
    { title: "Torcedor Casual", sub: "Acompanha os principais jogos" },
    { title: "Estreante", sub: "Hora de explorar o arquivo da Copa!" },
  ],
  ar: [
    { title: "خبير كأس العالم", sub: "معرفة استثنائية بتاريخ البطولة" },
    { title: "مؤرخ المونديال", sub: "ثقافة كروية رائعة" },
    { title: "منافس دور المجموعات", sub: "نتيجة جيدة مع فرصة للتقدم" },
    { title: "متابع للمباريات الكبرى", sub: "تتابع أبرز اللحظات" },
    { title: "بداية المشوار", sub: "استكشف أرشيف البطولة لترفع نتيجتك!" },
  ],
  ja: [
    { title: "W杯マスター", sub: "ワールドカップの歴史を完全制覇" },
    { title: "W杯ヒストリアン", sub: "見事なサッカー知識です" },
    { title: "グループステージ常連", sub: "堅実なスコア！さらに上を目指せます" },
    { title: "カジュアルファン", sub: "名場面をしっかり押さえています" },
    { title: "W杯ルーキー", sub: "大会アーカイブで記録をチェックしよう！" },
  ],
};

function resultTier(score: number, lang: Lang): { emoji: string; title: string; sub: string } {
  const list = QUIZ_TIERS[lang] ?? QUIZ_TIERS.en;
  if (score >= 10) return { emoji: "🏆", ...list[0] };
  if (score >= 8) return { emoji: "⚽", ...list[1] };
  if (score >= 6) return { emoji: "🎯", ...list[2] };
  if (score >= 4) return { emoji: "📺", ...list[3] };
  return { emoji: "🌍", ...list[4] };
}

export function QuizClient() {
  const { t, lang } = useLang();
  const questions = QUIZ_I18N[lang] ?? QUIZ_I18N.en;
  const total = questions.length;
  // Start from the unshuffled deck for a stable SSR/first paint, then shuffle on mount.
  const [deck, setDeck] = useState<QuizQuestion[]>(() => questions.map((q) => ({ ...q })));
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setDeck(buildDeck(questions));
    setIndex(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const question = deck[index];

  function choose(i: number) {
    if (selected !== null) return; // locked once answered
    setSelected(i);
    if (question.options[i] === question.correct) setScore((s) => s + 1);
    setTimeout(() => {
      if (index + 1 >= total) {
        setFinished(true);
      } else {
        setIndex((v) => v + 1);
        setSelected(null);
      }
    }, 1150);
  }

  function restart() {
    setDeck(buildDeck(questions));
    setIndex(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  }

  if (finished) {
    const tier = resultTier(score, lang);
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-line bg-surface p-8 text-center">
        <div className="text-6xl">{tier.emoji}</div>
        <h2 className="mt-4 font-heading text-4xl font-extrabold uppercase tracking-tight text-ink sm:text-5xl">{tier.title}</h2>
        <p className="mt-2 text-base text-muted">{tier.sub}</p>
        <p className="mt-6 font-heading text-2xl font-extrabold text-ink">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-accentText">{t("q_yourScore")}</span>
          <br />
          {score}
          <span className="text-faint">/{total}</span>
        </p>
        <button
          type="button"
          onClick={restart}
          className="mt-7 rounded-lg bg-accent px-6 py-3 font-heading text-sm font-extrabold uppercase tracking-wide text-onAccent transition hover:bg-accent/85"
        >
          {t("q_playAgain")}
        </button>
      </div>
    );
  }

  const progress = t("q_questionOf").replace("{n}", String(index + 1)).replace("{total}", String(total));

  return (
    <div className="mx-auto max-w-xl">
      {/* Progress */}
      <div className="mb-4 flex items-center justify-between">
        <span className="font-heading text-sm font-bold uppercase tracking-wide text-faint">{progress}</span>
        <span className="font-heading text-sm font-bold uppercase tracking-wide text-accentText">
          {t("lbl_pts")}: {score}
        </span>
      </div>
      <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${((index + (selected !== null ? 1 : 0)) / total) * 100}%` }} />
      </div>

      {/* Question */}
      <div className="rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-heading text-2xl font-extrabold leading-tight text-ink">{question.question}</h2>

        <div className="mt-5 grid gap-3">
          {question.options.map((opt, i) => {
            const answered = selected !== null;
            const isCorrect = opt === question.correct;
            const isPicked = i === selected;
            let cls = "border-line bg-canvas text-ink hover:border-accent/60";
            if (answered) {
              if (isCorrect) cls = "border-green-500 bg-green-500/15 text-ink";
              else if (isPicked) cls = "border-red-500 bg-red-500/15 text-ink";
              else cls = "border-line bg-canvas text-faint";
            }
            return (
              <button
                key={`${question.id}-${opt}`}
                type="button"
                onClick={() => choose(i)}
                disabled={answered}
                className={`flex items-center justify-between rounded-lg border px-4 py-3 text-start font-semibold transition ${cls}`}
              >
                <span>{opt}</span>
                {answered && isCorrect ? (
                  <span className="font-heading text-xs font-extrabold uppercase tracking-wide text-green-400">{t("q_correct")}</span>
                ) : answered && isPicked ? (
                  <span className="font-heading text-xs font-extrabold uppercase tracking-wide text-red-400">{t("q_wrong")}</span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

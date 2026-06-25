import { useState, useMemo, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { civilizationsData } from "@/data/civilizations";
import { innovations } from "@/data/innovations";
import { CornerOrnaments } from "@/components/ui/CornerOrnaments";
import { Scroll } from "lucide-react";

// ─── Types ──────────────────────────────────────────────────────────────────

interface Question {
  text: string;
  options: string[];
  correctIndex: number;
  category: "Figures" | "Innovations" | "Lore";
}

type Phase = "intro" | "playing" | "finished";

// ─── Utilities ───────────────────────────────────────────────────────────────

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function toRoman(n: number): string {
  const map: [number, string][] = [
    [10, "X"], [9, "IX"], [8, "VIII"], [7, "VII"], [6, "VI"],
    [5, "V"],  [4, "IV"], [3, "III"],  [2, "II"],  [1, "I"],
  ];
  let result = "";
  let rem = n;
  for (const [val, sym] of map) {
    while (rem >= val) { result += sym; rem -= val; }
  }
  return result;
}

const CIVS = civilizationsData.map((c) => c.name);
const otherCivs = (civ: string) => CIVS.filter((c) => c !== civ);

// ─── Question Generators ─────────────────────────────────────────────────────

function genFigureQuestions(): Question[] {
  const allPeople = civilizationsData.flatMap((civ) =>
    civ.famous_people.map((p) => ({ ...p, civilization: civ.name }))
  );
  const names = allPeople.map((p) => p.name);

  const qs: Question[] = [];

  for (const person of allPeople) {
    // Q1: Which civilization? — person name is explicit in question
    const civOptions = shuffle([person.civilization, ...otherCivs(person.civilization)]);
    qs.push({
      text: `${person.name} was a historical figure of which ancient civilization?`,
      options: civOptions,
      correctIndex: civOptions.indexOf(person.civilization),
      category: "Figures",
    });

    // Q2: Which figure? — civilization name now explicit in question
    const wrongNames = shuffle(names.filter((n) => n !== person.name)).slice(0, 3);
    const nameOptions = shuffle([person.name, ...wrongNames]);
    qs.push({
      text: `In ${person.civilization}, which historical figure held the role of "${person.role}"?`,
      options: nameOptions,
      correctIndex: nameOptions.indexOf(person.name),
      category: "Figures",
    });
  }

  return qs;
}

function genInnovationQuestions(): Question[] {
  const qs: Question[] = [];
  const byCiv = (civ: string) => innovations.filter((i) => i.civilization === civ);

  // Q type A: Given an innovation, which civilization developed it?
  for (const inv of innovations) {
    const civOptions = shuffle([inv.civilization, ...otherCivs(inv.civilization)]);
    qs.push({
      text: `Which ancient civilization is credited with developing "${inv.name}"?`,
      options: civOptions,
      correctIndex: civOptions.indexOf(inv.civilization),
      category: "Innovations",
    });
  }

  // Q type B (reverse): Given a civilization, which innovation belongs to it?
  // Correct = one of that civ's innovations; wrong = one from each other civ
  for (const civ of CIVS) {
    const civInnovations = shuffle(byCiv(civ));
    const wrongPool = CIVS.filter((c) => c !== civ).map(
      (c) => shuffle(byCiv(c))[0].name
    );
    for (const inv of civInnovations.slice(0, 2)) {
      const nameOptions = shuffle([inv.name, ...wrongPool]);
      qs.push({
        text: `Which of these innovations is associated with ${civ}?`,
        options: nameOptions,
        correctIndex: nameOptions.indexOf(inv.name),
        category: "Innovations",
      });
    }
  }

  return qs;
}

function genFAQQuestions(): Question[] {
  const qs: Question[] = [];

  for (const civ of civilizationsData) {
    for (const faq of civ.faqs) {
      // Q: Which civilization's historical record addresses this question?
      const civOptions = shuffle([civ.name, ...otherCivs(civ.name)]);
      qs.push({
        text: `In the historical records of which ancient civilization does the question "${faq.question}" appear?`,
        options: civOptions,
        correctIndex: civOptions.indexOf(civ.name),
        category: "Lore",
      });
    }
  }

  return qs;
}

function generateQuiz(): Question[] {
  const figureQs = shuffle(genFigureQuestions());
  const innovQs = shuffle(genInnovationQuestions());
  const faqQs = shuffle(genFAQQuestions());

  // Pick a balanced spread: ~4 figures, 3 innovations, 3 lore
  const pool = [
    ...figureQs.slice(0, 4),
    ...innovQs.slice(0, 3),
    ...faqQs.slice(0, 3),
  ];

  return shuffle(pool);
}

// ─── Option label: Roman numerals I–IV ───────────────────────────────────────
const LABELS = ["I", "II", "III", "IV"];

// ─── Verdict by score ────────────────────────────────────────────────────────
function verdict(score: number): { title: string; desc: string } {
  if (score === 10) return { title: "Oracle of the Ages", desc: "Perfect mastery. The ancients would be proud." };
  if (score >= 8)  return { title: "Scholar of Antiquity", desc: "Your knowledge spans the ancient world." };
  if (score >= 6)  return { title: "Apprentice Historian", desc: "A worthy foundation — study further." };
  if (score >= 4)  return { title: "Curious Wanderer", desc: "You have glimpsed the archive. Seek more." };
  return            { title: "Novice of the Vault", desc: "The ancients have much left to teach you." };
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function Quiz() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);

  const startQuiz = useCallback(() => {
    const qs = generateQuiz();
    setQuestions(qs);
    setCurrent(0);
    setSelected(null);
    setRevealed(false);
    setScore(0);
    setAnswers(Array(qs.length).fill(null));
    setPhase("playing");
  }, []);

  const handleSelect = useCallback(
    (idx: number) => {
      if (revealed || selected !== null) return;
      setSelected(idx);
      setRevealed(true);
      const correct = idx === questions[current].correctIndex;
      if (correct) setScore((s) => s + 1);
      setAnswers((prev) => {
        const next = [...prev];
        next[current] = idx;
        return next;
      });
    },
    [revealed, selected, questions, current]
  );

  // Auto-advance after 1.4 s
  useEffect(() => {
    if (!revealed) return;
    const t = setTimeout(() => {
      if (current + 1 >= questions.length) {
        setPhase("finished");
      } else {
        setCurrent((c) => c + 1);
        setSelected(null);
        setRevealed(false);
      }
    }, 1400);
    return () => clearTimeout(t);
  }, [revealed, current, questions.length]);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Ambient background */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_30%,rgba(184,134,11,0.06),transparent)] pointer-events-none" />
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-16">
        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <IntroScreen key="intro" onStart={startQuiz} />
          )}
          {phase === "playing" && questions.length > 0 && (
            <QuestionScreen
              key={`q-${current}`}
              question={questions[current]}
              questionNumber={current + 1}
              total={questions.length}
              selected={selected}
              revealed={revealed}
              onSelect={handleSelect}
            />
          )}
          {phase === "finished" && (
            <ResultScreen
              key="result"
              score={score}
              total={questions.length}
              questions={questions}
              answers={answers}
              onRestart={startQuiz}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── Intro Screen ─────────────────────────────────────────────────────────────

function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.7 }}
      className="w-full max-w-xl text-center"
    >
      {/* Temple pediment graphic */}
      <div className="flex items-center justify-center gap-3 mb-8">
        <div className="h-px w-20 bg-gradient-to-r from-transparent to-primary/40" />
        <Scroll className="w-7 h-7 text-primary/60" />
        <div className="h-px w-20 bg-gradient-to-l from-transparent to-primary/40" />
      </div>

      <p className="text-[10px] font-serif text-primary/50 tracking-[0.5em] uppercase mb-5">
        TimeVault — Sacred Trial
      </p>

      {/* Parchment panel */}
      <div className="relative border border-primary/25 bg-card/30 p-10 mx-4 manuscript-border">
        <CornerOrnaments size="md" opacity="opacity-40" />

        <h1 className="text-4xl sm:text-5xl font-serif text-primary uppercase tracking-[0.2em] mb-3 drop-shadow-[0_0_20px_rgba(184,134,11,0.2)]">
          The Oracle's Trial
        </h1>

        <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent mx-auto my-5" />

        <p className="font-serif italic text-muted-foreground text-sm leading-relaxed mb-8">
          Ancient knowledge guards this vault. Prove your mastery across civilizations, legends, and innovations to gain passage.
        </p>

        {/* Trial details */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { value: "X", label: "Questions" },
            { value: "IV", label: "Choices each" },
            { value: "∞", label: "Attempts" },
          ].map(({ value, label }) => (
            <div key={label} className="border border-primary/15 py-3 px-2">
              <div className="text-2xl font-serif text-primary">{value}</div>
              <div className="text-[9px] font-serif text-muted-foreground tracking-[0.3em] uppercase mt-1">{label}</div>
            </div>
          ))}
        </div>

        <button
          onClick={onStart}
          className="w-full border border-primary/40 bg-primary/10 hover:bg-primary/20 text-primary font-serif tracking-[0.3em] uppercase text-sm py-4 transition-all duration-400 hover:shadow-[0_0_24px_rgba(184,134,11,0.2)]"
          data-testid="button-start-quiz"
        >
          Begin the Trial
        </button>
      </div>

      <p className="text-[10px] font-serif text-muted-foreground tracking-widest mt-6 italic opacity-50">
        Questions drawn from Figures · Innovations · Lore
      </p>
    </motion.div>
  );
}

// ─── Question Screen ──────────────────────────────────────────────────────────

function QuestionScreen({
  question,
  questionNumber,
  total,
  selected,
  revealed,
  onSelect,
}: {
  question: Question;
  questionNumber: number;
  total: number;
  selected: number | null;
  revealed: boolean;
  onSelect: (i: number) => void;
}) {
  const categoryColors: Record<string, string> = {
    Figures: "text-amber-400/70 border-amber-700/30 bg-amber-950/30",
    Innovations: "text-sky-400/70 border-sky-700/30 bg-sky-950/30",
    Lore: "text-primary/70 border-primary/20 bg-card/30",
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.45 }}
      className="w-full max-w-2xl"
    >
      {/* Progress row */}
      <div className="flex items-center justify-between mb-6 px-1">
        <div className="flex gap-1.5">
          {Array.from({ length: total }).map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rotate-45 transition-all duration-500 ${
                i < questionNumber - 1
                  ? "bg-primary/70"
                  : i === questionNumber - 1
                  ? "bg-primary scale-125"
                  : "bg-card-border/40"
              }`}
            />
          ))}
        </div>
        <span className="text-xs font-serif text-muted-foreground tracking-[0.2em]">
          {toRoman(questionNumber)} of {toRoman(total)}
        </span>
      </div>

      {/* Question card — stone tablet style */}
      <div className="relative border border-primary/20 bg-gradient-to-b from-card/50 to-card/20 p-8 sm:p-10 manuscript-border">
        <CornerOrnaments size="sm" opacity="opacity-30" />

        {/* Category badge */}
        <div className="mb-5">
          <span className={`text-[9px] font-serif tracking-[0.4em] uppercase border px-3 py-1 ${categoryColors[question.category]}`}>
            {question.category}
          </span>
        </div>

        {/* Question number watermark */}
        <div className="absolute top-4 right-6 text-6xl font-serif text-primary/[0.04] select-none pointer-events-none leading-none" aria-hidden>
          {toRoman(questionNumber)}
        </div>

        {/* Question text */}
        <h2 className="text-lg sm:text-xl font-serif text-foreground/90 leading-relaxed mb-8 tracking-wide">
          {question.text}
        </h2>

        <div className="w-full h-px bg-gradient-to-r from-primary/20 via-primary/10 to-transparent mb-8" />

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {question.options.map((opt, i) => {
            const isSelected = selected === i;
            const isCorrect = i === question.correctIndex;
            let stateClass = "border-primary/15 bg-card/20 hover:border-primary/40 hover:bg-primary/5 cursor-pointer";

            if (revealed) {
              if (isCorrect) {
                stateClass = "border-primary/60 bg-primary/10 text-primary cursor-default";
              } else if (isSelected && !isCorrect) {
                stateClass = "border-red-700/50 bg-red-950/20 text-red-400/80 cursor-default";
              } else {
                stateClass = "border-card-border/20 bg-card/10 opacity-40 cursor-default";
              }
            }

            return (
              <button
                key={i}
                onClick={() => onSelect(i)}
                disabled={revealed}
                className={`relative text-left border transition-all duration-300 p-4 group ${stateClass}`}
                data-testid={`option-${i}`}
              >
                {/* Roman numeral label */}
                <div className={`text-[10px] font-serif tracking-[0.3em] uppercase mb-2 ${
                  revealed && isCorrect ? "text-primary/80" : "text-muted-foreground/50"
                }`}>
                  {LABELS[i]}
                </div>
                <div className="font-serif text-sm leading-snug">{opt}</div>

                {/* Correct checkmark */}
                {revealed && isCorrect && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute top-3 right-3 text-primary text-xs font-serif"
                  >
                    ✦
                  </motion.div>
                )}
                {/* Wrong marker */}
                {revealed && isSelected && !isCorrect && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute top-3 right-3 text-red-500/70 text-xs font-serif"
                  >
                    ✕
                  </motion.div>
                )}
              </button>
            );
          })}
        </div>

        {/* Advancing indicator */}
        {revealed && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, ease: "linear" }}
            className="absolute bottom-0 left-0 h-[2px] bg-primary/40 origin-left"
            style={{ width: "100%" }}
          />
        )}
      </div>
    </motion.div>
  );
}

// ─── Result Screen ────────────────────────────────────────────────────────────

function ResultScreen({
  score,
  total,
  questions,
  answers,
  onRestart,
}: {
  score: number;
  total: number;
  questions: Question[];
  answers: (number | null)[];
  onRestart: () => void;
}) {
  const { title, desc } = verdict(score);
  const pct = Math.round((score / total) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="w-full max-w-2xl"
    >
      {/* Verdict panel */}
      <div className="relative border border-primary/25 bg-card/30 p-8 sm:p-10 mb-6 manuscript-border text-center">
        <CornerOrnaments size="md" opacity="opacity-35" />

        <p className="text-[10px] font-serif text-primary/40 tracking-[0.5em] uppercase mb-4">Trial Complete</p>

        {/* Score in large Roman numerals */}
        <div className="text-6xl sm:text-7xl font-serif text-primary drop-shadow-[0_0_30px_rgba(184,134,11,0.3)] mb-2 tracking-widest">
          {toRoman(score)}
        </div>
        <div className="text-xs font-serif text-muted-foreground tracking-[0.3em] mb-6">
          {score} of {total} correct · {pct}%
        </div>

        <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent mx-auto mb-6" />

        <h2 className="text-2xl sm:text-3xl font-serif text-primary uppercase tracking-[0.2em] mb-3">{title}</h2>
        <p className="font-serif italic text-muted-foreground text-sm">{desc}</p>

        {/* Score bar */}
        <div className="mt-8 w-full h-1 bg-card-border/30 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-full bg-gradient-to-r from-primary/60 to-primary"
          />
        </div>

        <button
          onClick={onRestart}
          className="mt-8 w-full border border-primary/40 bg-primary/10 hover:bg-primary/20 text-primary font-serif tracking-[0.3em] uppercase text-sm py-4 transition-all duration-400 hover:shadow-[0_0_24px_rgba(184,134,11,0.2)]"
          data-testid="button-restart-quiz"
        >
          Face the Oracle Again
        </button>
      </div>

      {/* Answer review */}
      <div className="border border-card-border/30 bg-card/20">
        <div className="px-6 py-4 border-b border-card-border/20">
          <h3 className="font-serif text-sm text-primary tracking-[0.2em] uppercase">Review of Answers</h3>
        </div>
        <div className="divide-y divide-card-border/15">
          {questions.map((q, i) => {
            const userAns = answers[i];
            const correct = userAns === q.correctIndex;
            return (
              <div key={i} className="px-6 py-4 flex gap-4 items-start">
                <div className={`shrink-0 text-xs font-serif mt-0.5 ${correct ? "text-primary" : "text-red-500/70"}`}>
                  {correct ? "✦" : "✕"}
                </div>
                <div className="flex-grow min-w-0">
                  <p className="font-serif text-xs text-foreground/75 leading-relaxed mb-1 line-clamp-2">{q.text}</p>
                  <p className="text-[10px] font-serif text-primary/60 tracking-wide">
                    {q.options[q.correctIndex]}
                  </p>
                  {!correct && userAns !== null && (
                    <p className="text-[10px] font-serif text-red-500/50 tracking-wide line-through">
                      {q.options[userAns]}
                    </p>
                  )}
                </div>
                <div className="shrink-0 text-[9px] font-serif text-muted-foreground tracking-wider">
                  {toRoman(i + 1)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

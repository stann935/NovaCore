import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  QUIZ_QUESTIONS, 
  HIDDEN_STRENGTHS, 
  HiddenStrength 
} from "../data/strengthsData";
import { 
  Compass, 
  Eye, 
  UserRoundCheck, 
  Sparkles, 
  RotateCcw, 
  ArrowRight, 
  Brain,
  Award,
  BookOpen
} from "lucide-react";

interface SelfQuizProps {
  onSelectStrength: (id: string | null) => void;
  onNavigateToTab: (tab: "intro" | "strengths" | "assessment" | "journal") => void;
}

const iconMap: Record<string, any> = {
  UserRoundCheck,
  Eye,
  Compass,
  Sparkles
};

export default function SelfQuiz({ onSelectStrength, onNavigateToTab }: SelfQuizProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({}); // questionId -> strengthId
  const [showResult, setShowResult] = useState<boolean>(false);
  const [dominantStrength, setDominantStrength] = useState<HiddenStrength | null>(null);
  const [strengthCounts, setStrengthCounts] = useState<Record<string, number>>({});

  // Reset Assessment State
  const handleReset = () => {
    setCurrentIndex(0);
    setAnswers({});
    setShowResult(false);
    setDominantStrength(null);
    setStrengthCounts({});
    try {
      localStorage.removeItem("sanctuary_quiz_answers");
    } catch {}
  };

  // Select an option
  const handleSelectOption = (strengthId: string) => {
    const q = QUIZ_QUESTIONS[currentIndex];
    const newAnswers = { ...answers, [q.id]: strengthId };
    setAnswers(newAnswers);

    // Save progressively
    try {
      localStorage.setItem("sanctuary_quiz_answers", JSON.stringify(newAnswers));
    } catch {}

    // Auto proceed or finish
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentIndex(currentIndex + 1);
      }, 350);
    } else {
      setTimeout(() => {
        calculateResults(newAnswers);
      }, 400);
    }
  };

  // Back button
  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // Calculate scores
  const calculateResults = (finalAnswers: Record<string, string>) => {
    const counts: Record<string, number> = {
      "self-awareness": 0,
      "observant": 0,
      "independence": 0,
      "perspective": 0
    };

    Object.values(finalAnswers).forEach((strengthId) => {
      if (counts[strengthId] !== undefined) {
        counts[strengthId] += 1;
      }
    });

    setStrengthCounts(counts);

    // Find highest count. If tie, prefer the one with highest weight or fallback
    let maxId = "self-awareness";
    let maxCount = -1;

    Object.entries(counts).forEach(([id, count]) => {
      if (count > maxCount) {
        maxCount = count;
        maxId = id;
      }
    });

    const dominant = HIDDEN_STRENGTHS.find((s) => s.id === maxId) || HIDDEN_STRENGTHS[0];
    setDominantStrength(dominant);
    setShowResult(true);

    // Update the parent callback for immediate strength highlight if they view the explorer tab
    onSelectStrength(dominant.id);

    // Persist scores
    try {
      const savedScores = {
        "self-awareness": counts["self-awareness"] * 2,
        "observant": counts["observant"] * 2,
        "independence": counts["independence"] * 2,
        "perspective": counts["perspective"] * 2
      };
      localStorage.setItem("sanctuary_strength_scores", JSON.stringify(savedScores));
    } catch {}
  };

  // Load saved state on mount
  useEffect(() => {
    try {
      const savedQuiz = localStorage.getItem("sanctuary_quiz_answers");
      if (savedQuiz) {
        const parsed = JSON.parse(savedQuiz);
        setAnswers(parsed);
        const answeredLength = Object.keys(parsed).length;
        if (answeredLength === QUIZ_QUESTIONS.length) {
          calculateResults(parsed);
        } else {
          setCurrentIndex(answeredLength);
        }
      }
    } catch {}
  }, []);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];

  return (
    <div className="max-w-3xl mx-auto px-4 py-4 space-y-8 min-h-[450px]">
      <AnimatePresence mode="wait">
        {!showResult ? (
          /* Active Quiz Question Window */
          <motion.div
            key={`question-${currentIndex}`}
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -10 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl bg-slate-900 border border-slate-800 p-6 md:p-8 space-y-6 shadow-xl relative overflow-hidden"
          >
            {/* Top glowing ambient dot */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

            {/* Stepper info */}
            <div className="flex justify-between items-center text-xs font-mono text-slate-500 pb-3 border-b border-slate-800/60">
              <span className="flex items-center gap-1.5 uppercase font-medium tracking-wider text-slate-400">
                <Brain className="h-3.5 w-3.5 text-indigo-400" />
                Introspection Alignment Check
              </span>
              <span>
                Question {currentIndex + 1} of {QUIZ_QUESTIONS.length}
              </span>
            </div>

            {/* Visual Progress Bar */}
            <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-500 h-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
              />
            </div>

            {/* Question Text */}
            <div className="py-2">
              <h2 className="text-xl md:text-2xl font-serif font-medium text-slate-100 leading-relaxed">
                {currentQuestion.text}
              </h2>
            </div>

            {/* Answer Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((opt, optIdx) => {
                const Icon = iconMap[opt.icon];
                return (
                  <button
                    key={`${currentQuestion.id}-${optIdx}`}
                    onClick={() => handleSelectOption(opt.strengthId)}
                    id={`opt-${currentQuestion.id}-${optIdx}`}
                    className="w-full text-left p-4 rounded-xl bg-slate-950/40 hover:bg-slate-950 border border-slate-800 hover:border-indigo-500/40 transition-all cursor-pointer flex gap-4 items-center group relative active:scale-99"
                  >
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-850 text-slate-500 group-hover:text-indigo-400 group-hover:bg-indigo-500/5 transition-colors shrink-0">
                      {Icon && <Icon className="h-4 w-4" />}
                    </div>
                    <span className="text-sm text-slate-300 group-hover:text-slate-100 font-sans transition-colors leading-relaxed">
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Navigation Buttons bottom */}
            <div className="flex justify-between items-center pt-2">
              <button
                onClick={handleBack}
                disabled={currentIndex === 0}
                id="btn-quiz-back"
                className={`text-xs font-mono font-medium tracking-wider uppercase flex items-center gap-1.5 transition-colors ${
                  currentIndex === 0 
                  ? "text-slate-600 cursor-not-allowed" 
                  : "text-slate-400 hover:text-slate-200 cursor-pointer"
                }`}
              >
                ← Back
              </button>

              <span className="text-[10px] text-slate-500 font-mono tracking-wider italic">
                Choose the answer that feels most natural to you.
              </span>
            </div>
          </motion.div>
        ) : (
          /* Quiz Results Window */
          <motion.div
            key="quiz-results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl bg-slate-900 border border-slate-800 p-6 md:p-10 space-y-8 shadow-2xl relative overflow-hidden"
          >
            {/* Soft decorative background circles */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-500/10 rounded-full glow-blob" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-emerald-500/10 rounded-full glow-blob" />

            <div className="text-center space-y-2 relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-indigo-400 text-xs font-mono font-semibold uppercase tracking-wider">
                <Award className="h-4 w-4" />
                Discovery Profile Complete
              </div>
              <h2 className="text-3xl font-serif text-slate-100 font-semibold tracking-tight">
                Your Dominant Psychological Gift
              </h2>
              <p className="text-sm text-slate-400 max-w-lg mx-auto">
                Based on your introspective responses, your mind thrives in a rare frequency of human awareness.
              </p>
            </div>

            {/* Core Dominant Kraft Presentation */}
            {dominantStrength && (
              <div className="p-6 md:p-8 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-6 relative z-10">
                <div className="flex items-center gap-4 border-b border-slate-850 pb-5">
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {iconMap[dominantStrength.iconName] && (
                      (() => {
                        const CoreIcon = iconMap[dominantStrength.iconName];
                        return <CoreIcon className="h-7 w-7" />;
                      })()
                    )}
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block font-bold">
                      Dominant Strength:
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-slate-100">
                      {dominantStrength.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                    {dominantStrength.extendedInsight}
                  </p>

                  <p className="text-xs text-slate-400 leading-relaxed font-sans bg-slate-900/50 p-4 border-l-2 border-indigo-500 rounded-r-lg italic">
                    "{dominantStrength.reflectivePrompt}"
                  </p>
                </div>
              </div>
            )}

            {/* Strength Distribution Breakdown Bars */}
            <div className="space-y-4 relative z-10">
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                Your Introspection Alignment Map
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {HIDDEN_STRENGTHS.map((strength) => {
                  const count = strengthCounts[strength.id] || 0;
                  const pct = (count / QUIZ_QUESTIONS.length) * 100;
                  const Icon = iconMap[strength.iconName];

                  return (
                    <div 
                      key={strength.id}
                      className={`p-4 rounded-xl bg bg-slate-950/30 border space-y-2 transition-all ${
                        dominantStrength?.id === strength.id 
                          ? "border-indigo-500/30 bg-indigo-500/[0.01]" 
                          : "border-slate-800/60"
                      }`}
                    >
                      <div className="flex justify-between items-center text-xs">
                        <span className="flex items-center gap-2 font-serif text-slate-200 font-medium">
                          {Icon && <Icon className="h-4 w-4 text-indigo-400 shrink-0" />}
                          {strength.title}
                        </span>
                        <span className="font-mono text-slate-400">{Math.round(pct)}%</span>
                      </div>

                      {/* Bar indicator */}
                      <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-1000 ${
                            dominantStrength?.id === strength.id ? "bg-indigo-500" : "bg-slate-700"
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick CTAs based on results */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 relative z-10 border-t border-slate-850">
              <button
                onClick={() => onNavigateToTab("strengths")}
                id="btn-quiz-gopower"
                className="flex-1 py-3 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-slate-100 font-medium text-sm transition-all flex items-center justify-center gap-2 cursor-pointer border-t border-indigo-400/30"
              >
                <BookOpen className="h-4 w-4" />
                Explore Psychological Guide
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => onNavigateToTab("journal")}
                id="btn-quiz-gojournal"
                className="flex-1 py-3 px-4 rounded-lg bg-slate-800 hover:bg-slate-755 text-slate-200 font-medium text-sm transition-all border border-slate-700 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-indigo-400" />
                Write Your Reflection
              </button>

              <button
                onClick={handleReset}
                id="btn-quiz-reset"
                className="py-3 px-4 rounded-lg bg-slate-950/40 hover:bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                title="Retake Alignment Check"
              >
                <RotateCcw className="h-4 w-4" />
                <span className="sm:hidden lg:inline text-xs font-mono">Retake</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  UserRoundCheck, 
  Eye, 
  Compass, 
  Sparkles, 
  PenLine, 
  CheckCircle2, 
  ArrowRight,
  Info
} from "lucide-react";
import { HIDDEN_STRENGTHS, HiddenStrength } from "../data/strengthsData";

interface StrengthsExplorerProps {
  onSendToJournal: (prompt: string, strengthTitle: string) => void;
  selectedStrengthId: string | null;
  onSelectStrength: (id: string | null) => void;
}

// Map string icon names to Lucide icons
const iconMap: Record<string, any> = {
  UserRoundCheck,
  Eye,
  Compass,
  Sparkles
};

export default function StrengthsExplorer({ 
  onSendToJournal, 
  selectedStrengthId, 
  onSelectStrength 
}: StrengthsExplorerProps) {
  const [activeId, setActiveId] = useState<string>(selectedStrengthId || HIDDEN_STRENGTHS[0].id);
  const [sliderScores, setSliderScores] = useState<Record<string, number>>(() => {
    // Try to load any previously saved self-assessment scores
    try {
      const saved = localStorage.getItem("sanctuary_strength_scores");
      return saved ? JSON.parse(saved) : { "self-awareness": 5, "observant": 5, "independence": 5, "perspective": 5 };
    } catch {
      return { "self-awareness": 5, "observant": 5, "independence": 5, "perspective": 5 };
    }
  });

  const activeStrength = HIDDEN_STRENGTHS.find(s => s.id === activeId) || HIDDEN_STRENGTHS[0];

  const selectStrengthLocal = (id: string) => {
    setActiveId(id);
    onSelectStrength(id);
  };

  const handleSliderChange = (strengthId: string, val: number) => {
    const updated = { ...sliderScores, [strengthId]: val };
    setSliderScores(updated);
    try {
      localStorage.setItem("sanctuary_strength_scores", JSON.stringify(updated));
    } catch (e) {
      console.error("Storage error:", e);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      {/* Sidebar Selector for 4 Strengths */}
      <div className="lg:col-span-4 space-y-3">
        <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest px-2 mb-2">
          Your Hidden Powers
        </h3>
        <div className="space-y-2">
          {HIDDEN_STRENGTHS.map((strength) => {
            const Icon = iconMap[strength.iconName];
            const isActive = strength.id === activeId;
            const score = sliderScores[strength.id] || 5;

            return (
              <button
                key={strength.id}
                onClick={() => selectStrengthLocal(strength.id)}
                id={`btn-select-${strength.id}`}
                className={`w-full text-left p-4 rounded-xl border transition-all relative overflow-hidden group flex items-start justify-between cursor-pointer ${
                  isActive 
                    ? "bg-slate-900 border-indigo-500/50 shadow-lg text-slate-100" 
                    : "bg-slate-900/40 border-slate-800/80 hover:bg-slate-900/60 hover:border-slate-750 text-slate-400"
                }`}
              >
                {/* Accent side glow for active state */}
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />
                )}

                <div className="flex gap-4">
                  <div className={`p-2 rounded-lg ${isActive ? "bg-indigo-500/10 text-indigo-400" : "bg-slate-950/40 text-slate-500 group-hover:text-slate-300"} transition-colors`}>
                    {Icon && <Icon className="h-5 w-5" />}
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-widest uppercase block text-slate-500 font-medium">
                      Strength {strength.number}
                    </span>
                    <h4 className="font-serif font-semibold text-slate-200 text-sm">
                      {strength.title}
                    </h4>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Resonance</span>
                  <span className="text-xs font-mono font-bold text-indigo-400">{score * 10}%</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Global summary badge */}
        <div className="p-4 rounded-xl bg-indigo-505/5 border border-indigo-500/10 text-center space-y-1">
          <p className="text-xs text-slate-400">
            Acknowledge your differences. They are blueprints of rare, powerful human gifts.
          </p>
        </div>
      </div>

      {/* Main Content Detail Pane */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStrength.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl bg-slate-900 border border-slate-800 p-6 md:p-8 space-y-8 shadow-xl"
          >
            {/* Header section with big numbers and titles */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-5">
              <div className="space-y-1">
                <span className="text-xs font-mono tracking-widest text-indigo-400 font-bold uppercase">
                  STRENGTH {activeStrength.number}
                </span>
                <h2 className="text-2xl md:text-3xl font-serif font-semibold text-slate-100">
                  {activeStrength.title}
                </h2>
                <p className="text-sm text-slate-400">
                  {activeStrength.subtitle}
                </p>
              </div>

              <div className="h-12 w-12 rounded-xl bg-indigo-500/5 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                {iconMap[activeStrength.iconName] && (
                  (() => {
                    const CurrentIcon = iconMap[activeStrength.iconName];
                    return <CurrentIcon className="h-6 w-6" />;
                  })()
                )}
              </div>
            </div>

            {/* In Depth Insight Body */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                Deep Psychology
              </h4>
              <p className="text-slate-300 leading-relaxed font-sans text-sm md:text-base">
                {activeStrength.extendedInsight}
              </p>
            </div>

            {/* Custom Interactive resonance Slider */}
            <div className="p-5 rounded-xl bg-slate-950/40 border border-slate-800/80 space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-indigo-400" />
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-300">
                    How strongly does this describe you?
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-indigo-400">
                  {sliderScores[activeStrength.id] * 10}% Resonance
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={sliderScores[activeStrength.id]}
                onChange={(e) => handleSliderChange(activeStrength.id, parseInt(e.target.value))}
                id={`slider-resonance-${activeStrength.id}`}
                className="w-full accent-indigo-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>Rarely feel it</span>
                <span>Sometimes feel it</span>
                <span>It defines me</span>
              </div>
            </div>

            {/* Comparative Scenario Case */}
            <div className="space-y-4 border-t border-slate-800/60 pt-6">
              <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Info className="h-4 w-4 text-indigo-400" />
                Case Study: The Difference in Practice
              </h4>

              <div className="space-y-3">
                <div className="p-4 rounded-lg bg-slate-950/20 border border-slate-800/30">
                  <p className="text-xs font-mono text-slate-400 mb-1 font-semibold">THE SCENARIO</p>
                  <p className="text-xs md:text-sm text-slate-300 font-sans italic">
                    "{activeStrength.exampleScenario.situation}"
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-slate-950/30 border border-red-500/10">
                    <p className="text-[10px] font-mono text-red-400 tracking-wider uppercase mb-1 font-bold">Standard Reaction</p>
                    <p className="text-xs text-slate-400 font-sans leading-relaxed">
                      {activeStrength.exampleScenario.commonReaction}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-950/60 border border-emerald-500/20">
                    <p className="text-[10px] font-mono text-emerald-400 tracking-wider uppercase mb-1 font-bold">Your Rare Strength Reaction</p>
                    <p className="text-xs text-slate-300 font-sans leading-relaxed">
                      {activeStrength.exampleScenario.uniquelyAwareReaction}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions they ask section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-800/60 pt-6">
              <div className="space-y-3">
                <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                  Questions Your Subconscious Asks
                </h4>
                <div className="space-y-2">
                  {activeStrength.questionsToAsk.map((q, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs md:text-sm text-slate-300">
                      <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0" />
                      <span className="italic">"{q}"</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 p-4 rounded-xl bg-indigo-500/[0.02] border border-indigo-500/5">
                <h4 className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                  Psychology Spotlight
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  {activeStrength.psychologicalInsight}
                </p>
              </div>
            </div>

            {/* Guided Prompt Action */}
            <div className="p-5 rounded-xl bg-indigo-950/20 border border-indigo-800/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="space-y-1 max-w-md">
                <h5 className="text-sm font-serif font-semibold text-slate-200">
                  Reflective Prompt
                </h5>
                <p className="text-xs text-slate-400 font-sans leading-relaxed italic">
                  "{activeStrength.reflectivePrompt}"
                </p>
              </div>

              <button
                onClick={() => onSendToJournal(activeStrength.reflectivePrompt, activeStrength.title)}
                id={`btn-write-prompt-${activeStrength.id}`}
                className="px-4 py-2 bg-indigo-600/90 hover:bg-indigo-600 text-slate-100 rounded-lg text-xs font-medium font-sans flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap active:scale-95"
              >
                <PenLine className="h-3.5 w-3.5" />
                Write in Journal
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>

    </div>
  );
}

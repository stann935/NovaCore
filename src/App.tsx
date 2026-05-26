import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, 
  Compass, 
  Brain, 
  BookHeart, 
  Lock,
  ChevronRight,
  UserRoundCheck,
  Award
} from "lucide-react";

import { AppState } from "./types";
import SanctuaryHome from "./components/SanctuaryHome";
import StrengthsExplorer from "./components/StrengthsExplorer";
import SelfQuiz from "./components/SelfQuiz";
import ReflectiveJournal from "./components/ReflectiveJournal";

export default function App() {
  const [tab, setTab] = useState<"intro" | "strengths" | "assessment" | "journal">("intro");
  const [selectedStrengthId, setSelectedStrengthId] = useState<string | null>(null);
  
  // Presets from Strength Explorer -> Journal Trigger
  const [journalPromptPreset, setJournalPromptPreset] = useState<string | null>(null);
  const [journalStrengthPreset, setJournalStrengthPreset] = useState<string | null>(null);

  // When clicking 'Write in Journal' from a strength detail card:
  const handleSendToJournal = (prompt: string, strengthTitle: string) => {
    setJournalPromptPreset(prompt);
    setJournalStrengthPreset(strengthTitle);
    setTab("journal");
  };

  const handleClearPresets = () => {
    setJournalPromptPreset(null);
    setJournalStrengthPreset(null);
  };

  const handleSelectStrengthFromQuiz = (id: string | null) => {
    setSelectedStrengthId(id);
  };

  // Synchronize dynamic active screen scrolling/resets
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [tab]);

  return (
    <div className="min-h-screen bg-[#0d1017] text-slate-100 flex flex-col justify-between relative overflow-hidden font-sans">
      
      {/* Introspection Glow Backdrops (Therapeutic Ambient Art) */}
      <div className="absolute top-[10%] left-[5%] w-72 h-72 rounded-full bg-indigo-500/5 glow-blob pointer-events-none" />
      <div className="absolute top-[50%] right-[10%] w-80 h-80 rounded-full bg-emerald-500/5 glow-blob pointer-events-none" />
      <div className="absolute bottom-[10%] left-[25%] w-96 h-96 rounded-full bg-purple-500/3 glow-blob pointer-events-none" />

      {/* Primary Header section */}
      <header className="border-b border-slate-900 bg-[#0d1017]/80 backdrop-blur-md sticky top-0 z-40 w-full transition-all">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <button 
            onClick={() => setTab("intro")}
            id="btn-header-home"
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
              <Heart className="h-4.5 w-4.5" />
            </div>
            <div className="text-left">
              <span className="font-serif font-bold text-base tracking-tight text-slate-200 group-hover:text-slate-100 transition-colors">
                The Inner Sanctuary
              </span>
              <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-wider">
                Discovery Guide
              </span>
            </div>
          </button>

          {/* Quiet indicator - No clutter, just clean & graceful */}
          <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-slate-500">
            <span className="flex items-center gap-1">
              <Lock className="h-3 w-3 text-emerald-400" />
              Secure Offline Space
            </span>
          </div>
        </div>
      </header>

      {/* Navigation Dock (Cozy top or sub navigation tabs) */}
      <div className="w-full bg-[#0d1017] border-b border-slate-900 relative z-30">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <nav className="flex items-center justify-between p-1 bg-slate-950/60 border border-slate-900 rounded-xl max-w-2xl mx-auto shadow-inner">
            <button
              onClick={() => setTab("intro")}
              id="nav-tab-intro"
              className={`flex-1 py-2 text-center text-xs font-medium rounded-lg transition-all cursor-pointer ${
                tab === "intro" 
                  ? "bg-slate-900 text-indigo-300 font-semibold shadow-md" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Introspection Home
            </button>

            <button
              onClick={() => setTab("strengths")}
              id="nav-tab-strengths"
              className={`flex-1 py-2 text-center text-xs font-medium rounded-lg transition-all cursor-pointer ${
                tab === "strengths" 
                  ? "bg-slate-900 text-indigo-300 font-semibold shadow-md" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Four Key Strengths
            </button>

            <button
              onClick={() => setTab("assessment")}
              id="nav-tab-assessment"
              className={`flex-1 py-2 text-center text-xs font-medium rounded-lg transition-all cursor-pointer ${
                tab === "assessment" 
                  ? "bg-slate-900 text-indigo-300 font-semibold shadow-md" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Discovery Alignment Checklist
            </button>

            <button
              onClick={() => setTab("journal")}
              id="nav-tab-journal"
              className={`flex-1 py-2 text-center text-xs font-medium rounded-lg transition-all cursor-pointer ${
                tab === "journal" 
                  ? "bg-slate-900 text-indigo-300 font-semibold shadow-md" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Reflection Log
            </button>
          </nav>
        </div>
      </div>

      {/* Main Introspective Sanctuary Stage */}
      <main className="flex-1 w-full flex flex-col justify-start relative z-20 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="w-full"
          >
            {tab === "intro" && (
              <SanctuaryHome 
                onStartJourney={(targetTab) => setTab(targetTab)} 
              />
            )}

            {tab === "strengths" && (
              <StrengthsExplorer 
                selectedStrengthId={selectedStrengthId}
                onSelectStrength={setSelectedStrengthId}
                onSendToJournal={handleSendToJournal}
              />
            )}

            {tab === "assessment" && (
              <SelfQuiz 
                onSelectStrength={handleSelectStrengthFromQuiz}
                onNavigateToTab={(targetTab) => setTab(targetTab)}
              />
            )}

            {tab === "journal" && (
              <ReflectiveJournal 
                initialPromptPreset={journalPromptPreset}
                initialStrengthTitlePreset={journalStrengthPreset}
                onClearPresets={handleClearPresets}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Therapeutic, clean footer */}
      <footer className="w-full border-t border-slate-950 bg-[#0a0c12]/80 backdrop-blur-md py-6 mt-12 relative z-20">
        <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <div className="space-y-1">
            <p className="text-xs text-slate-500 font-mono">
              THE INNER SANCTUARY &copy; 2026 &mdash; SECURED OFFLINE ON YOUR DEVICE
            </p>
            <p className="text-[10px] text-slate-600 font-sans max-w-md">
              A cozy psychological sanctuary celebrating cognitive differences. Everything you write is stored locally on your own browser and never uploaded anywhere.
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setTab("intro")}
              id="footer-nav-home"
              className="text-xs text-slate-500 hover:text-slate-350 cursor-pointer text-left"
            >
              Reading Guide
            </button>
            <span className="text-slate-700">|</span>
            <button
              onClick={() => setTab("assessment")}
              id="footer-nav-test"
              className="text-xs text-slate-500 hover:text-slate-350 cursor-pointer text-left"
            >
              Strength Mapping
            </button>
            <span className="text-slate-700">|</span>
            <button
              onClick={() => setTab("journal")}
              id="footer-nav-journal"
              className="text-xs text-slate-500 hover:text-slate-350 cursor-pointer text-left"
            >
              Introspective Journal
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}

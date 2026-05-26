import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, 
  Trash2, 
  Copy, 
  Check, 
  Lock, 
  BookHeart, 
  PenSquare, 
  Calendar,
  Sparkles,
  Info
} from "lucide-react";
import { ReflectionJournalEntry } from "../data/strengthsData";

interface ReflectiveJournalProps {
  initialPromptPreset: string | null;
  initialStrengthTitlePreset: string | null;
  onClearPresets: () => void;
}

const PRESET_PROMPTS = [
  "Have you ever felt different from others? And which of these strengths describes you the most?",
  "Who do I genuinely want to become once I stop focusing on fitting into other people's expectations?",
  "What is a tiny, hidden detail I observed in someone's tone or expression today that everyone else missed?",
  "How has my comfort with solitude helped me make choices aligned with my true, authentic values?",
  "Write about a moment where you paused, questioned high reactivity inside yourself, and learned something deep."
];

const EMOTIONS = [
  { label: "Reflective", color: "bg-indigo-400 text-slate-950", border: "border-indigo-400" },
  { label: "Lonely", color: "bg-purple-400 text-slate-950", border: "border-purple-400" },
  { label: "Independent", color: "bg-amber-400 text-slate-950", border: "border-amber-400" },
  { label: "Peaceful", color: "bg-emerald-400 text-slate-950", border: "border-emerald-400" },
  { label: "Inspired", color: "bg-pink-400 text-slate-950", border: "border-pink-400" }
];

export default function ReflectiveJournal({ 
  initialPromptPreset, 
  initialStrengthTitlePreset,
  onClearPresets 
}: ReflectiveJournalProps) {
  const [entries, setEntries] = useState<ReflectionJournalEntry[]>([]);
  const [inputText, setInputText] = useState<string>("");
  const [selectedPrompt, setSelectedPrompt] = useState<string>(PRESET_PROMPTS[0]);
  const [selectedEmotion, setSelectedEmotion] = useState<string>("Reflective");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  // Set initial preset prompt from Explorer if exists
  useEffect(() => {
    if (initialPromptPreset) {
      setSelectedPrompt(initialPromptPreset);
    }
  }, [initialPromptPreset]);

  // Load entries on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("sanctuary_journal_entries");
      if (saved) {
        setEntries(JSON.parse(saved));
      }
    } catch {}
  }, []);

  // Save entry
  const handleSaveEntry = (e: FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newEntry: ReflectionJournalEntry = {
      id: "entry_" + Date.now(),
      createdAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }),
      feelingState: selectedEmotion,
      promptSelected: selectedPrompt,
      inputText: inputText.trim(),
      associatedStrengths: initialStrengthTitlePreset ? [initialStrengthTitlePreset] : ["Self-Exploration"]
    };

    const updated = [newEntry, ...entries];
    setEntries(updated);
    setInputText("");
    setSaveSuccess(true);
    onClearPresets();

    try {
      localStorage.setItem("sanctuary_journal_entries", JSON.stringify(updated));
    } catch {}

    setTimeout(() => {
      setSaveSuccess(false);
    }, 3000);
  };

  // Delete entry
  const handleDeleteEntry = (id: string) => {
    const updated = entries.filter(e => e.id !== id);
    setEntries(updated);
    try {
      localStorage.setItem("sanctuary_journal_entries", JSON.stringify(updated));
    } catch {}
  };

  // Copy entry to clipboard securely
  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Journal Entry Creation Form */}
      <div className="lg:col-span-7 space-y-6">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 md:p-8 space-y-6 shadow-xl relative">
          
          <div className="flex items-center justify-between border-b border-slate-800/60 pb-4">
            <div className="flex items-center gap-2">
              <BookHeart className="h-5 w-5 text-indigo-400" />
              <h2 className="text-xl font-serif text-slate-100 font-medium">Safe Reflection Journal</h2>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950 text-slate-400 text-[10px] font-mono border border-slate-850">
              <Lock className="h-3 w-3 text-emerald-400" />
              Private Local Encrypt
            </div>
          </div>

          <form onSubmit={handleSaveEntry} className="space-y-6">
            
            {/* Prompt Selector Grid */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                Select Your Guided Introspection Prompt
              </label>

              <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1 border border-slate-800/80 rounded-xl p-2 bg-slate-950/20">
                {PRESET_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setSelectedPrompt(prompt)}
                    className={`w-full text-left p-2.5 rounded-lg text-xs leading-relaxed transition-all cursor-pointer ${
                      selectedPrompt === prompt 
                        ? "bg-slate-950 text-indigo-300 font-medium border border-indigo-500/20" 
                        : "text-slate-400 hover:text-slate-300 hover:bg-slate-950/40 border border-transparent"
                    }`}
                  >
                    "{prompt}"
                  </button>
                ))}

                {initialPromptPreset && !PRESET_PROMPTS.includes(initialPromptPreset) && (
                  <div className="p-2.5 rounded-lg text-xs leading-relaxed bg-slate-950 text-indigo-300 border border-indigo-500/40 relative">
                    <span className="absolute -top-2 right-2 px-1 text-[8px] font-mono text-indigo-400 bg-slate-900 uppercase">Preset</span>
                    "{initialPromptPreset}"
                  </div>
                )}
              </div>
            </div>

            {/* Current Selected Prompt Display Box */}
            <div className="p-4 rounded-xl bg-indigo-505/10 bg-indigo-500/[0.02] border border-indigo-500/10 text-slate-300 text-sm leading-relaxed italic">
              <span className="text-[10px] font-mono text-indigo-400 block mb-1 uppercase font-semibold">Active Prompt Reflection:</span>
              "{selectedPrompt}"
            </div>

            {/* Quiet Emotion State Indicator Selection */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                How is your spirit feeling in this moment?
              </label>
              <div className="flex flex-wrap gap-2">
                {EMOTIONS.map((emotion) => {
                  const isSelected = selectedEmotion === emotion.label;
                  return (
                    <button
                      key={emotion.label}
                      type="button"
                      onClick={() => setSelectedEmotion(emotion.label)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-sans font-medium transition-all cursor-pointer ${
                        isSelected 
                          ? `${emotion.color} scale-102 ring-2 ring-indigo-500/20`
                          : "bg-slate-950 text-slate-400 hover:text-slate-300 border border-slate-800/80"
                      }`}
                    >
                      {emotion.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Core Reflection Area */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono text-slate-500">
                <span>INTROPETIVE WRITING ZONE</span>
                <span>{inputText.length} characters</span>
              </div>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                id="journal-input"
                rows={6}
                placeholder="Let your mind settle, release your thoughts cleanly onto this page, and speak your absolute truth. No one is watching. Different is not broken."
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:outline-none p-4 text-sm text-slate-200 placeholder-slate-600 leading-relaxed font-sans transition-all resize-none"
              />
            </div>

            {/* Submit Bar */}
            <div className="flex justify-between items-center pt-2">
              <button
                type="submit"
                disabled={!inputText.trim()}
                id="btn-journal-save"
                className={`px-5 py-2.5 rounded-lg font-medium text-xs flex items-center gap-2 transition-all cursor-pointer ${
                  inputText.trim()
                    ? "bg-indigo-600 hover:bg-indigo-500 text-white border-t border-indigo-400/25 active:scale-95"
                    : "bg-slate-800 text-slate-500 opacity-60 cursor-not-allowed"
                }`}
              >
                <PenSquare className="h-4 w-4" />
                Store Meditation Reflection
              </button>

              <AnimatePresence>
                {saveSuccess && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-emerald-400 text-xs font-mono flex items-center gap-1"
                  >
                    <Check className="h-4 w-4" /> Saved successfully
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

          </form>

        </div>
      </div>

      {/* Historical Journal Archive Feed */}
      <div className="lg:col-span-5 space-y-4">
        <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest px-2 mb-2 flex items-center justify-between">
          <span>Your Reflection Archive</span>
          <span className="text-[10px] text-slate-400 font-mono px-2 py-0.5 rounded-full bg-slate-950">{entries.length} reflections</span>
        </h3>

        <div className="space-y-4 max-h-[640px] overflow-y-auto pr-1">
          <AnimatePresence initial={false}>
            {entries.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-8 rounded-xl bg-slate-900/20 border border-slate-800/50 text-center space-y-3"
              >
                <Heart className="h-8 w-8 text-slate-600 mx-auto" />
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Your journal is empty. Write your first reflection on feeling different to begin mapping your internal development.
                </p>
              </motion.div>
            ) : (
              entries.map((entry) => {
                const emotionObj = EMOTIONS.find(e => e.label === entry.feelingState);
                const isCopied = copiedId === entry.id;

                return (
                  <motion.div
                    key={entry.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 relative group"
                  >
                    {/* Top stamp */}
                    <div className="flex items-center justify-between border-b border-slate-850 pb-2">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-md text-[9px] font-mono uppercase font-bold text-slate-950 ${emotionObj?.color || "bg-indigo-400 text-slate-950"}`}>
                          {entry.feelingState}
                        </span>
                        
                        {entry.associatedStrengths && entry.associatedStrengths.length > 0 && (
                          <span className="text-[9px] font-mono text-indigo-400 bg-indigo-500/5 border border-indigo-500/10 px-2 py-0.5 rounded-md">
                            {entry.associatedStrengths[0]}
                          </span>
                        )}
                      </div>

                      <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                        <Calendar className="h-3 w-3 shrink-0" />
                        {entry.createdAt}
                      </span>
                    </div>

                    {/* Propt context */}
                    <div className="text-xs text-slate-400 font-serif italic border-l border-indigo-500/30 pl-3 py-0.5 bg-slate-950/20 p-2 rounded-r-lg">
                      "{entry.promptSelected}"
                    </div>

                    {/* Entry Paragraph text */}
                    <p className="text-xs md:text-sm text-slate-200 font-sans leading-relaxed whitespace-pre-wrap">
                      {entry.inputText}
                    </p>

                    {/* Action buttons (copy, delete) visible on group hover or always */}
                    <div className="flex justify-end gap-2 pt-2 border-t border-slate-850 opacity-100 lg:opacity-60 lg:group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleCopyText(entry.inputText, entry.id)}
                        id={`btn-copy-${entry.id}`}
                        className="p-1.5 rounded-md hover:bg-slate-850 text-slate-400 hover:text-slate-200 transition-all cursor-pointer"
                        title="Copy entry text"
                      >
                        {isCopied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>

                      <button
                        onClick={() => handleDeleteEntry(entry.id)}
                        id={`btn-delete-${entry.id}`}
                        className="p-1.5 rounded-md hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-all cursor-pointer"
                        title="Delete reflection"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </div>

    </div>
  );
}

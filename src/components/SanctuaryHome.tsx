import { motion } from "motion/react";
import { Sparkles, Compass, Eye, UserRoundCheck, ArrowRight, Heart } from "lucide-react";

interface SanctuaryHomeProps {
  onStartJourney: (tab: "strengths" | "assessment" | "journal") => void;
}

export default function SanctuaryHome({ onStartJourney }: SanctuaryHomeProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 space-y-12">
      {/* Intro Hero Section */}
      <div className="text-center relative max-w-2xl mx-auto space-y-6 pt-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-850 border border-slate-700/60 text-slate-300 text-xs font-mono"
        >
          <span className="flex h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
          Introspective Psychological Guide
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-4xl md:text-5xl font-serif text-slate-100 font-semibold tracking-tight leading-tight"
        >
          The Hidden Brilliance of <span className="text-indigo-300 italic font-medium">Feeling Different</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-base md:text-lg text-slate-400 font-sans leading-relaxed"
        >
          Have you ever looked around and quietly felt… out of place? Psychology suggests your differences are not modern flaws—they are blueprints of rare, powerful human gifts.
        </motion.p>
      </div>

      {/* Story Scroll / Interactive Monologue Sections */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="p-8 md:p-12 rounded-2xl bg-slate-900/45 border border-slate-800/80 backdrop-blur-md relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full glow-blob" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full glow-blob" />

        <div className="space-y-8 font-sans max-w-3xl mx-auto text-slate-300 relative z-10">
          <p className="text-lg italic font-serif text-slate-200 border-l border-indigo-500/40 pl-4 py-1 leading-relaxed">
            "What is wrong with me?"
          </p>

          <p className="leading-relaxed text-slate-300">
            If you’ve ever asked yourself this question, the answer is simpler than you think: <strong className="text-slate-100 font-semibold">absolutely nothing</strong>.
          </p>

          <p className="leading-relaxed">
            In a standardized world, those who feel like outsiders are often those whose minds are wired to operate beyond the default settings. The very sensitivity or loneliness you’ve struggled with represents a set of powerful evolutionary adaptations.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
            <div className="p-5 rounded-xl bg-slate-950/40 border border-slate-800/60 hover:border-slate-700/60 transition-colors">
              <span className="text-xs font-mono text-indigo-400 block mb-2">GROWING IN SECRECY</span>
              <p className="text-sm text-slate-400">
                Instead of blending in automatically, you observe, study, and think. This builds deep introspection.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-slate-950/40 border border-slate-800/60 hover:border-slate-700/60 transition-colors">
              <span className="text-xs font-mono text-emerald-400 block mb-2">AESTHETIC & COGNITIVE INDEPENDENCE</span>
              <p className="text-sm text-slate-400">
                Surviving loneliness teaches you to rely on yourself, forging an internal compass that is unique.
              </p>
            </div>
          </div>

          <p className="leading-relaxed">
            Research shows that feeling different isn't a cognitive deficit—it connects you to higher emotional intelligence, acute social tracking, standalone resilience, and visionary creativity.
          </p>
        </div>
      </motion.div>

      {/* The 4 Gifts Preview Grid */}
      <div className="space-y-6">
        <h3 className="text-center text-xs font-mono text-slate-500 uppercase tracking-[0.2em]">
          Four Hidden Strengths of the Self-Reflective Mind
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            {
              title: "Self-Awareness",
              icon: UserRoundCheck,
              desc: "Deep dialogue inside your own mind, examining reactions with psychological honesty.",
              color: "text-indigo-400",
              bgColor: "bg-indigo-500/5 border-indigo-500/10",
            },
            {
              title: "Observation",
              icon: Eye,
              desc: "Picking up on micro-expressions, silent energetic cues, and unspoken human pain.",
              color: "text-emerald-400",
              bgColor: "bg-emerald-500/5 border-emerald-500/10",
            },
            {
              title: "Independence",
              icon: Compass,
              desc: "Building a solid safety anchor within, free from constant external validation.",
              color: "text-amber-400",
              bgColor: "bg-amber-500/5 border-amber-500/10",
            },
            {
              title: "Unique View",
              icon: Sparkles,
              desc: "Rejecting automatic behaviors to follow meaning, quiet connections, and deep curiosity.",
              color: "text-pink-400",
              bgColor: "bg-pink-500/5 border-pink-500/10",
            },
          ].map((gift, i) => (
            <motion.div
              key={gift.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`p-5 rounded-xl border ${gift.bgColor} backdrop-blur-xs flex flex-col justify-between space-y-3 h-full`}
            >
              <div>
                <gift.icon className={`h-6 w-6 ${gift.color} mb-2`} />
                <h4 className="font-serif font-medium text-slate-200 text-sm leading-tight">
                  {gift.title}
                </h4>
              </div>
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                {gift.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Guided CTA Button Row */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
      >
        <button
          onClick={() => onStartJourney("assessment")}
          id="cta-discover"
          className="w-full sm:w-auto px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer border-t border-indigo-400/30"
        >
          <Sparkles className="h-4 w-4" />
          Map Your Dominant Strength
          <ArrowRight className="h-4 w-4" />
        </button>

        <button
          onClick={() => onStartJourney("strengths")}
          id="cta-explore"
          className="w-full sm:w-auto px-6 py-3 rounded-lg bg-slate-800 hover:bg-slate-755 text-slate-200 font-medium text-sm transition-all border border-slate-700 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Compass className="h-4 w-4" />
          Read Psychological Insights
        </button>

        <button
          onClick={() => onStartJourney("journal")}
          id="cta-writing"
          className="w-full sm:w-auto px-6 py-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-300 font-medium text-sm transition-all border border-slate-800 hover:border-slate-700 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Heart className="h-4 w-4 text-pink-400" />
          Safe Journal Corner
        </button>
      </motion.div>

      {/* Quote Banner */}
      <div className="text-center max-w-lg mx-auto py-4">
        <p className="text-sm font-serif italic text-slate-500">
          "Different does not mean broken. Different does not mean less. And different definitely does not mean you will always feel alone."
        </p>
      </div>
    </div>
  );
}

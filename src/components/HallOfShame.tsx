import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Shuffle,
  ArrowRight,
  ArrowLeft,
  CopySimple,
  CheckFat,
  Terminal,
  WarningCircle,
  Lock,
  Globe,
  Database,
  Clock,
} from "@phosphor-icons/react";

interface ShameEntry {
  id: string;
  icon: React.ElementType;
  before: string;
  after: string;
  category: string;
  label: string;
  savings: string;
}

const entries: ShameEntry[] = [
  {
    id: "login",
    icon: Lock,
    before: "Invalid credentials. Try again.",
    after: "That email and password combination doesn't match our records. Want to reset your password?",
    category: "Auth",
    label: "Login Failure",
    savings: "-42% support tickets",
  },
  {
    id: "db-conn",
    icon: Database,
    before: "Database connection error #8102",
    after: "We're having trouble connecting to our servers. Your data is safe — please try again in a moment.",
    category: "Infrastructure",
    label: "DB Connection",
    savings: "-38% churn rate",
  },
  {
    id: "404",
    icon: Globe,
    before: "404 Not Found",
    after: "This page has moved or doesn't exist. Let's get you back to where you need to be.",
    category: "Routing",
    label: "404 Page",
    savings: "-55% bounce rate",
  },
  {
    id: "timeout",
    icon: Clock,
    before: "Request timed out (code: 408)",
    after: "This is taking longer than expected. Hang tight while we sort things out.",
    category: "Performance",
    label: "Request Timeout",
    savings: "-27% user drop-off",
  },
  {
    id: "validation",
    icon: WarningCircle,
    before: "Error: Field is required",
    after: "Almost there! Just fill in your email address to continue.",
    category: "Forms",
    label: "Empty Field",
    savings: "+33% completion rate",
  },
  {
    id: "server",
    icon: Terminal,
    before: "500 Internal Server Error",
    after: "Something went wrong on our end. We've been notified and are working on a fix.",
    category: "Server",
    label: "500 Error",
    savings: "-45% frustration score",
  },
];

function HallOfShame() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAfter, setShowAfter] = useState(false);
  const [direction, setDirection] = useState(1);
  const [copiedBefore, setCopiedBefore] = useState(false);
  const [copiedAfter, setCopiedAfter] = useState(false);

  const entry = entries[currentIndex];
  const Icon = entry.icon;

  const handlePrev = () => {
    setDirection(-1);
    setShowAfter(false);
    setCurrentIndex((prev) => (prev === 0 ? entries.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setShowAfter(false);
    setCurrentIndex((prev) => (prev === entries.length - 1 ? 0 : prev + 1));
  };

  const handleMorph = () => {
    setShowAfter((prev) => !prev);
  };

  const handleCopy = async (text: string, type: "before" | "after") => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === "before") {
        setCopiedBefore(true);
        setTimeout(() => setCopiedBefore(false), 2000);
      } else {
        setCopiedAfter(true);
        setTimeout(() => setCopiedAfter(false), 2000);
      }
      toast.success("Copied to clipboard!");
    } catch {
      toast.error("Failed to copy text");
    }
  };

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 200 : -200,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -200 : 200,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-rose-500/20 border border-amber-500/10 flex items-center justify-center">
            <Shuffle className="size-5 text-amber-400" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-white">
              Hall of Shame
            </h1>
            <p className="text-sm text-slate-400">
              Before &amp; after — see how bad errors become good UX
            </p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center gap-2">
        {entries.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > currentIndex ? 1 : -1);
              setShowAfter(false);
              setCurrentIndex(i);
            }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === currentIndex
                ? "bg-amber-400 flex-1"
                : "bg-slate-800 flex-[0.5] hover:bg-slate-700"
            }`}
          />
        ))}
      </div>

      {/* Main Card */}
      <div className="bg-slate-900/60 border border-slate-800/60 rounded-2xl overflow-hidden">
        {/* Card Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800/50">
          <div className="flex items-center gap-3">
            <Icon className="size-5 text-amber-400" />
            <div>
              <h2 className="text-sm font-medium text-white">{entry.label}</h2>
              <span className="text-xs text-slate-500 font-mono">
                {entry.category}
              </span>
            </div>
          </div>
          <span className="text-xs font-mono text-emerald-400/80 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/15">
            {entry.savings}
          </span>
        </div>

        {/* Morph Area */}
        <div className="relative overflow-hidden">
          <div className="p-6 min-h-[140px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`${currentIndex}-${showAfter}`}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="w-full"
              >
                {showAfter ? (
                  <div className="space-y-1">
                    <span className="text-xs font-medium text-emerald-400/80 uppercase tracking-wider">
                      After
                    </span>
                    <p className="text-base text-emerald-200 leading-relaxed">
                      {entry.after}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <span className="text-xs font-medium text-rose-400/80 uppercase tracking-wider">
                      Before
                    </span>
                    <p className="text-base text-rose-200/80 leading-relaxed font-mono">
                      {entry.before}
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between p-4 border-t border-slate-800/50 bg-slate-900/40">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 bg-slate-800/50 border border-slate-700/50 hover:text-slate-200 transition-colors"
            >
              <ArrowLeft className="size-3.5" />
              Prev
            </button>
            <button
              onClick={handleNext}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 bg-slate-800/50 border border-slate-700/50 hover:text-slate-200 transition-colors"
            >
              Next
              <ArrowRight className="size-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleCopy(entry.before, "before")}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:text-slate-200 transition-colors"
            >
              {copiedBefore ? (
                <CheckFat className="size-3.5 text-emerald-400" />
              ) : (
                <CopySimple className="size-3.5" />
              )}
              {copiedBefore ? "Copied!" : "Copy Bad"}
            </button>
            <button
              onClick={handleMorph}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-medium bg-amber-500/10 text-amber-300 border border-amber-500/20 hover:bg-amber-500/20 transition-colors"
            >
              <Shuffle className="size-3.5" />
              {showAfter ? "Show Bad" : "Morph to Good"}
            </button>
            <button
              onClick={() => handleCopy(entry.after, "after")}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors"
            >
              {copiedAfter ? (
                <CheckFat className="size-3.5 text-emerald-400" />
              ) : (
                <CopySimple className="size-3.5" />
              )}
              {copiedAfter ? "Copied!" : "Copy Good"}
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-slate-900/40 border border-slate-800/50 rounded-xl p-4">
          <p className="text-2xl font-semibold text-white">{entries.length}</p>
          <p className="text-xs text-slate-500 mt-1">Error archetypes</p>
        </div>
        <div className="bg-slate-900/40 border border-slate-800/50 rounded-xl p-4">
          <p className="text-2xl font-semibold text-emerald-400">
            {entry.savings}
          </p>
          <p className="text-xs text-slate-500 mt-1">Measured impact</p>
        </div>
        <div className="bg-slate-900/40 border border-slate-800/50 rounded-xl p-4">
          <p className="text-2xl font-semibold text-amber-400">
            {currentIndex + 1}/{entries.length}
          </p>
          <p className="text-xs text-slate-500 mt-1">Current entry</p>
        </div>
      </div>

      <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-slate-900/30 border border-slate-800/40">
        <CheckFat className="size-4 text-emerald-400/70" />
        <span className="text-xs text-slate-500">
          All examples are production-proven patterns. Copy and paste into your own error states.
        </span>
      </div>
    </div>
  );
}

export default HallOfShame;
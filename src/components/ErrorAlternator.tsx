import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  CopySimple,
  CheckCircle,
  WarningCircle,
  Lightning,
  Database,
  Lock,
  Globe,
  WifiX,
  CreditCard,
  Clock,
  Terminal,
  CodeSimple,
  ArrowClockwise,
  MagicWand,
  CheckFat,
} from "@phosphor-icons/react";

interface ErrorTemplate {
  id: string;
  icon: React.ElementType;
  category: string;
  label: string;
  raw: string;
  tone: Tone;
}

type Tone =
  | "apologetic"
  | "empathetic"
  | "direct"
  | "technical"
  | "playful"
  | "minimal";

const tones: { id: Tone; label: string }[] = [
  { id: "apologetic", label: "Apologetic" },
  { id: "empathetic", label: "Empathetic" },
  { id: "direct", label: "Direct" },
  { id: "technical", label: "Technical" },
  { id: "playful", label: "Playful" },
  { id: "minimal", label: "Minimal" },
];

const errorTemplates: ErrorTemplate[] = [
  {
    id: "db-conn",
    icon: Database,
    category: "Database",
    label: "Connection Failed",
    raw: "Error: SQLSTATE[HY000] [2002] Connection refused",
    tone: "technical",
  },
  {
    id: "auth-exp",
    icon: Lock,
    category: "Auth",
    label: "Session Expired",
    raw: "Unauthorized: Token has expired. Please re-authenticate.",
    tone: "direct",
  },
  {
    id: "network",
    icon: WifiX,
    category: "Network",
    label: "Network Timeout",
    raw: "cURL error 28: Connection timed out after 30 seconds",
    tone: "apologetic",
  },
  {
    id: "payment",
    icon: CreditCard,
    category: "Payment",
    label: "Card Declined",
    raw: "Charge failed: card_declined - insufficient funds",
    tone: "empathetic",
  },
  {
    id: "rate-limit",
    icon: Clock,
    category: "API",
    label: "Rate Limited",
    raw: "429 Too Many Requests. Retry-After: 60",
    tone: "direct",
  },
  {
    id: "server-500",
    icon: Terminal,
    category: "Server",
    label: "500 Internal",
    raw: "Fatal: Uncaught TypeError: Cannot read property 'map' of undefined",
    tone: "apologetic",
  },
  {
    id: "validation",
    icon: WarningCircle,
    category: "Validation",
    label: "Input Error",
    raw: "Validation failed: email must be a valid email address",
    tone: "playful",
  },
  {
    id: "not-found",
    icon: Globe,
    category: "Routing",
    label: "404 Not Found",
    raw: "Not Found: /api/v2/users/undefined/profile",
    tone: "minimal",
  },
  {
    id: "syntax",
    icon: CodeSimple,
    category: "Code",
    label: "Syntax Error",
    raw: "SyntaxError: Unexpected token '}' at line 42",
    tone: "technical",
  },
];

function generateCopy(raw: string, tone: Tone): string {
  const templates: Record<Tone, (r: string) => string> = {
    apologetic: (r) =>
      `\u{1F641} Sorry about this!

We're having trouble${r.includes("connection") ? " connecting to our servers" : r.includes("timeout") ? " with your network request" : r.includes("card") ? " processing your payment" : r.includes("500") || r.includes("TypeError") ? " with this feature right now" : ""}. Our team has been notified and we're on it.

In the meantime, please try again in a few moments. If the issue persists, reach out to our support team.`,
    empathetic: (r) =>
      `\u{2764}\u{FE0F} We understand this is frustrating.

It looks like${
        r.includes("card") ? " your card was declined" : r.includes("timeout") ? " the request timed out" : r.includes("connection") ? " we can't reach the database" : " something went wrong on our end"
      }. We know that's not what you were hoping for.

Don't worry — your data is safe. Please try again, and if it keeps happening, we're here to help.`,
    direct: (r) =>
      `⚠️ Action Required

${r.includes("token") ? "Your session has expired. Please log in again." : r.includes("429") ? "You've made too many requests. Please wait 60 seconds before trying again." : r.includes("404") ? "The page you're looking for doesn't exist or has been moved." : "Something went wrong. Please try again."}

If this continues, contact support.`,
    technical: (r) =>
      `\u{1F4BB} Technical Details

Error: ${r}

Recommended action: ${
        r.includes("connection") ? "Check your database credentials and ensure the server is running." : r.includes("token") ? "Refresh your authentication token and retry the request." : r.includes("SyntaxError") ? "Review your code around the indicated line for syntax issues." : r.includes("429") ? "Implement exponential backoff and retry logic." : "Review server logs for more context."
      }`,
    playful: (r) =>
      `\u{1F92A} Oopsie-doodle!

Looks like${r.includes("email") ? " that email address is feeling a bit shy. Mind double-checking it?" : " something went a little sideways on our end."}

Here's what we know: it's not you, it's us. Well, maybe it's a bit of both. Try again when you're ready!`,
    minimal: (r) =>
      `❌ ${
        r.includes("404") ? "This page doesn't exist." : r.includes("timeout") ? "Request timed out." : r.includes("card") ? "Payment declined." : "Something went wrong."
      }

Please try again.`,
  };

  const fn = templates[tone];
  return fn(raw);
}

function ErrorAlternator() {
  const [activeError, setActiveError] = useState<ErrorTemplate>(errorTemplates[0]);
  const [selectedTone, setSelectedTone] = useState<Tone>("apologetic");
  const [copied, setCopied] = useState(false);
  const [showRaw, setShowRaw] = useState(false);

  const generatedCopy = generateCopy(activeError.raw, selectedTone);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(generatedCopy);
      setCopied(true);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy text");
    }
  }, [generatedCopy]);

  const handleRandomize = useCallback(() => {
    const next = errorTemplates[Math.floor(Math.random() * errorTemplates.length)];
    setActiveError(next);
    setCopied(false);
  }, []);

  const handleGenerate = useCallback(() => {
    setCopied(false);
    toast.success("Copy generated!", {
      icon: <MagicWand className="size-4 text-rose-400" />,
    });
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-xl bg-gradient-to-br from-rose-500/20 to-amber-500/20 border border-rose-500/10 flex items-center justify-center">
            <MagicWand className="size-5 text-rose-400" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-white">
              Error Alternator
            </h1>
            <p className="text-sm text-slate-400">
              Transform raw error messages into human-friendly copy
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Error Grid */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-slate-300 uppercase tracking-wider">
              Error Templates
            </h2>
            <button
              onClick={handleRandomize}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-rose-300 transition-colors"
            >
              <ArrowClockwise className="size-3.5" />
              Shuffle
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {errorTemplates.map((err) => {
              const Icon = err.icon;
              const isActive = activeError.id === err.id;
              return (
                <button
                  key={err.id}
                  onClick={() => {
                    setActiveError(err);
                    setCopied(false);
                  }}
                  className={`flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 ${
                    isActive
                      ? "bg-rose-500/10 border border-rose-500/20 shadow-sm"
                      : "bg-slate-900/50 border border-slate-800/50 hover:border-slate-700/60 hover:bg-slate-900/80"
                  }`}
                >
                  <Icon
                    className={`size-5 shrink-0 ${
                      isActive ? "text-rose-400" : "text-slate-500"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-200 truncate">
                      {err.label}
                    </p>
                    <p className="text-xs text-slate-500 truncate font-mono">
                      {err.category}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editor Panel */}
        <div className="lg:col-span-2 space-y-4">
          {/* Tone Selector */}
          <div>
            <h2 className="text-sm font-medium text-slate-300 uppercase tracking-wider mb-3">
              Tone
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {tones.map((tone) => (
                <button
                  key={tone.id}
                  onClick={() => setSelectedTone(tone.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                    selectedTone === tone.id
                      ? "bg-rose-500/15 text-rose-300 border border-rose-500/20"
                      : "bg-slate-900/50 text-slate-400 border border-slate-800/50 hover:text-slate-200 hover:border-slate-700/60"
                  }`}
                >
                  {tone.label}
                </button>
              ))}
            </div>
          </div>

          {/* Raw Error */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-medium text-slate-300 uppercase tracking-wider">
                Raw Error
              </h2>
              <button
                onClick={() => setShowRaw(!showRaw)}
                className="text-xs text-slate-500 hover:text-rose-300 transition-colors"
              >
                {showRaw ? "Hide" : "Show"}
              </button>
            </div>
            {showRaw && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="bg-slate-900/80 border border-slate-800/60 rounded-lg p-3 mb-2"
              >
                <pre className="text-xs text-slate-400 font-mono whitespace-pre-wrap break-all">
                  {activeError.raw}
                </pre>
              </motion.div>
            )}
          </div>

          {/* Generated Copy */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-medium text-slate-300 uppercase tracking-wider">
                Generated Copy
              </h2>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleGenerate}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-rose-500/10 text-rose-300 border border-rose-500/15 hover:bg-rose-500/20 transition-colors"
                >
                  <Lightning className="size-3.5" />
                  Generate
                </button>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-900/50 text-slate-400 border border-slate-800/50 hover:text-slate-200 transition-colors"
                >
                  {copied ? (
                    <CheckFat className="size-3.5 text-emerald-400" />
                  ) : (
                    <CopySimple className="size-3.5" />
                  )}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
            <motion.div
              key={`${activeError.id}-${selectedTone}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900/80 border border-slate-800/60 rounded-lg p-4 min-h-[160px]"
            >
              <pre className="text-sm text-slate-200 font-sans whitespace-pre-wrap leading-relaxed">
                {generatedCopy}
              </pre>
            </motion.div>
          </div>

          {/* Confidence */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/30 border border-slate-800/40">
            <CheckCircle className="size-4 text-emerald-400/70" />
            <span className="text-xs text-slate-500">
              Generated with tone: <strong className="text-slate-300">{selectedTone}</strong> — no AI required
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ErrorAlternator;
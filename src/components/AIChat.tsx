import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  ChatDots,
  MagicWand,
  CloudSun,
  Lightbulb,
  MagnifyingGlass,
  PaperPlaneRight,
  Leaf,
  Cow,
  Warning,
  Check,
} from "@phosphor-icons/react";
import { Language, Role, t } from "@/constants/translations";

interface Props {
  lang: Language;
  role: Role;
}

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const suggestions = [
  { icon: Lightbulb, label: "Get Advice", key: "ai.advice" },
  { icon: CloudSun, label: "Weather Forecast", key: "ai.forecast" },
  { icon: MagnifyingGlass, label: "Analyze Farm Data", key: "ai.analyze" },
];

const sampleResponses: Record<string, string> = {
  advice: `Based on your current soil conditions and weather patterns, I recommend:

1. **Irrigation**: Schedule 2x daily for the next 3 days (low rainfall expected)
2. **Fertilization**: Apply nitrogen-rich fertilizer to maize fields this week
3. **Pest Control**: Monitor for fall armyworm — conditions are favorable for outbreak

Would you like me to create a detailed action plan?`,
  weather: `## 7-Day Weather Forecast

| Day | Condition | Temp | Rain |
|-----|-----------|------|------|
| Mon | ☀️ Sunny | 28°C | 0% |
| Tue | ⛅ Partly Cloudy | 26°C | 10% |
| Wed | 🌧️ Light Rain | 24°C | 60% |
| Thu | ☀️ Sunny | 29°C | 0% |
| Fri | ⛅ Partly Cloudy | 27°C | 20% |
| Sat | 🌧️ Showers | 23°C | 70% |
| Sun | ☀️ Sunny | 28°C | 5% |

**Recommendation**: Plan irrigation for Mon-Tue. Harvest ready crops before Wed rain.`,
  analyze: `## Farm Data Analysis 📊

**Crop Performance**:
- Maize: 85% of expected yield ✅
- Rice: 72% of expected yield ⚠️ (nitrogen deficiency detected)
- Cassava: 92% of expected yield ✅

**Livestock Health**:
- Cattle: 98% healthy ✅
- Goats: 95% healthy ✅
- Sheep: 82% healthy ⚠️ (2 cases of parasites)

**Financial Health**:
- Revenue: $76,200 (+8.5% vs last month) ✅
- Expenses: $31,300 (+3.2%) ⚠️
- Net Profit Margin: 58.8% ✅

**Recommendations**:
1. Apply nitrogen supplement to rice fields
2. Schedule vet visit for sheep parasite treatment
3. Review equipment maintenance costs (increased 15% MoM)`,
};

export default function AIChat({ lang, role }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content: `Hello! I'm your AI Farm Assistant. I can help you with:

• **Crop management** advice & pest detection
• **Livestock health** monitoring
• **Weather forecasts** & irrigation planning
• **Financial analysis** & yield predictions

How can I help your farm today? 🌱`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = (content: string) => {
    if (!content.trim()) return;

    const userMsg: Message = {
      id: messages.length + 1,
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    setTimeout(() => {
      const lower = content.toLowerCase();
      let response = "";

      if (lower.includes("advice") || lower.includes("recommend") || lower.includes("suggest")) {
        response = sampleResponses.advice;
      } else if (lower.includes("weather") || lower.includes("rain") || lower.includes("forecast")) {
        response = sampleResponses.weather;
      } else if (lower.includes("analyze") || lower.includes("analysis") || lower.includes("data")) {
        response = sampleResponses.analyze;
      } else if (lower.includes("crop") || lower.includes("maize") || lower.includes("rice")) {
        response = `## Crop Management 🧑‍🌾

Based on current data for your farm:

**Maize (Field A, 5.2ha)**:
- Growth stage: Vegetative (V8)
- Soil moisture: Optimal ✅
- Pest risk: Low
- Expected harvest: Aug 20, 2025

**Rice (Field B, 3.8ha)**:
- Growth stage: Tillering
- Soil moisture: Low ⚠️ — Increase irrigation
- Nitrogen levels: Deficient — Apply 40kg/ha Urea

Would you like me to set up a task reminder for fertilizer application?`;
      } else if (lower.includes("livestock") || lower.includes("cattle") || lower.includes("goat") || lower.includes("sheep")) {
        response = `## Livestock Health Report 🐄

**Cattle (Angus, 45 head)**:
- Health status: 98% healthy ✅
- Weight gain: +2.3kg/head (last 30 days)
- Next vaccination: July 15, 2025

**Goats (Saanen, 120 head)**:
- Health status: 95% healthy ✅
- Milk production: 3.2L/head/day
- Note: 2 goats showing mild symptoms — recommend separation

**Sheep (Merino, 80 head)**:
- Health status: 82% healthy ⚠️
- 3 cases of parasites detected — treatment recommended

Schedule a vet visit?`;
      } else if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
        response = "Hello! 👋 How can I assist you with your farm today? I can help with crop management, livestock health, weather forecasts, or financial analysis. Just ask!";
      } else {
        response = `I understand you're asking about "${content}". Let me analyze this for your farm.

Based on current data, I recommend consulting your local agricultural extension officer for specific guidance on this topic. In the meantime, I can help you with:

• **Crop management** advice
• **Livestock health** monitoring
• **Weather forecasts**
• **Financial analysis**

What would you like to explore?`;
      }

      const assistantMsg: Message = {
        id: messages.length + 2,
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setIsLoading(false);
    }, 1200);
  };

  const handleSuggestion = (key: string) => {
    const prompts: Record<string, string> = {
      "ai.advice": "Give me farming advice for this week",
      "ai.forecast": "What's the weather forecast?",
      "ai.analyze": "Analyze my farm data",
    };
    sendMessage(prompts[key] || key);
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-5xl mx-auto h-[calc(100dvh-5rem)] flex flex-col" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="flex items-center justify-between mb-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-xl bg-gradient-to-br from-emerald-500/30 to-emerald-700/30 border border-emerald-500/20 flex items-center justify-center">
            <ChatDots className="size-5 text-emerald-400" weight="fill" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">{t(lang, "ai.assistant")}</h1>
            <p className="text-xs text-emerald-400/60">Powered by AI • Context-aware</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.25 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] md:max-w-[75%] rounded-xl p-4 ${
                  msg.role === "user"
                    ? "bg-emerald-500/15 border border-emerald-500/20 text-foreground"
                    : "bg-card border border-border"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  {msg.role === "assistant" && (
                    <div className="size-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <MagicWand className="size-3 text-emerald-400" weight="fill" />
                    </div>
                  )}
                  <span className="text-xs font-medium text-muted-foreground">
                    {msg.role === "assistant" ? "AI Assistant" : "You"}
                  </span>
                </div>
                <div className="text-sm leading-relaxed whitespace-pre-wrap">
                  {msg.content}
                </div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="bg-card border border-border rounded-xl p-4 max-w-[85%]">
                <div className="flex items-center gap-3">
                  <div className="size-2 bg-emerald-400 rounded-full animate-pulse" />
                  <div className="size-2 bg-emerald-400 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
                  <div className="size-2 bg-emerald-400 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
                  <span className="text-xs text-muted-foreground ml-1">Thinking...</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <div className="flex gap-2 mb-4 shrink-0 overflow-x-auto pb-1">
          {suggestions.map((s, i) => {
            const Icon = s.icon;
            return (
              <button
                key={i}
                onClick={() => handleSuggestion(s.key)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-card border border-border text-sm text-muted-foreground hover:text-foreground hover:border-emerald-500/30 transition-all shrink-0"
              >
                <Icon className="size-4 text-emerald-400" weight="fill" />
                {t(lang, s.key as any)}
              </button>
            );
          })}
        </div>
      )}

      {/* Input */}
      <div className="shrink-0">
        <div className="flex items-center gap-2 bg-card border border-border rounded-xl p-2 focus-within:border-emerald-500/40 transition-all">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage(input);
              }
            }}
            placeholder={t(lang, "ai.placeholder")}
            className="flex-1 bg-transparent text-sm text-foreground placeholder-muted-foreground px-2 py-1.5 outline-none"
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isLoading}
            className="size-8 rounded-lg bg-emerald-500 flex items-center justify-center hover:bg-emerald-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <PaperPlaneRight className="size-4 text-white" weight="fill" />
          </button>
        </div>
      </div>
    </div>
  );
}
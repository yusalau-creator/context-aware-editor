import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import {
  House,
  TreeStructure,
  ChartBar,
  ChatDots,
  Leaf,
  Cow,
  Bird,
  Fish,
  Money,
  MapTrifold,
  CloudSun,
  Users,
  GearSix,
  MagnifyingGlass,
  Plus,
  Check,
  X,
  CalendarBlank,
  Warning,
  CaretLeft,
  CaretRight,
  CaretDown,
} from "@phosphor-icons/react";
import Dashboard from "@/components/Dashboard";
import FarmModules from "@/components/FarmModules";
import Financials from "@/components/Financials";
import AIChat from "@/components/AIChat";
import { LANGUAGES, Language, Role, t } from "@/constants/translations";

type Tab = "dashboard" | "farm-modules" | "financials" | "ai-chat";

const tabs: { id: Tab; labelKey: string; icon: React.ElementType }[] = [
  { id: "dashboard", labelKey: "nav.dashboard", icon: House },
  { id: "farm-modules", labelKey: "nav.farmModules", icon: TreeStructure },
  { id: "financials", labelKey: "nav.financials", icon: ChartBar },
  { id: "ai-chat", labelKey: "nav.aiChat", icon: ChatDots },
];

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [mounted, setMounted] = useState(false);
  const [lang, setLang] = useState<Language>("en");
  const [role, setRole] = useState<Role>("farm-owner");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const renderContent = useCallback(() => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard lang={lang} role={role} />;
      case "farm-modules":
        return <FarmModules lang={lang} role={role} />;
      case "financials":
        return <Financials lang={lang} role={role} />;
      case "ai-chat":
        return <AIChat lang={lang} role={role} />;
    }
  }, [activeTab, lang, role]);

  const currentLang = LANGUAGES.find((l) => l.code === lang)!;
  const roleLabels: Record<Role, string> = {
    "super-admin": "Super Admin",
    "farm-owner": "Farm Owner",
    accountant: "Accountant",
    supervisor: "Supervisor",
  };

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex selection:bg-emerald-500/30">
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "oklch(0.12 0.015 160)",
            border: "1px solid oklch(0.2 0.02 160)",
            color: "oklch(0.92 0.005 160)",
          },
        }}
      />

      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex flex-col border-r border-border bg-sidebar backdrop-blur-xl p-3 gap-1 shrink-0 transition-all duration-300 ${
          sidebarCollapsed ? "w-16" : "w-60"
        }`}
      >
        {/* Logo */}
        <div
          className={`flex items-center gap-3 px-2 py-4 mb-2 ${
            sidebarCollapsed ? "justify-center" : ""
          }`}
        >
          <div className="size-9 rounded-xl bg-gradient-to-br from-emerald-500/40 to-emerald-700/40 border border-emerald-500/20 flex items-center justify-center shrink-0">
            <Leaf className="size-5 text-emerald-400" weight="fill" />
          </div>
          {!sidebarCollapsed && (
            <div>
              <h1 className="text-base font-bold tracking-tight text-white">
                AgriGrow
              </h1>
              <p className="text-[10px] text-emerald-400/60 font-mono">
                ERP Platform
              </p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1 flex-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                title={sidebarCollapsed ? t(lang, tab.labelKey as any) : undefined}
                className={`flex items-center gap-3 px-2.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/15 shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent border border-transparent"
                } ${sidebarCollapsed ? "justify-center" : ""}`}
              >
                <Icon
                  className="size-4 shrink-0"
                  weight={isActive ? "fill" : "regular"}
                />
                {!sidebarCollapsed && <span>{t(lang, tab.labelKey as any)}</span>}
              </button>
            );
          })}
        </nav>

        {/* Bottom controls */}
        <div className="mt-auto flex flex-col gap-1.5">
          {/* Role selector */}
          <div className="relative">
            <button
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              title={roleLabels[role]}
              className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-accent border border-transparent transition-all ${
                sidebarCollapsed ? "justify-center" : ""
              }`}
            >
              <Users className="size-4 shrink-0" weight="regular" />
              {!sidebarCollapsed && (
                <>
                  <span className="truncate">{roleLabels[role]}</span>
                  <CaretDown className="size-3 ml-auto shrink-0" weight="bold" />
                </>
              )}
            </button>
            {showRoleMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowRoleMenu(false)} />
                <div
                  className={`absolute ${
                    lang === "ar" ? "right-0" : "left-0"
                  } bottom-full mb-1 z-50 w-44 bg-popover border border-border rounded-lg shadow-xl p-1`}
                >
                  {(Object.entries(roleLabels) as [Role, string][]).map(
                    ([key, label]) => (
                      <button
                        key={key}
                        onClick={() => {
                          setRole(key);
                          setShowRoleMenu(false);
                          toast.success(`Switched to ${label}`);
                        }}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
                          role === key
                            ? "bg-emerald-500/10 text-emerald-300"
                            : "text-muted-foreground hover:text-foreground hover:bg-accent"
                        }`}
                      >
                        {role === key && (
                          <Check className="size-3.5 text-emerald-400" weight="bold" />
                        )}
                        <span className={role === key ? "" : "ml-5"}>{label}</span>
                      </button>
                    )
                  )}
                </div>
              </>
            )}
          </div>

          {/* Language selector */}
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              title={currentLang.label}
              className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-accent border border-transparent transition-all ${
                sidebarCollapsed ? "justify-center" : ""
              }`}
            >
              <span className="size-4 shrink-0 flex items-center justify-center text-xs">
                {currentLang.code.toUpperCase()}
              </span>
              {!sidebarCollapsed && (
                <>
                  <span className="truncate">{currentLang.native}</span>
                  <CaretDown className="size-3 ml-auto shrink-0" weight="bold" />
                </>
              )}
            </button>
            {showLangMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowLangMenu(false)} />
                <div
                  className={`absolute ${
                    lang === "ar" ? "right-0" : "left-0"
                  } bottom-full mb-1 z-50 w-44 bg-popover border border-border rounded-lg shadow-xl p-1 max-h-60 overflow-y-auto`}
                >
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setShowLangMenu(false);
                        toast.success(`Language: ${l.native}`);
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
                        lang === l.code
                          ? "bg-emerald-500/10 text-emerald-300"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent"
                      }`}
                    >
                      {lang === l.code && (
                        <Check className="size-3.5 text-emerald-400" weight="bold" />
                      )}
                      <span className={lang === l.code ? "" : "ml-5"}>
                        {l.native}
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Collapse toggle */}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            title="Toggle sidebar"
            className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-accent border border-transparent transition-all ${
              sidebarCollapsed ? "justify-center" : ""
            }`}
          >
            {sidebarCollapsed ? (
              <CaretRight className="size-4 shrink-0" weight="bold" />
            ) : (
              <CaretLeft className="size-4 shrink-0" weight="bold" />
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-sidebar/95 backdrop-blur-xl border-t border-border flex items-center justify-around px-2 py-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg transition-all duration-200 ${
                isActive ? "text-emerald-300" : "text-muted-foreground"
              }`}
            >
              <Icon
                className="size-5"
                weight={isActive ? "fill" : "regular"}
              />
              <span className="text-[10px] font-medium">
                {t(lang, tab.labelKey as any)}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-20 md:pb-0">
        {mounted && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="min-h-[100dvh]"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        )}
      </main>
    </div>
  );
}

export default App;
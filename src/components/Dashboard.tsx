import { useState } from "react";
import { motion } from "framer-motion";
import {
  Leaf,
  Money,
  TreeStructure,
  Cow,
  CloudSun,
  MapTrifold,
  CalendarBlank,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  Warning,
  Check,
} from "@phosphor-icons/react";
import { Language, Role, t } from "@/constants/translations";

interface Props {
  lang: Language;
  role: Role;
}

const metrics = [
  {
    key: "totalFarms",
    value: "12",
    change: "+2",
    positive: true,
    icon: TreeStructure,
    color: "from-emerald-500/20 to-emerald-700/10",
    border: "border-emerald-500/20",
  },
  {
    key: "totalRevenue",
    value: "$284.5K",
    change: "+12.3%",
    positive: true,
    icon: Money,
    color: "from-blue-500/20 to-blue-700/10",
    border: "border-blue-500/20",
  },
  {
    key: "activeCrops",
    value: "48",
    change: "+6",
    positive: true,
    icon: Leaf,
    color: "from-green-500/20 to-green-700/10",
    border: "border-green-500/20",
  },
  {
    key: "livestock",
    value: "1,247",
    change: "-3",
    positive: false,
    icon: Cow,
    color: "from-amber-500/20 to-amber-700/10",
    border: "border-amber-500/20",
  },
];

const recentActivity = [
  { action: "Harvested 120kg of Maize", user: "John K.", time: "2h ago", type: "harvest" },
  { action: "Added 50 new Chickens", user: "Mary W.", time: "4h ago", type: "add" },
  { action: "Irrigation scheduled for Field B", user: "System", time: "6h ago", type: "schedule" },
  { action: "Pest detected in Rice paddies", user: "AI Alert", time: "8h ago", type: "alert" },
  { action: "Fertilizer applied to 5ha", user: "Peter O.", time: "12h ago", type: "task" },
];

const alerts = [
  { message: "Low water levels in Reservoir 3", severity: "warning" },
  { message: "Optimal planting window for Cassava", severity: "info" },
  { message: "Equipment maintenance due for Tractor A", severity: "warning" },
];

export default function Dashboard({ lang, role }: Props) {
  const [showAllAlerts, setShowAllAlerts] = useState(false);

  const metricLabel = (key: string) => {
    const map: Record<string, string> = {
      totalFarms: t(lang, "dashboard.totalFarms"),
      totalRevenue: t(lang, "dashboard.totalRevenue"),
      activeCrops: t(lang, "dashboard.activeCrops"),
      livestock: t(lang, "dashboard.livestock"),
    };
    return map[key] || key;
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto" dir={lang === "ar" ? "rtl" : "ltr"}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            {t(lang, "nav.dashboard")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {role === "super-admin"
              ? "Full oversight across all farms"
              : role === "farm-owner"
              ? "Your farm at a glance"
              : role === "accountant"
              ? "Financial overview"
              : "Field operations summary"}
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <span className="text-xs text-muted-foreground bg-accent px-3 py-1.5 rounded-full border border-border">
            <CalendarBlank className="size-3 inline mr-1" weight="regular" />
            {new Date().toLocaleDateString(lang === "en" ? "en-US" : lang, {
              weekday: "short",
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
        {metrics.map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${m.color} border ${m.border} p-4`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="size-9 rounded-lg bg-background/40 flex items-center justify-center">
                  <Icon className="size-5 text-foreground" weight="fill" />
                </div>
                <span
                  className={`flex items-center gap-0.5 text-xs font-medium px-1.5 py-0.5 rounded-full ${
                    m.positive
                      ? "bg-emerald-500/15 text-emerald-400"
                      : "bg-red-500/15 text-red-400"
                  }`}
                >
                  {m.positive ? (
                    <ArrowUpRight className="size-3" weight="bold" />
                  ) : (
                    <ArrowDownRight className="size-3" weight="bold" />
                  )}
                  {m.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-white tracking-tight">{m.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{metricLabel(m.key)}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Main grid: Weather + Map + Activity + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Weather Widget */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="rounded-xl bg-card border border-border p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">
              {t(lang, "dashboard.weather")}
            </h3>
            <CloudSun className="size-5 text-emerald-400" weight="fill" />
          </div>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl font-bold text-white">28°</span>
            <div className="text-sm text-muted-foreground">
              <p>Partly Cloudy</p>
              <p>Humidity: 65%</p>
              <p>Wind: 12 km/h</p>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {["Mon", "Tue", "Wed", "Thu"].map((day, i) => (
              <div
                key={day}
                className={`text-center p-2 rounded-lg ${
                  i === 0 ? "bg-emerald-500/10 border border-emerald-500/20" : ""
                }`}
              >
                <p className="text-xs text-muted-foreground">{day}</p>
                <CloudSun className="size-4 mx-auto my-1 text-emerald-400" />
                <p className="text-xs font-medium text-white">{26 + i}°</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Farm Map Preview */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.3 }}
          className="rounded-xl bg-card border border-border p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">
              {t(lang, "dashboard.map")}
            </h3>
            <MapTrifold className="size-5 text-emerald-400" weight="fill" />
          </div>
          <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-emerald-900/30 to-slate-900/50 border border-border flex items-center justify-center">
            <div className="text-center">
              <MapTrifold className="size-8 mx-auto text-muted-foreground mb-2" weight="regular" />
              <p className="text-xs text-muted-foreground">Interactive map</p>
              <p className="text-[10px] text-muted-foreground/60">12 farms • 48 fields</p>
            </div>
          </div>
        </motion.div>

        {/* Activity Feed */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.3 }}
          className="rounded-xl bg-card border border-border p-5"
        >
          <h3 className="text-sm font-semibold text-foreground mb-4">
            {t(lang, "dashboard.activity")}
          </h3>
          <div className="space-y-3">
            {recentActivity.map((act, i) => (
              <div key={i} className="flex items-start gap-3">
                <div
                  className={`size-2 rounded-full mt-1.5 shrink-0 ${
                    act.type === "alert"
                      ? "bg-red-400"
                      : act.type === "harvest"
                      ? "bg-emerald-400"
                      : act.type === "add"
                      ? "bg-blue-400"
                      : "bg-amber-400"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground truncate">{act.action}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-muted-foreground">{act.user}</span>
                    <span className="text-[10px] text-muted-foreground/50">•</span>
                    <span className="text-xs text-muted-foreground">{act.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Alerts + Analytics row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.3 }}
          className="rounded-xl bg-card border border-border p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Warning className="size-4 text-amber-400" weight="fill" />
              Alerts
            </h3>
            <button
              onClick={() => setShowAllAlerts(!showAllAlerts)}
              className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              {showAllAlerts ? "Show less" : "View all"}
            </button>
          </div>
          <div className="space-y-2">
            {(showAllAlerts ? alerts : alerts.slice(0, 2)).map((alert, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 p-3 rounded-lg border ${
                  alert.severity === "warning"
                    ? "bg-amber-500/5 border-amber-500/20"
                    : "bg-emerald-500/5 border-emerald-500/20"
                }`}
              >
                <div
                  className={`size-2 rounded-full mt-1.5 shrink-0 ${
                    alert.severity === "warning" ? "bg-amber-400" : "bg-emerald-400"
                  }`}
                />
                <p className="text-sm text-foreground">{alert.message}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Analytics */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.3 }}
          className="rounded-xl bg-card border border-border p-5"
        >
          <h3 className="text-sm font-semibold text-foreground mb-4">
            {t(lang, "dashboard.analytics")}
          </h3>
          <div className="space-y-3">
            {[
              { label: "Crop Yield", value: "85%", color: "bg-emerald-500" },
              { label: "Livestock Health", value: "92%", color: "bg-blue-500" },
              { label: "Water Efficiency", value: "78%", color: "bg-cyan-500" },
              { label: "Equipment Uptime", value: "96%", color: "bg-green-500" },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="text-white font-medium">{item.value}</span>
                </div>
                <div className="h-1.5 bg-accent rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.color} transition-all duration-500`}
                    style={{ width: item.value }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
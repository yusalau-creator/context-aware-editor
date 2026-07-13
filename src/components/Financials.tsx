import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Money,
  ChartLineUp,
  ChartLineDown,
  Receipt,
  Plus,
  X,
  Check,
  ArrowUpRight,
  ArrowDownRight,
  CalendarBlank,
} from "@phosphor-icons/react";
import { Language, Role, t } from "@/constants/translations";

interface Props {
  lang: Language;
  role: Role;
}

interface Transaction {
  id: number;
  description: string;
  amount: number;
  type: "revenue" | "expense";
  category: string;
  date: string;
}

const initialTransactions: Transaction[] = [
  { id: 1, description: "Maize Harvest Sale", amount: 45000, type: "revenue", category: "Crops", date: "2025-06-15" },
  { id: 2, description: "Fertilizer Purchase", amount: 12000, type: "expense", category: "Supplies", date: "2025-06-12" },
  { id: 3, description: "Livestock Feed", amount: 8500, type: "expense", category: "Livestock", date: "2025-06-10" },
  { id: 4, description: "Egg Sales", amount: 3200, type: "revenue", category: "Poultry", date: "2025-06-08" },
  { id: 5, description: "Equipment Maintenance", amount: 6500, type: "expense", category: "Equipment", date: "2025-06-05" },
  { id: 6, description: "Fish Harvest", amount: 28000, type: "revenue", category: "Aquaculture", date: "2025-06-03" },
  { id: 7, description: "Irrigation System Repair", amount: 4300, type: "expense", category: "Infrastructure", date: "2025-06-01" },
];

const summaryCards = [
  {
    key: "revenue",
    value: "$76,200",
    change: "+8.5%",
    positive: true,
    icon: ChartLineUp,
    color: "from-emerald-500/20 to-emerald-700/10",
    border: "border-emerald-500/20",
  },
  {
    key: "expenses",
    value: "$31,300",
    change: "+3.2%",
    positive: false,
    icon: ChartLineDown,
    color: "from-red-500/20 to-red-700/10",
    border: "border-red-500/20",
  },
  {
    key: "profit",
    value: "$44,900",
    change: "+12.1%",
    positive: true,
    icon: Money,
    color: "from-blue-500/20 to-blue-700/10",
    border: "border-blue-500/20",
  },
  {
    key: "roi",
    value: "143%",
    change: "+5.3%",
    positive: true,
    icon: ChartLineUp,
    color: "from-purple-500/20 to-purple-700/10",
    border: "border-purple-500/20",
  },
];

export default function Financials({ lang, role }: Props) {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showLedger, setShowLedger] = useState(false);

  const canEdit = role === "super-admin" || role === "farm-owner" || role === "accountant";

  const addTransaction = () => {
    const newTx: Transaction = {
      id: transactions.length + 1,
      description: `Transaction #${transactions.length + 1}`,
      amount: 1000,
      type: "revenue",
      category: "General",
      date: new Date().toISOString().split("T")[0],
    };
    setTransactions([newTx, ...transactions]);
    toast.success("Transaction added successfully");
    setShowAddForm(false);
  };

  const totalRevenue = transactions
    .filter((t) => t.type === "revenue")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const netProfit = totalRevenue - totalExpenses;

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
          {t(lang, "nav.financials")}
        </h1>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
        {summaryCards.map((card, i) => {
          const Icon = card.icon;
          const labelMap: Record<string, string> = {
            revenue: t(lang, "financials.revenue"),
            expenses: t(lang, "financials.expenses"),
            profit: t(lang, "financials.profit"),
            roi: t(lang, "financials.roi"),
          };
          return (
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${card.color} border ${card.border} p-4`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="size-9 rounded-lg bg-background/40 flex items-center justify-center">
                  <Icon className="size-5 text-foreground" weight="fill" />
                </div>
                <span
                  className={`flex items-center gap-0.5 text-xs font-medium px-1.5 py-0.5 rounded-full ${
                    card.positive
                      ? "bg-emerald-500/15 text-emerald-400"
                      : "bg-red-500/15 text-red-400"
                  }`}
                >
                  {card.positive ? (
                    <ArrowUpRight className="size-3" weight="bold" />
                  ) : (
                    <ArrowDownRight className="size-3" weight="bold" />
                  )}
                  {card.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-white tracking-tight">{card.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{labelMap[card.key]}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Break-Even Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="rounded-xl bg-card border border-border p-5"
        >
          <h3 className="text-sm font-semibold text-foreground mb-4">
            {t(lang, "financials.breakEven")}
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{t(lang, "financials.revenue")}</span>
              <span className="text-sm font-medium text-emerald-400">
                ${totalRevenue.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{t(lang, "financials.expenses")}</span>
              <span className="text-sm font-medium text-red-400">
                ${totalExpenses.toLocaleString()}
              </span>
            </div>
            <div className="border-t border-border pt-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">{t(lang, "financials.profit")}</span>
                <span className={`text-sm font-bold ${netProfit >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                  ${netProfit.toLocaleString()}
                </span>
              </div>
            </div>
            <div className="h-2 bg-accent rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all"
                style={{
                  width: `${Math.min(
                    (totalRevenue / (totalRevenue + totalExpenses)) * 100,
                    100
                  )}%`,
                }}
              />
            </div>
            <p className="text-xs text-muted-foreground text-center">
              {((totalRevenue / (totalRevenue + totalExpenses)) * 100).toFixed(0)}% revenue margin
            </p>
          </div>
        </motion.div>

        {/* Ledger Preview */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.3 }}
          className="rounded-xl bg-card border border-border p-5 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">
              {t(lang, "financials.ledger")}
            </h3>
            <button
              onClick={() => setShowLedger(!showLedger)}
              className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              {showLedger ? "Show less" : "View all"}
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-2 text-muted-foreground font-medium">{t(lang, "financials.date")}</th>
                  <th className="text-left py-2 px-2 text-muted-foreground font-medium">{t(lang, "financials.description")}</th>
                  <th className="text-left py-2 px-2 text-muted-foreground font-medium">{t(lang, "financials.type")}</th>
                  <th className="text-right py-2 px-2 text-muted-foreground font-medium">{t(lang, "financials.amount")}</th>
                </tr>
              </thead>
              <tbody>
                {(showLedger ? transactions : transactions.slice(0, 4)).map((tx) => (
                  <tr key={tx.id} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                    <td className="py-2.5 px-2 text-muted-foreground">{tx.date}</td>
                    <td className="py-2.5 px-2 text-foreground">{tx.description}</td>
                    <td className="py-2.5 px-2">
                      <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          tx.type === "revenue"
                            ? "bg-emerald-500/15 text-emerald-400"
                            : "bg-red-500/15 text-red-400"
                        }`}
                      >
                        {tx.type}
                      </span>
                    </td>
                    <td
                      className={`py-2.5 px-2 text-right font-medium ${
                        tx.type === "revenue" ? "text-emerald-400" : "text-red-400"
                      }`}
                    >
                      {tx.type === "revenue" ? "+" : "-"}$
                      {tx.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* Add Transaction Button */}
      {canEdit && (
        <div>
          {showAddForm ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-card border border-border p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-foreground">
                  {t(lang, "financials.addTransaction")}
                </h3>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="size-6 rounded-full bg-accent flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <X className="size-3.5 text-muted-foreground" weight="bold" />
                </button>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Form to add a new financial transaction. In production, this connects to your Supabase backend.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={addTransaction}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600 transition-colors"
                >
                  <Check className="size-4" weight="bold" />
                  {t(lang, "common.save")}
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 rounded-lg bg-accent text-muted-foreground text-sm font-medium hover:text-foreground transition-colors"
                >
                  {t(lang, "common.cancel")}
                </button>
              </div>
            </motion.div>
          ) : (
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm font-medium hover:bg-emerald-500/20 transition-all"
            >
              <Plus className="size-4" weight="bold" />
              {t(lang, "financials.addTransaction")}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
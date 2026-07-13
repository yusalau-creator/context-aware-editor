import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Leaf,
  Horse,
  Bird,
  Fish,
  Plus,
  X,
  Check,
  CalendarBlank,
  Warning,
} from "@phosphor-icons/react";
import { Language, Role, t } from "@/constants/translations";

interface Props {
  lang: Language;
  role: Role;
}

type ModuleType = "crops" | "livestock" | "poultry" | "aquaculture";

interface Crop {
  id: number;
  name: string;
  area: number;
  planted: string;
  harvest: string;
  status: "growing" | "ready" | "harvested";
}

interface Livestock {
  id: number;
  breed: string;
  count: number;
  weight: number;
  status: "healthy" | "attention" | "sick";
}

interface Poultry {
  id: number;
  breed: string;
  count: number;
  status: "healthy" | "attention";
}

interface Aquaculture {
  id: number;
  species: string;
  count: number;
  waterTemp: number;
  status: "optimal" | "warning";
}

const initialCrops: Crop[] = [
  { id: 1, name: "Maize", area: 5.2, planted: "2025-03-15", harvest: "2025-08-20", status: "growing" },
  { id: 2, name: "Rice", area: 3.8, planted: "2025-04-01", harvest: "2025-09-10", status: "growing" },
  { id: 3, name: "Cassava", area: 2.5, planted: "2025-02-10", harvest: "2025-07-15", status: "ready" },
  { id: 4, name: "Tomatoes", area: 1.2, planted: "2025-05-01", harvest: "2025-07-25", status: "growing" },
];

const initialLivestock: Livestock[] = [
  { id: 1, breed: "Angus Cattle", count: 45, weight: 580, status: "healthy" },
  { id: 2, breed: "Saanen Goats", count: 120, weight: 65, status: "healthy" },
  { id: 3, breed: "Merino Sheep", count: 80, weight: 55, status: "attention" },
];

const initialPoultry: Poultry[] = [
  { id: 1, breed: "Rhode Island Red", count: 350, status: "healthy" },
  { id: 2, breed: "White Leghorn", count: 280, status: "healthy" },
  { id: 3, breed: "Broiler", count: 500, status: "attention" },
];

const initialAquaculture: Aquaculture[] = [
  { id: 1, species: "Tilapia", count: 2500, waterTemp: 27, status: "optimal" },
  { id: 2, species: "Catfish", count: 1800, waterTemp: 29, status: "warning" },
];

const modules: { id: ModuleType; icon: React.ElementType; labelKey: string; color: string }[] = [
  { id: "crops", icon: Leaf, labelKey: "modules.crops", color: "from-emerald-500/20 to-emerald-700/10" },
  { id: "livestock", icon: Horse, labelKey: "modules.livestock", color: "from-amber-500/20 to-amber-700/10" },
  { id: "poultry", icon: Bird, labelKey: "modules.poultry", color: "from-blue-500/20 to-blue-700/10" },
  { id: "aquaculture", icon: Fish, labelKey: "modules.aquaculture", color: "from-cyan-500/20 to-cyan-700/10" },
];

export default function FarmModules({ lang, role }: Props) {
  const [activeModule, setActiveModule] = useState<ModuleType>("crops");
  const [crops, setCrops] = useState<Crop[]>(initialCrops);
  const [livestock, setLivestock] = useState<Livestock[]>(initialLivestock);
  const [poultry, setPoultry] = useState<Poultry[]>(initialPoultry);
  const [aquaculture, setAquaculture] = useState<Aquaculture[]>(initialAquaculture);
  const [showAddForm, setShowAddForm] = useState(false);

  const canEdit = role === "super-admin" || role === "farm-owner" || role === "supervisor";

  const addCrop = () => {
    const newCrop: Crop = {
      id: crops.length + 1,
      name: `Crop #${crops.length + 1}`,
      area: 1.0,
      planted: new Date().toISOString().split("T")[0],
      harvest: new Date(Date.now() + 120 * 86400000).toISOString().split("T")[0],
      status: "growing",
    };
    setCrops([...crops, newCrop]);
    toast.success("Crop added successfully");
    setShowAddForm(false);
  };

  const addLivestock = () => {
    const newItem: Livestock = {
      id: livestock.length + 1,
      breed: `Breed #${livestock.length + 1}`,
      count: 10,
      weight: 100,
      status: "healthy",
    };
    setLivestock([...livestock, newItem]);
    toast.success("Livestock added successfully");
    setShowAddForm(false);
  };

  const addPoultry = () => {
    const newItem: Poultry = {
      id: poultry.length + 1,
      breed: `Breed #${poultry.length + 1}`,
      count: 50,
      status: "healthy",
    };
    setPoultry([...poultry, newItem]);
    toast.success("Poultry added successfully");
    setShowAddForm(false);
  };

  const addAquaculture = () => {
    const newItem: Aquaculture = {
      id: aquaculture.length + 1,
      species: `Species #${aquaculture.length + 1}`,
      count: 500,
      waterTemp: 26,
      status: "optimal",
    };
    setAquaculture([...aquaculture, newItem]);
    toast.success("Aquaculture added successfully");
    setShowAddForm(false);
  };

  const getAddLabel = () => {
    const map: Record<ModuleType, string> = {
      crops: t(lang, "modules.addCrop"),
      livestock: t(lang, "modules.addLivestock"),
      poultry: t(lang, "modules.addPoultry"),
      aquaculture: t(lang, "modules.addAquaculture"),
    };
    return map[activeModule];
  };

  const statusColor = (status: string) => {
    const map: Record<string, string> = {
      growing: "bg-emerald-500/15 text-emerald-400",
      ready: "bg-blue-500/15 text-blue-400",
      harvested: "bg-muted text-muted-foreground",
      healthy: "bg-emerald-500/15 text-emerald-400",
      attention: "bg-amber-500/15 text-amber-400",
      sick: "bg-red-500/15 text-red-400",
      optimal: "bg-emerald-500/15 text-emerald-400",
      warning: "bg-amber-500/15 text-amber-400",
    };
    return map[status] || "bg-muted text-muted-foreground";
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
          {t(lang, "nav.farmModules")}
        </h1>
      </div>

      {/* Module Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {modules.map((mod) => {
          const Icon = mod.icon;
          const isActive = activeModule === mod.id;
          return (
            <button
              key={mod.id}
              onClick={() => {
                setActiveModule(mod.id);
                setShowAddForm(false);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 shrink-0 ${
                isActive
                  ? `bg-gradient-to-br ${mod.color} border border-emerald-500/20 text-white`
                  : "text-muted-foreground hover:text-foreground bg-card border border-border"
              }`}
            >
              <Icon className="size-4" weight={isActive ? "fill" : "regular"} />
              {t(lang, mod.labelKey as any)}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeModule}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          {/* Crops */}
          {activeModule === "crops" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {crops.map((crop) => (
                  <div
                    key={crop.id}
                    className="rounded-xl bg-card border border-border p-4 hover:border-emerald-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Leaf className="size-5 text-emerald-400" weight="fill" />
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor(crop.status)}`}>
                        {crop.status}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-white mb-2">{crop.name}</h3>
                    <div className="space-y-1.5 text-sm text-muted-foreground">
                      <p>{t(lang, "modules.area")}: {crop.area} ha</p>
                      <p className="flex items-center gap-1">
                        <CalendarBlank className="size-3" weight="regular" />
                        {t(lang, "modules.plantingDate")}: {crop.planted}
                      </p>
                      <p className="flex items-center gap-1">
                        <CalendarBlank className="size-3" weight="regular" />
                        {t(lang, "modules.expectedHarvest")}: {crop.harvest}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Livestock */}
          {activeModule === "livestock" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {livestock.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl bg-card border border-border p-4 hover:border-amber-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Horse className="size-5 text-amber-400" weight="fill" />
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-white mb-2">{item.breed}</h3>
                    <div className="space-y-1.5 text-sm text-muted-foreground">
                      <p>{t(lang, "modules.count")}: {item.count}</p>
                      <p>{t(lang, "modules.weight")}: {item.weight} kg</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Poultry */}
          {activeModule === "poultry" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {poultry.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl bg-card border border-border p-4 hover:border-blue-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Bird className="size-5 text-blue-400" weight="fill" />
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-white mb-2">{item.breed}</h3>
                    <div className="space-y-1.5 text-sm text-muted-foreground">
                      <p>{t(lang, "modules.count")}: {item.count}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Aquaculture */}
          {activeModule === "aquaculture" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {aquaculture.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl bg-card border border-border p-4 hover:border-cyan-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Fish className="size-5 text-cyan-400" weight="fill" />
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-white mb-2">{item.species}</h3>
                    <div className="space-y-1.5 text-sm text-muted-foreground">
                      <p>{t(lang, "modules.count")}: {item.count}</p>
                      <p>{t(lang, "modules.waterTemp")}: {item.waterTemp}°C</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Add button */}
          {canEdit && (
            <div className="mt-6">
              {showAddForm ? (
                <div className="rounded-xl bg-card border border-border p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-foreground">{getAddLabel()}</h3>
                    <button
                      onClick={() => setShowAddForm(false)}
                      className="size-6 rounded-full bg-accent flex items-center justify-center hover:bg-muted transition-colors"
                    >
                      <X className="size-3.5 text-muted-foreground" weight="bold" />
                    </button>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    This would open a form to add a new {activeModule} entry. In production, this connects to your Supabase backend.
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={
                        activeModule === "crops"
                          ? addCrop
                          : activeModule === "livestock"
                          ? addLivestock
                          : activeModule === "poultry"
                          ? addPoultry
                          : addAquaculture
                      }
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600 transition-colors"
                    >
                      <Check className="size-4" weight="bold" />
                      {t(lang, "common.save")}
                    </button>
                    <button
                      onClick={() => setShowAddForm(false)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent text-muted-foreground text-sm font-medium hover:text-foreground transition-colors"
                    >
                      {t(lang, "common.cancel")}
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowAddForm(true)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm font-medium hover:bg-emerald-500/20 transition-all"
                >
                  <Plus className="size-4" weight="bold" />
                  {getAddLabel()}
                </button>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  BookmarkSimple,
  CodeSimple,
  CopySimple,
  CheckFat,
  DownloadSimple,
  Eye,
  Lightning,
  PaintBrush,
  TextAa,
  Rows,
  Square,
  ArrowRight,
} from "@phosphor-icons/react";

interface ComponentConfig {
  variant: "default" | "subtle" | "bordered" | "ghost";
  size: "sm" | "md" | "lg";
  radius: "none" | "sm" | "md" | "lg" | "full";
  color: string;
  showIcon: boolean;
  showLabel: boolean;
  label: string;
}

const colorSchemes: { name: string; value: string; active: string; border: string; bg: string }[] = [
  { name: "Rose", value: "rose-500", active: "bg-rose-500/15 text-rose-300 border-rose-500/20", border: "border-rose-500/20", bg: "bg-rose-500/10" },
  { name: "Emerald", value: "emerald-500", active: "bg-emerald-500/15 text-emerald-300 border-emerald-500/20", border: "border-emerald-500/20", bg: "bg-emerald-500/10" },
  { name: "Amber", value: "amber-500", active: "bg-amber-500/15 text-amber-300 border-amber-500/20", border: "border-amber-500/20", bg: "bg-amber-500/10" },
  { name: "Blue", value: "blue-500", active: "bg-blue-500/15 text-blue-300 border-blue-500/20", border: "border-blue-500/20", bg: "bg-blue-500/10" },
  { name: "Violet", value: "violet-500", active: "bg-violet-500/15 text-violet-300 border-violet-500/20", border: "border-violet-500/20", bg: "bg-violet-500/10" },
  { name: "Slate", value: "slate-500", active: "bg-slate-500/15 text-slate-300 border-slate-500/20", border: "border-slate-500/20", bg: "bg-slate-500/10" },
];

const componentTypes = [
  { id: "button" as const, label: "Button", icon: Square },
  { id: "badge" as const, label: "Badge", icon: BookmarkSimple },
  { id: "input" as const, label: "Input", icon: TextAa },
  { id: "card" as const, label: "Card", icon: Rows },
];

type ComponentType = "button" | "badge" | "input" | "card";

function Customizer() {
  const [componentType, setComponentType] = useState<ComponentType>("button");
  const [config, setConfig] = useState<ComponentConfig>({
    variant: "default",
    size: "md",
    radius: "md",
    color: "rose-500",
    showIcon: true,
    showLabel: true,
    label: "Get Started",
  });
  const [copied, setCopied] = useState(false);
  const [previewMode, setPreviewMode] = useState<"preview" | "code">("preview");

  const colorScheme = colorSchemes.find((c) => c.value === config.color) || colorSchemes[0];

  const updateConfig = useCallback(
    <K extends keyof ComponentConfig>(key: K, value: ComponentConfig[K]) => {
      setConfig((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const getButtonClasses = (): string => {
    const sizes = {
      sm: "px-3 py-1.5 text-xs",
      md: "px-4 py-2 text-sm",
      lg: "px-6 py-3 text-base",
    };
    const radii = {
      none: "rounded-none",
      sm: "rounded-md",
      md: "rounded-lg",
      lg: "rounded-xl",
      full: "rounded-full",
    };

    const base = `${sizes[config.size]} ${radii[config.radius]} font-medium transition-all duration-200 inline-flex items-center gap-2`;

    switch (config.variant) {
      case "default":
        return `${base} bg-${config.color} text-white hover:opacity-90`;
      case "subtle":
        return `${base} ${colorScheme.bg} text-${config.color.replace("500", "300")} hover:${colorScheme.bg.replace("10", "20")}`;
      case "bordered":
        return `${base} bg-transparent border ${colorScheme.border} text-${config.color.replace("500", "300")} hover:${colorScheme.bg}`;
      case "ghost":
        return `${base} bg-transparent text-${config.color.replace("500", "300")} hover:${colorScheme.bg}`;
      default:
        return base;
    }
  };

  const getBadgeClasses = (): string => {
    const sizes = {
      sm: "px-2 py-0.5 text-[10px]",
      md: "px-2.5 py-1 text-xs",
      lg: "px-3 py-1.5 text-sm",
    };
    const radii = {
      none: "rounded-none",
      sm: "rounded",
      md: "rounded-md",
      lg: "rounded-lg",
      full: "rounded-full",
    };

    const base = `${sizes[config.size]} ${radii[config.radius]} font-medium inline-flex items-center gap-1.5`;

    switch (config.variant) {
      case "default":
        return `${base} bg-${config.color} text-white`;
      case "subtle":
        return `${base} ${colorScheme.bg} text-${config.color.replace("500", "300")}`;
      case "bordered":
        return `${base} bg-transparent border ${colorScheme.border} text-${config.color.replace("500", "300")}`;
      case "ghost":
        return `${base} bg-transparent text-${config.color.replace("500", "300")}`;
      default:
        return base;
    }
  };

  const getInputClasses = (): string => {
    const sizes = {
      sm: "px-2.5 py-1.5 text-xs",
      md: "px-3 py-2 text-sm",
      lg: "px-4 py-3 text-base",
    };
    const radii = {
      none: "rounded-none",
      sm: "rounded-md",
      md: "rounded-lg",
      lg: "rounded-xl",
      full: "rounded-full",
    };

    const base = `${sizes[config.size]} ${radii[config.radius]} w-full bg-slate-950/50 border text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-1 transition-colors`;

    switch (config.variant) {
      case "default":
        return `${base} border-${config.color}/50 focus:border-${config.color} focus:ring-${config.color}/30`;
      case "subtle":
        return `${base} border-slate-700 focus:border-${config.color} focus:ring-${config.color}/20`;
      case "bordered":
        return `${base} border-${config.color}/30 focus:border-${config.color} focus:ring-${config.color}/20`;
      case "ghost":
        return `${base} border-transparent bg-slate-900/30 focus:border-${config.color} focus:ring-${config.color}/20`;
      default:
        return base;
    }
  };

  const getCardClasses = (): string => {
    const radii = {
      none: "rounded-none",
      sm: "rounded-lg",
      md: "rounded-xl",
      lg: "rounded-2xl",
      full: "rounded-3xl",
    };

    const base = `${radii[config.radius]} p-${config.size === "sm" ? "4" : config.size === "md" ? "6" : "8"} transition-all duration-200`;

    switch (config.variant) {
      case "default":
        return `${base} bg-${config.color}/10 border border-${config.color}/20`;
      case "subtle":
        return `${base} bg-slate-900/60 border border-slate-800/60`;
      case "bordered":
        return `${base} bg-transparent border-2 border-${config.color}/30`;
      case "ghost":
        return `${base} bg-transparent border border-transparent hover:bg-slate-900/30`;
      default:
        return base;
    }
  };

  const renderPreview = () => {
    switch (componentType) {
      case "button":
        return (
          <button className={getButtonClasses()}>
            {config.showIcon && <Lightning className="size-4" />}
            {config.showLabel && <span>{config.label}</span>}
          </button>
        );
      case "badge":
        return (
          <span className={getBadgeClasses()}>
            {config.showIcon && <Lightning className="size-3" />}
            {config.showLabel && <span>{config.label}</span>}
          </span>
        );
      case "input":
        return (
          <input
            placeholder={config.label}
            className={getInputClasses()}
            readOnly
          />
        );
      case "card":
        return (
          <div className={getCardClasses()}>
            <div className="flex items-center gap-3">
              {config.showIcon && (
                <div className="size-10 rounded-lg bg-slate-800/50 flex items-center justify-center">
                  <Lightning className="size-5 text-slate-400" />
                </div>
              )}
              {config.showLabel && (
                <div>
                  <p className="text-sm font-medium text-slate-200">
                    {config.label}
                  </p>
                  <p className="text-xs text-slate-500">
                    Customizable component preview
                  </p>
                </div>
              )}
            </div>
          </div>
        );
    }
  };

  const getCodeSnippet = (): string => {
    const tw = (() => {
      switch (componentType) {
        case "button":
          return getButtonClasses();
        case "badge":
          return getBadgeClasses();
        case "input":
          return getInputClasses();
        case "card":
          return getCardClasses();
      }
    })();

    const tag = componentType === "input" ? "input" : componentType === "card" ? "div" : "button";
    const children = componentType === "input"
      ? `placeholder="${config.label}"`
      : `${config.showIcon ? `<Lightning className="size-${componentType === "badge" ? "3" : "4"}" />
  ` : ""}${config.showLabel ? `<span>${config.label}</span>` : ""}`;

    return `<${tag} className="${tw}">
  ${children}
</${tag}>`;
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(getCodeSnippet());
      setCopied(true);
      toast.success("Code snippet copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy code");
    }
  };

  const handleExport = () => {
    const blob = new Blob([getCodeSnippet()], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${componentType}-${config.variant}.tsx`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Component exported!");
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-rose-500/20 border border-violet-500/10 flex items-center justify-center">
            <BookmarkSimple className="size-5 text-violet-400" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-white">
              Customizer
            </h1>
            <p className="text-sm text-slate-400">
              Design and export error state components with live preview
            </p>
          </div>
        </div>
      </div>

      {/* Component Type Tabs */}
      <div className="flex items-center gap-2">
        {componentTypes.map((ct) => {
          const Icon = ct.icon;
          const isActive = componentType === ct.id;
          return (
            <button
              key={ct.id}
              onClick={() => setComponentType(ct.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-violet-500/10 text-violet-300 border border-violet-500/15"
                  : "bg-slate-900/50 text-slate-400 border border-slate-800/50 hover:text-slate-200"
              }`}
            >
              <Icon className="size-4" />
              {ct.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Controls */}
        <div className="lg:col-span-2 space-y-5">
          {/* Variant */}
          <div>
            <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
              Variant
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(["default", "subtle", "bordered", "ghost"] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => updateConfig("variant", v)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all duration-200 ${
                    config.variant === v
                      ? colorScheme.active
                      : "bg-slate-900/50 text-slate-400 border border-slate-800/50 hover:text-slate-200"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div>
            <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
              Size
            </h3>
            <div className="flex gap-1.5">
              {(["sm", "md", "lg"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => updateConfig("size", s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium uppercase transition-all duration-200 ${
                    config.size === s
                      ? colorScheme.active
                      : "bg-slate-900/50 text-slate-400 border border-slate-800/50 hover:text-slate-200"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Radius */}
          <div>
            <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
              Radius
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(["none", "sm", "md", "lg", "full"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => updateConfig("radius", r)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all duration-200 ${
                    config.radius === r
                      ? colorScheme.active
                      : "bg-slate-900/50 text-slate-400 border border-slate-800/50 hover:text-slate-200"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div>
            <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
              Color
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {colorSchemes.map((c) => (
                <button
                  key={c.name}
                  onClick={() => updateConfig("color", c.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                    config.color === c.value
                      ? c.active
                      : "bg-slate-900/50 text-slate-400 border border-slate-800/50 hover:text-slate-200"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-3">
            <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Options
            </h3>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={config.showIcon}
                onChange={(e) => updateConfig("showIcon", e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-8 h-4 rounded-full bg-slate-800 peer-checked:bg-violet-500/50 relative transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-slate-300 after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:after:translate-x-4" />
              <span className="text-xs text-slate-400">Show icon</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={config.showLabel}
                onChange={(e) => updateConfig("showLabel", e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-8 h-4 rounded-full bg-slate-800 peer-checked:bg-violet-500/50 relative transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-slate-300 after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:after:translate-x-4" />
              <span className="text-xs text-slate-400">Show label</span>
            </label>
          </div>

          {/* Label */}
          <div>
            <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
              Label
            </h3>
            <input
              value={config.label}
              onChange={(e) => updateConfig("label", e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950/50 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500"
            />
          </div>
        </div>

        {/* Preview & Code */}
        <div className="lg:col-span-3 space-y-4">
          {/* Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 bg-slate-900/50 border border-slate-800/50 rounded-lg p-0.5">
              <button
                onClick={() => setPreviewMode("preview")}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  previewMode === "preview"
                    ? "bg-slate-800 text-slate-200 shadow-sm"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <Eye className="size-3.5 inline mr-1" />
                Preview
              </button>
              <button
                onClick={() => setPreviewMode("code")}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  previewMode === "code"
                    ? "bg-slate-800 text-slate-200 shadow-sm"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <CodeSimple className="size-3.5 inline mr-1" />
                Code
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-900/50 text-slate-400 border border-slate-800/50 hover:text-slate-200 transition-colors"
              >
                {copied ? (
                  <CheckFat className="size-3.5 text-emerald-400" />
                ) : (
                  <CopySimple className="size-3.5" />
                )}
                {copied ? "Copied!" : "Copy"}
              </button>
              <button
                onClick={handleExport}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-violet-500/10 text-violet-300 border border-violet-500/20 hover:bg-violet-500/20 transition-colors"
              >
                <DownloadSimple className="size-3.5" />
                Export
              </button>
            </div>
          </div>

          {/* Preview */}
          <motion.div
            key={`${previewMode}-${componentType}-${config.variant}-${config.size}-${config.radius}-${config.color}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="bg-slate-900/60 border border-slate-800/60 rounded-xl min-h-[200px] flex items-center justify-center p-6"
          >
            {previewMode === "preview" ? (
              <div className="flex items-center justify-center w-full">
                {renderPreview()}
              </div>
            ) : (
              <pre className="text-xs text-slate-300 font-mono leading-relaxed whitespace-pre-wrap w-full overflow-x-auto">
                {getCodeSnippet()}
              </pre>
            )}
          </motion.div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/30 border border-slate-800/40">
            <PaintBrush className="size-4 text-violet-400/70" />
            <span className="text-xs text-slate-500">
              Tweak any property and export the generated Tailwind component directly.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Customizer;
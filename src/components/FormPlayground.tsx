import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Palette,
  CheckCircle,
  WarningCircle,
  CopySimple,
  CheckFat,
  ArrowRight,
  Eye,
  EyeSlash,
  X,
} from "@phosphor-icons/react";

type ValidationStyle = "inline" | "tooltip" | "summary" | "toast";

interface FieldState {
  value: string;
  touched: boolean;
  error: string | null;
}

function validateField(name: string, value: string): string | null {
  switch (name) {
    case "email":
      if (!value) return "Email is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        return "Please enter a valid email address";
      return null;
    case "password":
      if (!value) return "Password is required";
      if (value.length < 8) return "Password must be at least 8 characters";
      if (!/[A-Z]/.test(value))
        return "Password needs at least one uppercase letter";
      if (!/[0-9]/.test(value)) return "Password needs at least one number";
      return null;
    case "username":
      if (!value) return "Username is required";
      if (value.length < 3) return "Username must be at least 3 characters";
      if (!/^[a-zA-Z0-9_]+$/.test(value))
        return "Username can only contain letters, numbers, and underscores";
      return null;
    default:
      return null;
  }
}

const validationStyles: { id: ValidationStyle; label: string }[] = [
  { id: "inline", label: "Inline" },
  { id: "tooltip", label: "Tooltip" },
  { id: "summary", label: "Summary" },
  { id: "toast", label: "Toast" },
];

function FormPlayground() {
  const [fields, setFields] = useState<Record<string, FieldState>>({
    email: { value: "", touched: false, error: null },
    password: { value: "", touched: false, error: null },
    username: { value: "", touched: false, error: null },
  });
  const [validationStyle, setValidationStyle] = useState<ValidationStyle>("inline");
  const [showGood, setShowGood] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = useCallback(
    (name: string, value: string) => {
      const error = validateField(name, value);
      setFields((prev) => ({
        ...prev,
        [name]: { value, touched: true, error },
      }));
      setSubmitted(false);
    },
    []
  );

  const handleBlur = useCallback((name: string) => {
    setFields((prev) => {
      const field = prev[name];
      const error = validateField(name, field.value);
      return { ...prev, [name]: { ...field, touched: true, error } };
    });
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const newFields = { ...fields };
      let hasErrors = false;
      Object.keys(newFields).forEach((name) => {
        const error = validateField(name, newFields[name].value);
        newFields[name] = { ...newFields[name], touched: true, error };
        if (error) hasErrors = true;
      });
      setFields(newFields);

      if (validationStyle === "toast" && hasErrors) {
        toast.error("Please fix the form errors before continuing", {
          description: Object.values(newFields)
            .filter((f) => f.error)
            .map((f) => f.error)
            .join(", "),
        });
      } else if (!hasErrors) {
        setSubmitted(true);
        toast.success("Form submitted successfully!");
      }
    },
    [fields, validationStyle]
  );

  const getError = (name: string): string | null => {
    const field = fields[name];
    if (!field.touched || !field.error) return null;
    return field.error;
  };

  const getGoodMessage = (name: string, error: string): string => {
    const msgs: Record<string, string> = {
      "Email is required": "What's your email address? We'll never share it.",
      "Please enter a valid email address": "Hmm, that doesn't look quite right. Try something like name@domain.com",
      "Password is required": "Choose a strong password (8+ characters, uppercase, number)",
      "Password must be at least 8 characters": "Nearly there! Just a few more characters to make it secure.",
      "Password needs at least one uppercase letter": "Add an uppercase letter to make your password stronger",
      "Password needs at least one number": "One more thing — add a number to your password",
      "Username is required": "Pick a username that represents you",
      "Username must be at least 3 characters": "Short but sweet — just a couple more characters!",
      "Username can only contain letters, numbers, and underscores": "Letters, numbers, and underscores only please",
    };
    return msgs[error] || error;
  };

  const getCodeSnippet = (): string => {
    const good = showGood;
    const borderClass = good ? "border-amber-500/50" : "border-rose-500/50";
    const textClass = good ? "text-amber-400" : "text-rose-400";
    const emailMsg = good ? "What's your email?" : "Email is required";
    const emailInvalid = good ? "Hmm, that doesn't look right" : "Invalid email";
    const NL = String.fromCharCode(10);

    let result = "";
    result += 'const [value, setValue] = useState("");' + NL;
    result += 'const [error, setError] = useState<string | null>(null);' + NL;
    result += "const [touched, setTouched] = useState(false);" + NL;
    result += NL;
    result += "function validate(value: string): string | null {" + NL;
    result += '  if (!value) return "' + emailMsg + '";' + NL;
    result += '  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value))' + NL;
    result += '    return "' + emailInvalid + '";' + NL;
    result += "  return null;" + NL;
    result += "}" + NL;
    result += NL;

    if (validationStyle === "inline") {
      result += "<input" + NL;
      result += "  value={value}" + NL;
      result += "  onChange={(e) => {" + NL;
      result += "    setValue(e.target.value);" + NL;
      result += "    setError(validate(e.target.value));" + NL;
      result += "  }}" + NL;
      result += "  onBlur={() => setTouched(true)}" + NL;
      result += "  className={cn(" + NL;
      result += '    "w-full rounded-lg border px-3 py-2 text-sm",' + NL;
      result += "    touched && error" + NL;
      result += '      ? "' + borderClass + '"' + NL;
      result += '      : "border-slate-700"' + NL;
      result += "  )}" + NL;
      result += "/>" + NL;
      result += "{touched && error && (" + NL;
      result += '  <p className="text-xs mt-1 ' + textClass + '">' + NL;
      result += "    {error}" + NL;
      result += "  </p>" + NL;
      result += ")}";
    }

    return result;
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

  const renderError = (name: string) => {
    const error = getError(name);
    if (!error) return null;

    const displayMessage = showGood ? getGoodMessage(name, error) : error;

    if (validationStyle === "tooltip") {
      return (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -top-8 left-0 right-0 z-10"
        >
          <div className="bg-slate-800 text-xs text-slate-200 px-2.5 py-1.5 rounded-lg shadow-lg border border-slate-700">
            {displayMessage}
          </div>
        </motion.div>
      );
    }

    if (validationStyle === "summary" || validationStyle === "toast") {
      return null;
    }

    return (
      <motion.p
        initial={{ opacity: 0, y: -2 }}
        animate={{ opacity: 1, y: 0 }}
        className={`text-xs mt-1 ${
          showGood ? "text-amber-400" : "text-rose-400"
        }`}
      >
        {displayMessage}
      </motion.p>
    );
  };

  const summaryErrors = Object.keys(fields)
    .map((name) => getError(name))
    .filter(Boolean);

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/10 flex items-center justify-center">
            <Palette className="size-5 text-emerald-400" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-white">
              Form Playground
            </h1>
            <p className="text-sm text-slate-400">
              Craft validation messages that users actually appreciate
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="space-y-4">
          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider mr-1">
              Style:
            </span>
            {validationStyles.map((s) => (
              <button
                key={s.id}
                onClick={() => setValidationStyle(s.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
                  validationStyle === s.id
                    ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/20"
                    : "bg-slate-900/50 text-slate-400 border border-slate-800/50 hover:text-slate-200"
                }`}
              >
                {s.label}
              </button>
            ))}
            <div className="ml-auto">
              <button
                onClick={() => setShowGood(!showGood)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
                  showGood
                    ? "bg-amber-500/15 text-amber-300 border border-amber-500/20"
                    : "bg-slate-900/50 text-slate-400 border border-slate-800/50 hover:text-slate-200"
                }`}
              >
                {showGood ? <Eye className="size-3.5" /> : <EyeSlash className="size-3.5" />}
                {showGood ? "Good UX" : "Bad UX"}
              </button>
            </div>
          </div>

          {/* Form Card */}
          <form
            onSubmit={handleSubmit}
            className="bg-slate-900/60 border border-slate-800/60 rounded-xl p-6 space-y-5"
          >
            {/* Username */}
            <div className="space-y-1 relative">
              <label className="text-xs font-medium text-slate-400">
                Username
              </label>
              <input
                value={fields.username.value}
                onChange={(e) => handleChange("username", e.target.value)}
                onBlur={() => handleBlur("username")}
                placeholder="your_username"
                className={`w-full rounded-lg border bg-slate-950/50 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 transition-colors ${
                  fields.username.touched && fields.username.error
                    ? showGood
                      ? "border-amber-500/50"
                      : "border-rose-500/50"
                    : "border-slate-700 focus:border-slate-500"
                } focus:outline-none focus:ring-1 focus:ring-slate-500`}
              />
              {renderError("username")}
            </div>

            {/* Email */}
            <div className="space-y-1 relative">
              <label className="text-xs font-medium text-slate-400">
                Email
              </label>
              <input
                value={fields.email.value}
                onChange={(e) => handleChange("email", e.target.value)}
                onBlur={() => handleBlur("email")}
                placeholder="name@domain.com"
                className={`w-full rounded-lg border bg-slate-950/50 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 transition-colors ${
                  fields.email.touched && fields.email.error
                    ? showGood
                      ? "border-amber-500/50"
                      : "border-rose-500/50"
                    : "border-slate-700 focus:border-slate-500"
                } focus:outline-none focus:ring-1 focus:ring-slate-500`}
              />
              {renderError("email")}
            </div>

            {/* Password */}
            <div className="space-y-1 relative">
              <label className="text-xs font-medium text-slate-400">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={fields.password.value}
                  onChange={(e) => handleChange("password", e.target.value)}
                  onBlur={() => handleBlur("password")}
                  placeholder="Min. 8 chars, uppercase, number"
                  className={`w-full rounded-lg border bg-slate-950/50 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 transition-colors ${
                    fields.password.touched && fields.password.error
                      ? showGood
                        ? "border-amber-500/50"
                        : "border-rose-500/50"
                      : "border-slate-700 focus:border-slate-500"
                  } focus:outline-none focus:ring-1 focus:ring-slate-500 pr-9`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? (
                    <EyeSlash className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
              {renderError("password")}
            </div>

            {/* Summary */}
            {validationStyle === "summary" && summaryErrors.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="bg-rose-500/5 border border-rose-500/15 rounded-lg p-3 space-y-1"
              >
                <p className="text-xs font-medium text-rose-400">
                  Please fix the following errors:
                </p>
                <ul className="text-xs text-rose-300/80 space-y-0.5 list-disc list-inside">
                  {summaryErrors.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </motion.div>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors"
            >
              {submitted ? (
                <>
                  <CheckFat className="size-4" />
                  Submitted!
                </>
              ) : (
                <>
                  Submit
                  <ArrowRight className="size-4" />
                </>
              )}
            </button>
          </form>

          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/5 border border-emerald-500/15"
            >
              <CheckCircle className="size-4 text-emerald-400" />
              <span className="text-xs text-emerald-300">
                Form submitted — great validation UX!
              </span>
            </motion.div>
          )}
        </div>

        {/* Code Output */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-slate-300 uppercase tracking-wider">
              Live Code
            </h2>
            <button
              onClick={handleCopyCode}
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
          <pre className="bg-slate-950/80 border border-slate-800/60 rounded-xl p-4 text-xs text-slate-300 font-mono leading-relaxed overflow-x-auto min-h-[300px] whitespace-pre-wrap">
            {getCodeSnippet()}
          </pre>

          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/30 border border-slate-800/40">
            <CheckFat className="size-4 text-emerald-400/70" />
            <span className="text-xs text-slate-500">
              Toggle between{" "}
              <strong className="text-slate-300">Bad UX</strong> (hostile
              messages) and{" "}
              <strong className="text-slate-300">Good UX</strong> (empathetic
              guidance)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FormPlayground;
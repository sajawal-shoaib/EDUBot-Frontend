/**
 * Shared color tokens, matching the palette already established
 * across the landing page (features, dashboard preview, testimonials).
 *
 * Each entry pairs a soft background with a matching icon/text color,
 * used for feature icons, badges, and stat cards. Dark-mode variants
 * are included so these stay legible when the "dark" class is active
 * on <html> (see hooks/use-theme.js).
 */
export const FEATURE_COLORS = {
  indigo: {
    bg: "bg-indigo-100 dark:bg-indigo-500/20",
    text: "text-indigo-600 dark:text-indigo-300",
    solid: "bg-indigo-600",
    solidHover: "hover:bg-indigo-700",
    ring: "ring-indigo-600",
  },
  cyan: {
    bg: "bg-cyan-100 dark:bg-cyan-500/20",
    text: "text-cyan-600 dark:text-cyan-300",
    solid: "bg-cyan-600",
    solidHover: "hover:bg-cyan-700",
    ring: "ring-cyan-600",
  },
  orange: {
    bg: "bg-orange-100 dark:bg-orange-500/20",
    text: "text-orange-600 dark:text-orange-300",
    solid: "bg-orange-600",
    solidHover: "hover:bg-orange-700",
    ring: "ring-orange-600",
  },
  emerald: {
    bg: "bg-emerald-100 dark:bg-emerald-500/20",
    text: "text-emerald-600 dark:text-emerald-300",
    solid: "bg-emerald-600",
    solidHover: "hover:bg-emerald-700",
    ring: "ring-emerald-600",
  },
  pink: {
    bg: "bg-pink-100 dark:bg-pink-500/20",
    text: "text-pink-600 dark:text-pink-300",
    solid: "bg-pink-600",
    solidHover: "hover:bg-pink-700",
    ring: "ring-pink-600",
  },
  violet: {
    bg: "bg-violet-100 dark:bg-violet-500/20",
    text: "text-violet-600 dark:text-violet-300",
    solid: "bg-violet-600",
    solidHover: "hover:bg-violet-700",
    ring: "ring-violet-600",
  },
  slate: {
    bg: "bg-slate-100 dark:bg-slate-700",
    text: "text-slate-600 dark:text-slate-300",
    solid: "bg-slate-900",
    solidHover: "hover:bg-slate-800",
    ring: "ring-slate-900",
  },
  red: {
    bg: "bg-red-100 dark:bg-red-500/20",
    text: "text-red-600 dark:text-red-300",
    solid: "bg-red-600",
    solidHover: "hover:bg-red-700",
    ring: "ring-red-600",
  },
};

/** Brand primary, used for buttons, active nav states, and the logo mark. */
export const BRAND = {
  primary: "indigo",
  primaryHex: "#4f46e5",
};

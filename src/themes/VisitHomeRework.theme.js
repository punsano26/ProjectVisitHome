/**
 * Visit Home Rework - Theme Tokens & Class Presets
 *
 * System-based Light & Premium Deep Navy Dark Mode
 * Synchronized with DaisyUI v5 themes (`visithome-light` / `visithome-dark`)
 * and Tailwind CSS v4 `@theme` navy tokens in `src/assets/css/main.css`.
 */

export const VISIT_HOME_THEME = {
  daisyThemes: {
    light: "visithome-light",
    dark: "visithome-dark",
  },
  palette: {
    light: {
      canvas: "#f8fafc",
      chrome: "#ffffff",
      surface: "#ffffff",
      interactive: "#f1f5f9",
      border: "#e2e8f0",
      borderStrong: "#cbd5e1",
      textPrimary: "#0f172a",
      textSecondary: "#475569",
      textMuted: "#94a3b8",
      primary: "#4338ca",
      success: "#10b981",
      warning: "#f59e0b",
      danger: "#ef4444",
    },
    dark: {
      canvas: "#070d1f",
      chrome: "#0b1530",
      surface: "#101d3d",
      interactive: "#16264d",
      border: "#1f3466",
      borderStrong: "#2b4685",
      textPrimary: "#f1f5f9",
      textSecondary: "#cbd5e1",
      textMuted: "#94a3b8",
      primary: "#6366f1",
      success: "#10b981",
      warning: "#fbbf24",
      danger: "#f43f5e",
    },
  },
};

export const THEME_CLASSES = {
  surfaceCard:
    "bg-white dark:bg-navy-850 border border-slate-200 dark:border-navy-700 shadow-sm dark:shadow-lg dark:shadow-navy-950/40",
  modalBox:
    "modal-box bg-white dark:bg-navy-850 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-navy-700 shadow-xl",
  input:
    "input bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 dark:focus:border-indigo-400",
  select:
    "select bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100 focus:border-indigo-500 dark:focus:border-indigo-400",
  textarea:
    "textarea bg-white dark:bg-navy-800 border-slate-300 dark:border-navy-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 dark:focus:border-indigo-400",
  dropdownMenu:
    "dropdown-content menu bg-white dark:bg-navy-850 border border-slate-200 dark:border-navy-700 text-slate-800 dark:text-slate-100 rounded-box z-1 w-52 p-2 shadow-md dark:shadow-navy-950/60",
  tableWrapper:
    "overflow-x-auto rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-850 shadow-sm",
  tableHead:
    "bg-slate-100/80 dark:bg-navy-900/90 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-navy-700",
  tableRowHover:
    "border-b border-slate-100 dark:border-navy-800 hover:bg-slate-50 dark:hover:bg-navy-800/70 text-slate-800 dark:text-slate-200 transition-colors",
  btnCancel:
    "btn border-0 bg-red-500 text-white hover:bg-red-600 dark:bg-rose-600 dark:hover:bg-rose-500",
  btnSave:
    "btn border-0 bg-emerald-500 text-white hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500",
  requiredMark: "text-red-600 dark:text-rose-400",
};

export default VISIT_HOME_THEME;

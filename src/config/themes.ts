export const themes = {
  warm: {
    primary: "#8B4513",     // Saddle brown
    secondary: "#D2691E",   // Chocolate
    accent: "#CD853F",      // Peru
    background: "#FFF8F0",  // Warm white
    surface: "#FFFFFF",
    text: "#2C1810",        // Dark brown
    textMuted: "#6B4C3B",
    border: "#E8D5C4",
    heroOverlay: "from-amber-900/70 to-amber-800/50",
    buttonBg: "bg-amber-800 hover:bg-amber-900",
    buttonText: "text-white",
    starColor: "text-amber-500",
  },
  modern: {
    primary: "#1E3A5F",     // Navy
    secondary: "#2563EB",   // Blue
    accent: "#3B82F6",      // Light blue
    background: "#F8FAFC",  // Cool white
    surface: "#FFFFFF",
    text: "#0F172A",        // Slate 900
    textMuted: "#64748B",   // Slate 500
    border: "#E2E8F0",
    heroOverlay: "from-slate-900/80 to-blue-900/60",
    buttonBg: "bg-blue-600 hover:bg-blue-700",
    buttonText: "text-white",
    starColor: "text-yellow-400",
  },
  clean: {
    primary: "#18181B",     // Zinc 900
    secondary: "#3F3F46",   // Zinc 700
    accent: "#10B981",      // Emerald
    background: "#FFFFFF",
    surface: "#F4F4F5",     // Zinc 100
    text: "#18181B",
    textMuted: "#71717A",   // Zinc 500
    border: "#E4E4E7",
    heroOverlay: "from-zinc-900/80 to-zinc-800/60",
    buttonBg: "bg-zinc-900 hover:bg-zinc-800",
    buttonText: "text-white",
    starColor: "text-emerald-500",
  },
} as const;

export type ThemeName = keyof typeof themes;

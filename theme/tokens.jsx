// /theme/tokens.jsx
// MBI Design Tokens (LIGHT-FIRST) aligned to provided palette.
// Palette refs:
// - Background Main:  #f5f8fb
// - Background 2nd:   #e7f5ff
// - Brand Primary:    #0059b3
// - Title Bold Blue:  #004aad
// - Accent (light):   #e7f5ff

// ---------- Colors ----------
export const colors = {
  // Light surfaces
  bg: {
    base:    "#f5f8fb", // app background (your "BACKGROUND - Main")
    surface: "#ffffff", // neutral surface
    card:    "#ffffff", // card tiles
    raised:  "#ffffff", // elevated card
    alt:     "#e7f5ff", // your secondary background
  },

  // Text on light backgrounds
  text: {
    primary:   "#0b1220", // near-black for strong contrast
    secondary: "#334155", // slate-700
    muted:     "#64748b", // slate-500
    inverse:   "#ffffff", // text on dark chips/buttons
    title:     "#004aad", // your "Font - Title Bold" blue
  },

  // Borders / lines
  line: {
    subtle:  "#e5e7eb",  // gray-200
    default: "#d1d5db",  // gray-300
    strong:  "#94a3b8",  // slate-400
  },

  // Brand
  brand: {
    primary:    "#0059b3", // main brand
    primary700: "#004aad", // pressed/headers (your title blue)
    primary900: "#003a7a", // deeper brand for focus rings, high-contrast
  },

  // Semantic (keep distinct from brand)
  state: {
    success: "#16a34a", // green-600
    warn:    "#d97706", // amber-600
    danger:  "#dc2626", // red-600
    info:    "#2563eb", // blue-600
  },

  // Charts (pleasant, brand-friendly hues)
  chart: {
    pos:     "#22c55e",  // green-500
    neg:     "#ef4444",  // red-500
    neutral: "#60a5fa",  // blue-400
    accentA: "#a78bfa",  // violet-400
    accentB: "#f472b6",  // pink-400
  },
};

// ---------- Spacing (dp) ----------
export const spacing = {
  xxs: 4,
  xs:  8,
  sm:  12,
  md:  16,
  lg:  24,
  xl:  32,
  xxl: 40,
};

// ---------- Radius ----------
export const radius = {
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   24,
  pill: 999,
};

// ---------- Typography ----------
// NOTE: load fonts via expo-font and ensure these family names match.
// Titles/Subtitles = Montserrat; Data/Misc = Nexa; fallback to System.
export const type = {
  family: {
    title:   "Montserrat",
    data:    "Nexa",
    regular: "System",
    medium:  "System",
    bold:    "System",
  },
  size: {
    h1: 28,
    h2: 22,
    h3: 18,
    body: 15,
    small: 13,
    tiny: 11,
  },
  lineHeight: {
    tight:   1.15,
    snug:    1.25,
    normal:  1.3,
    relaxed: 1.45,
  },
  weight: {
    regular: "400",
    medium:  "600",
    bold:    "700",
  },
  shadow: {
    sm: { elevation: 1, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 4, shadowOffset:{ width:0, height:1 } },
    md: { elevation: 2, shadowColor: "#000", shadowOpacity: 0.07, shadowRadius: 6, shadowOffset:{ width:0, height:2 } },
    lg: { elevation: 4, shadowColor: "#000", shadowOpacity: 0.10, shadowRadius: 12,shadowOffset:{ width:0, height:6 } },
  },
};

// ---------- Elevation / Shadows ----------
export const shadow = {
  card:   { shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 8,  shadowOffset:{ width:0, height:2 }, elevation: 2 },
  raised: { shadowColor: "#000", shadowOpacity: 0.10, shadowRadius: 12, shadowOffset:{ width:0, height:6 }, elevation: 4 },
  elevation: (level = 2) => ({ elevation: level }),
};

// ---------- Opacity ----------
export const opacity = {
  disabled: 0.5,
  muted:    0.7,
  pressed:  0.85,
};

// ---------- Tones (surface presets) ----------
export const tones = {
  default: {
    bg: colors.bg.card,
    fg: colors.text.primary,
    border: colors.line.default,
  },
  // Semantic card backgrounds that still work on light UI
  success: { bg: "#ecfdf5", fg: colors.state.success, border: "#a7f3d0" },
  warn:    { bg: "#fffbeb", fg: colors.state.warn,    border: "#fde68a" },
  danger:  { bg: "#fef2f2", fg: colors.state.danger,  border: "#fecaca" },
  info:    { bg: "#eff6ff", fg: colors.state.info,    border: "#bfdbfe" },
  brand:   { bg: "#e7f5ff", fg: colors.brand.primary, border: "#cfe9ff" }, // your accent-light
};

// ---------- Z-index ----------
export const z = {
  base: 0,
  raised: 10,
  modal: 100,
  toast: 200,
  overlay: 300,
};

// Aggregate export
const tokens = { colors, spacing, radius, type, shadow, opacity, tones, z };
export default tokens;

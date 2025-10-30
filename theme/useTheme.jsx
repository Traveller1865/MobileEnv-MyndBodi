// /theme/useTheme.jsx
// Theme hook + provider for MBI (light-first).
// Exposes tokens + computed helpers: tones, contrast helpers, pressable styles.

import React, { createContext, useContext, useMemo, useState, useCallback } from "react";
import tokensLight, { colors as lightColors, tones as lightTones } from "./tokens.jsx";

// --- Optional dark stub (can be swapped later) ---
const tokensDark = {
  ...tokensLight,
  colors: {
    ...tokensLight.colors,
    bg: {
      base:    "#0b1220",
      surface: "#0f172a",
      card:    "#111827",
      raised:  "#131c2e",
      alt:     "#0b1827",
    },
    text: {
      primary:   "#e5e7eb",
      secondary: "#cbd5e1",
      muted:     "#94a3b8",
      inverse:   "#0b1220",
      title:     "#e5e7eb",
    },
    line: {
      subtle:  "#1f2937",
      default: "#243244",
      strong:  "#334155",
    },
    brand: {
      primary:    lightColors.brand.primary,
      primary700: lightColors.brand.primary700,
      primary900: lightColors.brand.primary900,
    },
  },
  tones: {
    ...lightTones,
    default: { bg: "#111827", fg: "#e5e7eb", border: "#243244" },
    brand:   { bg: "#0b1f2b", fg: lightColors.brand.primary, border: "#12345633" },
    success: { bg: "#06261c", fg: "#10b981", border: "#14532d" },
    warn:    { bg: "#2b1e07", fg: "#f59e0b", border: "#713f12" },
    danger:  { bg: "#2b0e0e", fg: "#ef4444", border: "#7f1d1d" },
    info:    { bg: "#0b1f36", fg: "#60a5fa", border: "#1c3f68" },
  },
};

// ---------- Utils ----------
const clamp01 = (n) => Math.min(1, Math.max(0, n));
const hexToRgb = (hex) => {
  const h = hex.replace("#", "");
  const bigint = parseInt(h.length === 3 ? h.split("").map((c)=>c+c).join("") : h, 16);
  return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 };
};
const rgbToHex = ({ r, g, b }) =>
  "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");

const mix = (hex1, hex2, amount = 0.5) => {
  const a = hexToRgb(hex1), b = hexToRgb(hex2);
  const t = clamp01(amount);
  return rgbToHex({
    r: Math.round(a.r + (b.r - a.r) * t),
    g: Math.round(a.g + (b.g - a.g) * t),
    b: Math.round(a.b + (b.b - a.b) * t),
  });
};

const alpha = (hex, a = 0.5) => {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${clamp01(a)})`;
};

// WCAG-ish relative luminance
const luminance = (hex) => {
  const { r, g, b } = hexToRgb(hex);
  const srgb = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
};
const contrastRatio = (hexA, hexB) => {
  const L1 = luminance(hexA), L2 = luminance(hexB);
  const [hi, lo] = L1 > L2 ? [L1, L2] : [L2, L1];
  return (hi + 0.05) / (lo + 0.05);
};
const bestTextOn = (bgHex, lightHex = "#ffffff", darkHex = "#0b1220") =>
  contrastRatio(bgHex, darkHex) >= contrastRatio(bgHex, lightHex) ? darkHex : lightHex;

// ---------- Theme Context ----------
const ThemeContext = createContext(null);

export function ThemeProvider({ initialScheme = "light", children }) {
  const [scheme, setScheme] = useState(initialScheme); // "light" | "dark"

  const value = useMemo(() => {
    const tokens = scheme === "dark" ? tokensDark : tokensLight;
    const { colors, tones, spacing, radius, type, shadow, opacity, z } = tokens;

    // Computed variants
    const getTone = (name = "default") => tones[name] || tones.default;

    const getContrastText = (bg) => bestTextOn(bg, colors.text.inverse, colors.text.primary);

    const pressable = {
      // generate background + border for press/disabled states
      surface: (baseHex = colors.bg.card) => ({
        base:      { backgroundColor: baseHex,              borderColor: getTone("default").border },
        pressed:   { backgroundColor: mix(baseHex, "#000000", scheme === "dark" ? 0.1 : 0.06) },
        disabled:  { opacity: opacity.disabled },
        focusRing: { shadowColor: colors.brand.primary, shadowOpacity: 0.35, shadowRadius: 8, shadowOffset:{width:0,height:0} },
      }),
      // for brand buttons
      brand: () => {
        const base = colors.brand.primary;
        return {
          base:    { backgroundColor: base, borderColor: mix(base, "#000", 0.2) },
          pressed: { backgroundColor: mix(base, "#000000", 0.12) },
          fg:      getContrastText(base),
        };
      },
      // outline buttons
      outline: () => ({
        base:    { borderColor: colors.brand.primary },
        pressed: { backgroundColor: alpha(colors.brand.primary, 0.06) },
        fg:      colors.brand.primary,
      }),
      // ghost buttons
      ghost: () => ({
        base:    { backgroundColor: "transparent" },
        pressed: { backgroundColor: alpha(colors.brand.primary, 0.06) },
        fg:      colors.brand.primary,
      }),
    };

    // Public API from hook
    return {
      scheme,
      setScheme,               // manual toggle in dev
      tokens,
      colors, spacing, radius, type, shadow, opacity, z,
      tones,
      utils: { mix, alpha, contrastRatio, bestTextOn },
      getTone,
      getContrastText,
      pressable,
    };
  }, [scheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme() must be used within <ThemeProvider>");
  }
  return ctx;
}

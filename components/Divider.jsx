// /components/Divider.jsx
import React from "react";
import { View, StyleSheet } from "react-native";
import { useTheme } from "../theme/useTheme";

/**
 * Divider — hairline rule.
 * Props:
 * - vertical?: boolean (default false)
 * - inset?: number (px offset on the leading edge; default 0)
 * - tone?: "default" | "muted" | "strong" (maps to theme line tokens; safe fallbacks)
 * - style?: ViewStyle
 */
export function Divider({ vertical = false, inset = 0, tone = "default", style }) {
  const theme = useTheme() || {};
  const colors = theme.colors || {};
  const thickness = StyleSheet.hairlineWidth || 1;

  // pick a line color with safe fallbacks
  const color =
    (tone === "muted" && (colors.lineMuted || colors.line || "#E3E8EF")) ||
    (tone === "strong" && (colors.lineStrong || colors.line || "#CBD3DF")) ||
    colors.line ||
    "#E3E8EF";

  const baseStyle = vertical
    ? {
        width: thickness,
        alignSelf: "stretch",
        backgroundColor: color,
        marginHorizontal: inset,
      }
    : {
        height: thickness,
        width: "100%",
        backgroundColor: color,
        marginLeft: inset,
      };

  return <View style={[baseStyle, style]} pointerEvents="none" />;
}

// also export default for import-compat
export default Divider;

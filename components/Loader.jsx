// /components/Loader.jsx
import React from "react";
import { ActivityIndicator, View, Text, StyleSheet, Platform } from "react-native";
import { useTheme } from "../theme/useTheme";

/**
 * Loader — ActivityIndicator wrapper with size presets.
 *
 * Props:
 * - size: "xs" | "sm" | "md" | "lg" | "xl" | number  (default: "md")
 * - tone: "primary" | "muted" | "onCard" | "success" | "warn" | "error" | "info" (default: "primary")
 * - color: string (overrides tone-derived color)
 * - label?: string (optional inline label)
 * - gap?: number (space between spinner and label; default theme.spacing.xs)
 * - style?: ViewStyle (container)
 * - labelStyle?: TextStyle
 * - accessibilityLabel?: string (default: "Loading")
 * - overlay?: boolean (if true, renders a dim backdrop and centers content)
 * - backdropOpacity?: number (0..1 when overlay)
 * - blockTouches?: boolean (default true when overlay)
 * - testID?: string
 */
export function Loader({
  size = "md",
  tone = "primary",
  color,
  label,
  gap,
  style,
  labelStyle,
  accessibilityLabel = "Loading",
  overlay = false,
  backdropOpacity = 0.2,
  blockTouches = true,
  testID,
}) {
  // NEW: guard theme reads
  const theme = useTheme() || {};
  const colors = theme.colors || {};
  const typography = theme.typography || {};
  const body = typography.body || {};
  const spacing = theme.spacing || { xs: 6, sm: 8, md: 12, lg: 16 };
  const radii = theme.radii || { lg: 12 };
  const shadows = theme.shadows || { md: { opacity: 0.15, radius: 8, offset: { width: 0, height: 4 } } };

  const spinnerSize = resolveSize(size);
  const spinnerColor = color || resolveColor(colors, tone);

  const content = (
    <View style={[styles.row, { gap: gap ?? spacing.xs }, !label && styles.center]}>
      <ActivityIndicator
        size={spinnerSize}
        color={spinnerColor}
        testID={testID ? `${testID}-spinner` : undefined}
        accessibilityLabel={accessibilityLabel}
      />
      {label ? (
        <Text
          style={[
            {
              color: colors.textMuted || "#596273",
              fontFamily: body.family || undefined,   // SAFE
              fontSize: body.sm || 14,                // SAFE
            },
            labelStyle,
          ]}
          numberOfLines={1}
        >
          {label}
        </Text>
      ) : null}
    </View>
  );

  if (!overlay) {
    return (
      <View style={[styles.inline, style]} pointerEvents="none" testID={testID}>
        {content}
      </View>
    );
  }

  // Overlay mode
  return (
    <View
      style={[
        StyleSheet.absoluteFill,
        {
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: `rgba(0,0,0,${backdropOpacity})`,
          zIndex: 9999,
        },
        style,
      ]}
      pointerEvents={blockTouches ? "auto" : "none"}
      testID={testID}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="progressbar"
    >
      <View
        style={{
          paddingVertical: spacing.sm,
          paddingHorizontal: spacing.md,
          borderRadius: radii.lg,
          backgroundColor: colors.surfaceAlt || "#FFF",
          shadowColor: colors.shadow || "#000",
          shadowOpacity: shadows.md?.opacity ?? 0.15,
          shadowRadius: shadows.md?.radius ?? 8,
          shadowOffset: shadows.md?.offset ?? { width: 0, height: 4 },
          ...Platform.select({ android: { elevation: 6 } }),
        }}
      >
        {content}
      </View>
    </View>
  );
}

export function FullScreenLoader(props) {
  return <Loader overlay blockTouches backdropOpacity={props.backdropOpacity ?? 0.25} {...props} />;
}

// --- helpers -------------------------------------------------------------

function resolveSize(s) {
  if (typeof s === "number") return s;
  switch (s) {
    case "xs": return 14;
    case "sm": return 18;
    case "md": return 22;
    case "lg": return 28;
    case "xl": return 36;
    default: return 22;
  }
}

function resolveColor(colors, tone) {
  const c = colors || {};
  const map = {
    primary: c.accentPrimary || c.accentInfo || "#1A73E8",
    muted: c.textMuted || "#7A8899",
    onCard: c.line || "#DCE1E8",
    success: c.accentSuccess || "#21A366",
    warn: c.accentWarn || "#C68400",
    error: c.accentError || "#D93025",
    info: c.accentInfo || "#1A73E8",
  };
  return map[tone] || map.primary;
}

const styles = StyleSheet.create({
  inline: { alignSelf: "center" },
  row: { flexDirection: "row", alignItems: "center" },
  center: { justifyContent: "center" },
});
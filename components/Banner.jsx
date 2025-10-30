// /components/Banner.jsx
import React, { useMemo, useState } from "react";
import { View, Text, Pressable, StyleSheet, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../theme/useTheme";

/**
 * Banner — inline, dismissible, tone-aware message bar.
 *
 * Props:
 * - tone: "success" | "warn" | "error" | "info" (default: "info")
 * - title?: string
 * - message?: string
 * - iconName?: Ionicons name override (default based on tone)
 * - actions?: [{ label: string, onPress: () => void }]
 * - dismissible?: boolean (default: true)
 * - onDismiss?: () => void
 * - visible?: boolean (controlled)
 * - compact?: boolean (reduced padding)
 * - elevated?: boolean (adds shadow)
 * - style?, contentStyle?
 */
export function Banner({
  tone = "info",
  title,
  message,
  iconName,
  actions,
  dismissible = true,
  onDismiss,
  visible,
  compact = false,
  elevated = false,
  style,
  contentStyle,
}) {
  const theme = useTheme() || {};
  const colors = theme.colors || {};
  const spacing = theme.spacing || { xs: 6, sm: 8, md: 12, lg: 16 };
  const radii = theme.radii || { sm: 6, md: 10, lg: 12 };
  const shadows =
    theme.shadows || { sm: { opacity: 0.12, radius: 6, offset: { width: 0, height: 3 } } };
  const typography = theme.typography || {};
  const titleTypo = typography.title || {};
  const bodyTypo = typography.body || {};

  const [internalVisible, setInternalVisible] = useState(true);
  const isVisible = typeof visible === "boolean" ? visible : internalVisible;

  const tones = useMemo(() => getTone({ colors }), [colors, tone]);
  const t = tones[tone] || tones.info;

  if (!isVisible) return null;

  const handleDismiss = () => {
    if (typeof visible !== "boolean") setInternalVisible(false);
    onDismiss?.();
  };

  const showIcon = iconName || t.iconName;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: t.bg,
          borderColor: t.border,
          borderRadius: radii.md,
          borderWidth: StyleSheet.hairlineWidth,
          paddingVertical: compact ? spacing.xs : spacing.sm,
          paddingHorizontal: compact ? spacing.sm : spacing.md,
          shadowOpacity: elevated ? (shadows.sm?.opacity ?? 0.12) : 0,
          shadowRadius: elevated ? (shadows.sm?.radius ?? 6) : 0,
          shadowOffset: elevated ? (shadows.sm?.offset ?? { width: 0, height: 3 }) : { width: 0, height: 0 },
          ...Platform.select({ android: elevated ? { elevation: 2 } : {} }),
        },
        style,
      ]}
      accessibilityRole={(tone === "error" || tone === "warn") ? "alert" : "summary"}
    >
      <View style={[styles.row, { gap: spacing.sm }, contentStyle]}>
        {/* Left Icon */}
        {showIcon ? (
          <View style={{ paddingTop: 2 }}>
            <Ionicons name={showIcon} size={20} color={t.icon} />
          </View>
        ) : null}

        {/* Text Block */}
        <View style={{ flex: 1, minWidth: 0 }}>
          {!!title && (
            <Text
              style={{
                color: t.fg,
                fontFamily: titleTypo.family || undefined, // Montserrat if loaded
                fontWeight: titleTypo.weight || "600",
                fontSize: compact ? (titleTypo.xs || 14) : (titleTypo.sm || 15),
                marginBottom: message ? 2 : 0,
              }}
              accessibilityRole="header"
            >
              {title}
            </Text>
          )}
          {!!message && (
            <Text
              style={{
                color: t.subtle,
                fontFamily: bodyTypo.family || undefined, // Nexa if loaded
                fontSize: bodyTypo.sm || 14,
              }}
            >
              {message}
            </Text>
          )}
        </View>

        {/* Actions */}
        {Array.isArray(actions) && actions.length > 0 ? (
          <View style={[styles.actions, { gap: spacing.xs }]}>
            {actions.map((a, idx) => (
              <Pressable
                key={`${a.label}-${idx}`}
                onPress={a.onPress}
                style={({ pressed }) => ({
                  paddingVertical: 6,
                  paddingHorizontal: 10,
                  borderRadius: radii.md,
                  backgroundColor: pressed ? t.actionBgPressed : t.actionBg,
                })}
                accessibilityRole="button"
              >
                <Text
                  style={{
                    color: t.actionFg,
                    fontFamily: bodyTypo.family || undefined,
                    fontSize: bodyTypo.sm || 14,
                    fontWeight: "600",
                  }}
                >
                  {a.label}
                </Text>
              </Pressable>
            ))}
          </View>
        ) : null}

        {/* Dismiss */}
        {dismissible ? (
          <Pressable
            onPress={handleDismiss}
            hitSlop={8}
            style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1, padding: 2, marginLeft: 2 })}
            accessibilityLabel="Dismiss"
            accessibilityRole="button"
          >
            <Ionicons name="close" size={18} color={t.subtle} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

function getTone({ colors }) {
  const c = colors || {};
  return {
    success: {
      bg: c.surfaceSuccess || "#EAF7EF",
      border: c.lineSuccess || "#BCE5C8",
      fg: c.textSuccess || "#155B33",
      subtle: c.textMuted || "#3A4A3F",
      icon: c.accentSuccess || "#21A366",
      actionBg: c.chipSuccessBg || "rgba(33,163,102,0.10)",
      actionBgPressed: "rgba(33,163,102,0.18)",
      actionFg: c.accentSuccess || "#21A366",
      iconName: "checkmark-circle-outline",
    },
    error: {
      bg: c.surfaceError || "#FDECEC",
      border: c.lineError || "#F5B8B8",
      fg: c.textError || "#7A1A1A",
      subtle: c.textMuted || "#513B3B",
      icon: c.accentError || "#D93025",
      actionBg: c.chipErrorBg || "rgba(217,48,37,0.10)",
      actionBgPressed: "rgba(217,48,37,0.18)",
      actionFg: c.accentError || "#D93025",
      iconName: "close-circle-outline",
    },
    warn: {
      bg: c.surfaceWarn || "#FFF8EA",
      border: c.lineWarn || "#F4D49B",
      fg: c.textWarn || "#7A4B0A",
      subtle: c.textMuted || "#5B4A33",
      icon: c.accentWarn || "#C68400",
      actionBg: c.chipWarnBg || "rgba(198,132,0,0.10)",
      actionBgPressed: "rgba(198,132,0,0.18)",
      actionFg: c.accentWarn || "#C68400",
      iconName: "alert-circle-outline",
    },
    info: {
      bg: c.surfaceInfo || "#EEF5FF",
      border: c.lineInfo || "#BCD8FF",
      fg: c.textInfo || "#0F3B75",
      subtle: c.textMuted || "#3B495C",
      icon: c.accentInfo || "#1A73E8",
      actionBg: c.chipInfoBg || "rgba(26,115,232,0.10)",
      actionBgPressed: "rgba(26,115,232,0.18)",
      actionFg: c.accentInfo || "#1A73E8",
      iconName: "information-circle-outline",
    },
  };
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    ...Platform.select({ web: { outlineStyle: "none" }, default: {} }),
  },
  row: {
    width: "100%",
    flexDirection: "row",
    alignItems: "flex-start",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 4,
  },
});

// default export for import-compat
export default Banner;

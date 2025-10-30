// /components/SeverityBadge.jsx
import React, { useMemo } from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../theme/useTheme";

/**
 * SeverityBadge
 * Props:
 * - level: "critical" | "important" | "info" | "success" (default: "info")
 * - label?: string
 * - size?: "xs" | "sm" | "md" (default: "sm")
 * - variant?: "soft" | "solid" | "outline" | "dot" (default: "soft")
 * - icon?: boolean
 * - style?, textStyle?, iconName?, toneOverride?
 */
export function SeverityBadge({
  level = "info",
  label,
  size = "sm",
  variant = "soft",
  icon,
  style,
  textStyle,
  iconName,
  toneOverride,
}) {
  const theme = useTheme() || {};
  const tones = useMemo(
    () => toneOverride || mapLevelToTone(theme, level, variant),
    [theme, level, variant, toneOverride]
  );
  const m = sizeMetrics(theme, size);
  const showIcon = variant !== "dot" && (icon ?? !!label);
  const showText = variant !== "dot" && !!label;

  if (variant === "dot") {
    return (
      <View
        style={[
          {
            width: m.dot,
            height: m.dot,
            borderRadius: m.dot / 2,
            backgroundColor: tones.bgDot,
            borderWidth: tones.border ? 1 : 0,
            borderColor: tones.border,
          },
          style,
        ]}
        accessibilityLabel={`${level} status`}
        accessibilityRole="image"
      />
    );
  }

  return (
    <View
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          paddingVertical: m.py,
          paddingHorizontal: m.px,
          borderRadius: m.radius,
          backgroundColor: tones.bg,
          borderWidth: tones.border ? 1 : 0,
          borderColor: tones.border,
          gap: m.gap,
        },
        style,
      ]}
      accessibilityRole="text"
      accessibilityLabel={`${level}${label ? `: ${label}` : ""}`}
    >
      {showIcon ? (
        <Ionicons
          name={iconName || tones.iconName}
          size={m.icon}
          color={tones.icon}
          style={{ marginTop: size === "xs" ? 0.5 : 0 }}
        />
      ) : null}

      {showText ? (
        <Text
          style={[
            {
              color: tones.fg,
              fontFamily: (theme.typography && theme.typography.body && theme.typography.body.family) || undefined,
              fontSize: m.font,
              fontWeight: "600",
            },
            textStyle,
          ]}
          numberOfLines={1}
        >
          {label}
        </Text>
      ) : null}
    </View>
  );
}

// ----- helpers -----------------------------------------------------------

function sizeMetrics(theme, size) {
  const radii = (theme && theme.radii) || {};
  switch (size) {
    case "xs":
      return { px: 6, py: 2, radius: radii.sm ?? 6, font: 11, icon: 12, gap: 4, dot: 8 };
    case "md":
      return { px: 10, py: 6, radius: radii.lg ?? 12, font: 14, icon: 16, gap: 6, dot: 10 };
    case "sm":
    default:
      return { px: 8, py: 4, radius: radii.md ?? 10, font: 12.5, icon: 14, gap: 6, dot: 9 };
  }
}

function mapLevelToTone(theme, level, variant) {
  const c = (theme && theme.colors) || {};
  const L = (level || "info").toLowerCase();

  const base =
    {
      critical: {
        solidBg: c.accentError || "#D93025",
        softBg: c.surfaceError || "#FDECEC",
        softBorder: c.lineError || "#F5B8B8",
        fgStrong: "#7A1A1A",
        fgOnSolid: c.onAccentError || "#FFFFFF",
        icon: c.accentError || "#D93025",
        iconName: "close-circle",
      },
      important: {
        solidBg: c.accentWarn || "#C68400",
        softBg: c.surfaceWarn || "#FFF8EA",
        softBorder: c.lineWarn || "#F4D49B",
        fgStrong: "#7A4B0A",
        fgOnSolid: c.onAccentWarn || "#1F1400",
        icon: c.accentWarn || "#C68400",
        iconName: "alert-circle",
      },
      info: {
        solidBg: c.accentInfo || "#1A73E8",
        softBg: c.surfaceInfo || "#EEF5FF",
        softBorder: c.lineInfo || "#BCD8FF",
        fgStrong: "#0F3B75",
        fgOnSolid: c.onAccentInfo || "#FFFFFF",
        icon: c.accentInfo || "#1A73E8",
        iconName: "information-circle",
      },
      success: {
        solidBg: c.accentSuccess || "#21A366",
        softBg: c.surfaceSuccess || "#EAF7EF",
        softBorder: c.lineSuccess || "#BCE5C8",
        fgStrong: "#155B33",
        fgOnSolid: c.onAccentSuccess || "#FFFFFF",
        icon: c.accentSuccess || "#21A366",
        iconName: "checkmark-circle",
      },
    }[L] || {};

  if (variant === "solid") {
    return {
      bg: base.solidBg,
      border: undefined,
      fg: base.fgOnSolid,
      icon: base.fgOnSolid,
      iconName: base.iconName,
      bgDot: base.solidBg,
    };
  }
  if (variant === "outline") {
    return {
      bg: "transparent",
      border: base.softBorder,
      fg: base.icon,
      icon: base.icon,
      iconName: base.iconName,
      bgDot: base.icon,
    };
  }
  // soft (default)
  return {
    bg: base.softBg,
    border: base.softBorder,
    fg: base.fgStrong,
    icon: base.icon,
    iconName: base.iconName + "-outline",
    bgDot: base.icon,
  };
}

// /components/Segmented.jsx
import React from "react";
import { View, Text, Pressable, StyleSheet, Platform } from "react-native";
import { useTheme } from "../theme/useTheme";

/**
 * Segmented — tab-like control
 *
 * Props:
 * - options: Array<string | { label: string; value: string }>
 * - value: string (current selected value/label)
 * - onChange: (value: string) => void
 * - size?: "sm" | "md" (default "md")
 * - fullWidth?: boolean (default true)
 * - style?, itemStyle?, labelStyle?
 */
export function Segmented({
  options = [],
  value,
  onChange,
  size = "md",
  fullWidth = true,
  style,
  itemStyle,
  labelStyle,
}) {
  const theme = useTheme() || {};
  const colors = theme.colors || {};
  const spacing = theme.spacing || { xs: 6, sm: 8, md: 12 };
  const radii = theme.radii || { md: 10, lg: 12 };
  const body = theme.typography?.body || {};

  const metrics = size === "sm"
    ? { py: 6, px: 10, radius: radii.md, font: body.sm || 14, gap: 4 }
    : { py: 8, px: 12, radius: radii.lg, font: body.sm || 14, gap: 6 };

  // normalize options -> { key, label, value }
  const items = (options || []).map((opt, idx) => {
    if (typeof opt === "string") {
      const key = opt; // unique label string
      return { key, label: opt, value: opt };
    }
    const label = String(opt?.label ?? "");
    const val = String(opt?.value ?? label);
    // ensure key is a stable string (value preferred)
    const key = val || `${label}-${idx}`;
    return { key, label, value: val };
  });

  // background token defaults
  const trackBg = colors.surfaceAlt || "#FFFFFF";
  const trackBorder = colors.line || "#E3E8EF";
  const activeBg = colors.surface || "#F6F8FB";
  const activeFg = colors.text || "#0F1728";
  const inactiveFg = colors.textMuted || "#5B6577";

  return (
    <View
      style={[
        {
          flexDirection: "row",
          backgroundColor: trackBg,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: trackBorder,
          borderRadius: metrics.radius + 2,
          overflow: "hidden",
          alignSelf: fullWidth ? "stretch" : "flex-start",
        },
        style,
      ]}
      accessibilityRole="tablist"
    >
      {items.map((it) => {
        const selected = it.value === value;
        return (
          <Pressable
            key={it.key}
            onPress={() => onChange?.(it.value)}
            style={({ pressed }) => [
              {
                flex: fullWidth ? 1 : undefined,
                paddingVertical: metrics.py,
                paddingHorizontal: metrics.px,
                backgroundColor: selected ? activeBg : "transparent",
                opacity: pressed ? 0.9 : 1,
                alignItems: "center",
                justifyContent: "center",
                borderRightWidth: StyleSheet.hairlineWidth,
                borderRightColor: trackBorder,
              },
              itemStyle,
            ]}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={it.label}
          >
            <Text
              style={[
                {
                  color: selected ? activeFg : inactiveFg,
                  fontFamily: body.family || undefined,
                  fontSize: metrics.font,
                  fontWeight: selected ? "700" : "500",
                },
                labelStyle,
              ]}
              numberOfLines={1}
            >
              {it.label}
            </Text>
          </Pressable>
        );
      })}
      {/* remove trailing hairline on last item */}
      <View style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: StyleSheet.hairlineWidth, backgroundColor: "transparent" }} />
    </View>
  );
}

export default Segmented;

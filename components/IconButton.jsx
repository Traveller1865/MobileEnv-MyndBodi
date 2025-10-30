// /components/IconButton.jsx
import React from "react";
import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../theme/useTheme.jsx";

/**
 * IconButton
 * - Circular icon-only button with press feedback
 *
 * Props:
 *  - name: string                 // Ionicons name (e.g., "settings-outline")
 *  - a11yLabel: string            // accessibility label
 *  - onPress?: () => void
 *  - tone?: "default"|"success"|"warn"|"danger"|"info"
 *  - size?: "sm"|"md"|"lg"        // visual button size (icon scales with it)
 *  - disabled?: boolean
 *  - style?: ViewStyle
 */
export default function IconButton({
  name,
  a11yLabel,
  onPress,
  tone = "default",
  size = "md",
  disabled = false,
  style,
}) {
  const { getTone, colors, spacing, pressable } = useTheme();
  const palette = getTone(tone);

  // Button diameter + icon size
  const sizeMap = {
    sm: { dim: 32, icon: 18, pad: spacing.xs },
    md: { dim: 40, icon: 22, pad: spacing.sm },
    lg: { dim: 48, icon: 26, pad: spacing.md },
  };
  const sz = sizeMap[size] ?? sizeMap.md;

  const surf = pressable.surface(palette.bg);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={a11yLabel}
      style={({ pressed }) => [
        styles.base,
        {
          width: sz.dim,
          height: sz.dim,
          borderRadius: sz.dim / 2,
          backgroundColor: surf.base.backgroundColor || "transparent",
          borderColor: palette.border,
          borderWidth: tone === "default" ? StyleSheet.hairlineWidth : 1,
          alignItems: "center",
          justifyContent: "center",
          opacity: disabled ? 0.5 : 1,
        },
        pressed && surf.pressed,
        style,
      ]}
      hitSlop={8}
    >
      <Ionicons
        name={name}
        size={sz.icon}
        color={palette.fg || colors.brand.primary}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { alignSelf: "flex-start" },
});

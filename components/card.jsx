// /components/Card.jsx
import React from "react";
import { Pressable, View, StyleSheet } from "react-native";
import { useTheme } from "../theme/useTheme.jsx";

/**
 * Card
 * - Universal content container (metrics, insights, alerts)
 * - Adapts tone + press interaction
 *
 * Props:
 *  - tone?: "default" | "success" | "warn" | "danger" | "info"
 *  - onPress?: () => void
 *  - style?: ViewStyle
 *  - children: ReactNode
 */

export default function Card({ tone = "default", onPress, style, inset = "md", children }) {
  const { getTone, radius, shadow, spacing, pressable } = useTheme();
  const palette = getTone(tone);

  const baseStyle = [
    styles.card,
    {
      backgroundColor: palette.bg,
      borderColor: palette.border,
      borderRadius: radius.md,
      ...shadow.card,
    },
    style,
  ];

  if (onPress) {
    const { pressed } = pressable.surface(palette.bg);
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed: isPressed }) => [
          baseStyle,
          isPressed && pressed,
          { opacity: isPressed ? 0.9 : 1 },
        ]}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={baseStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    borderWidth: 1,
    padding: 14,
  },
});

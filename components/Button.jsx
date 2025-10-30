// /components/Button.jsx
import React from "react";
import { Pressable, Text, StyleSheet, View } from "react-native";
import { useTheme } from "../theme/useTheme.jsx";

/**
 * Button
 * - Primary action control with variant, size, and icon support
 *
 * Props:
 *  - title: string
 *  - onPress: () => void
 *  - variant?: "solid" | "outline" | "ghost"
 *  - size?: "sm" | "md" | "lg"
 *  - icon?: ReactNode            // optional left icon
 *  - disabled?: boolean
 *  - tone?: "default" | "success" | "warn" | "danger" | "info"
 *  - style?: ViewStyle
 *  - textStyle?: TextStyle
 */

export default function Button({
  title,
  onPress,
  variant = "solid",
  size = "md",
  icon,
  disabled = false,
  tone = "default",
  style,
  textStyle,
}) {
  const { colors, radius, spacing, type, pressable, getTone } = useTheme();
  const palette = getTone(tone);

  // Size presets
  const sizeMap = {
    sm: { padY: spacing.xs, padX: spacing.md, font: type.size.small },
    md: { padY: spacing.sm, padX: spacing.lg, font: type.size.body },
    lg: { padY: spacing.md, padX: spacing.xl, font: type.size.h3 },
  };
  const sz = sizeMap[size] ?? sizeMap.md;

  // Select pressable style variant
  const variantMap = {
    solid: pressable.brand(),
    outline: pressable.outline(),
    ghost: pressable.ghost(),
  };
  const variantStyle = variantMap[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        {
          borderRadius: radius.md,
          paddingVertical: sz.padY,
          paddingHorizontal: sz.padX,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          borderWidth: variant === "outline" ? 1 : 0,
          borderColor: variantStyle.base.borderColor || "transparent",
          backgroundColor:
            variant === "solid"
              ? pressed
                ? variantStyle.pressed.backgroundColor
                : variantStyle.base.backgroundColor
              : pressed
              ? variantStyle.pressed.backgroundColor
              : variantStyle.base.backgroundColor,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {icon && <View style={{ marginRight: 6 }}>{icon}</View>}
      <Text
        style={[
          {
            color: variantStyle.fg || palette.fg || colors.text.primary,
            fontSize: sz.font,
            fontWeight: "600",
          },
          textStyle,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: "flex-start",
  },
});

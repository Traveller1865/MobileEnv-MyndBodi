// /components/Spacer.jsx
import React from "react";
import { View } from "react-native";
import { useTheme } from "../theme/useTheme.jsx";

/**
 * Spacer
 * - Simple layout gap helper for vertical (default) or horizontal space
 *
 * Props:
 *  - size?: "xxs"|"xs"|"sm"|"md"|"lg"|"xl"|"xxl" | number  // spacing amount
 *  - horizontal?: boolean  // if true, applies width instead of height
 *  - flex?: boolean        // if true, fills available space (flexGrow)
 *  - style?: ViewStyle
 */

export default function Spacer({ size = "md", horizontal = false, flex = false, style }) {
  const { spacing } = useTheme();

  const value = typeof size === "number" ? size : spacing[size] ?? spacing.md;

  const spacerStyle = [
    horizontal
      ? { width: value }
      : { height: value },
    flex && { flex: 1 },
    style,
  ];

  return <View style={spacerStyle} />;
}

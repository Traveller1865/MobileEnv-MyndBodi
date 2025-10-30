// /components/Row.jsx
import React from "react";
import { View, StyleSheet } from "react-native";
import { useTheme } from "../theme/useTheme.jsx";

/**
 * Row
 * - Horizontal flex container with consistent gap & alignment
 *
 * Props:
 *  - gap?: number | "xxs"|"xs"|"sm"|"md"|"lg"|"xl"|"xxl"   // spacing between children
 *  - align?: "start"|"center"|"end"|"stretch"              // cross-axis (alignItems)
 *  - justify?: "start"|"center"|"end"|"between"|"around"|"evenly" // main-axis (justifyContent)
 *  - wrap?: boolean                                        // flexWrap
 *  - style?: ViewStyle
 *  - children: ReactNode
 */
export default function Row({
  children,
  gap = "md",
  align = "center",
  justify = "start",
  wrap = false,
  style,
}) {
  const { spacing } = useTheme();

  const gapPx = typeof gap === "number" ? gap : (spacing[gap] ?? spacing.md);

  const alignMap = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    stretch: "stretch",
  };

  const justifyMap = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    between: "space-between",
    around: "space-around",
    evenly: "space-evenly",
  };

  return (
    <View
      style={[
        styles.row,
        { gap: gapPx, alignItems: alignMap[align], justifyContent: justifyMap[justify], flexWrap: wrap ? "wrap" : "nowrap" },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    width: "100%",
    flexDirection: "row",
  },
});

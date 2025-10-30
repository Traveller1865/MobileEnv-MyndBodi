// /components/Section.jsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../theme/useTheme.jsx";

/**
 * Section
 * - Standardized page section block
 * - Title (left) + optional right element (action, button, etc.)
 *
 * Props:
 *  - title?: string | ReactNode   // left title label or element
 *  - right?: ReactNode            // right-side content (e.g. button)
 *  - children: ReactNode          // section body
 *  - style?: ViewStyle            // override container styling
 *  - contentStyle?: ViewStyle     // inner content (children) style
 *  - spacing?: "sm" | "md" | "lg" // vertical spacing scale
 *  - divider?: boolean            // optional bottom divider
 */

export default function Section({
  title,
  right,
  children,
  style,
  contentStyle,
  spacing = "md",
  divider = false,
}) {
  const { colors, spacing: gap, line, type } = useTheme();

  const vGap = gap[spacing] ?? gap.md;

  return (
    <View
      style={[
        styles.container,
        { marginBottom: vGap * 1.2 },
        style,
        divider && { borderBottomWidth: 1, borderColor: line.subtle, paddingBottom: vGap },
      ]}
    >
      {(title || right) && (
        <View style={[styles.header, { marginBottom: vGap * 0.6 }]}>
          {typeof title === "string" ? (
            <Text
              style={{
                fontSize: type.size.h3,
                fontWeight: "700",
                color: colors.text.primary,
              }}
            >
              {title}
            </Text>
          ) : (
            title
          )}
          {right && <View style={styles.right}>{right}</View>}
        </View>
      )}
      <View style={[{ gap: vGap * 0.4 }, contentStyle]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  right: { marginLeft: 8 },
});

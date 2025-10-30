// /components/Screen.jsx
import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../theme/useTheme.jsx";

/**
 * Screen
 * - SafeArea wrapper
 * - Optional scroll container
 * - Merges external styles
 *
 * Props:
 *  - scroll?: boolean        // false => static layout; true => ScrollView
 *  - style?: ViewStyle       // container style
 *  - contentContainerStyle?: ViewStyle // ScrollView content style (when scroll=true)
 *  - edges?: Edge[]          // safe area edges (default: all)
 *  - testID?: string
 */
export default function Screen({
  children,
  scroll = false,
  style,
  contentContainerStyle,
  edges = ["top", "right", "bottom", "left"],
  testID,
}) {
  const { colors, spacing } = useTheme();

  const containerStyle = [
    styles.container,
    { backgroundColor: colors.bg.base },
    style,
  ];

  if (scroll) {
    return (
      <SafeAreaView style={containerStyle} edges={edges} testID={testID}>
        <ScrollView
          contentContainerStyle={[{ padding: spacing.lg }, contentContainerStyle]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[containerStyle, { padding: spacing.lg }]}
      edges={edges}
      testID={testID}
    >
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});

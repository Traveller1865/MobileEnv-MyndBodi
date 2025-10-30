// /app/(tabs)/_layout.jsx
import React from "react";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Platform } from "react-native";
import { useTheme } from "../../theme/useTheme";

const ICONS = {
  index:    { focused: "speedometer",        unfocused: "speedometer-outline",        a11y: "Dashboard" },
  insights: { focused: "bulb",               unfocused: "bulb-outline",               a11y: "Insights" },
  tracking: { focused: "stats-chart",        unfocused: "stats-chart-outline",        a11y: "Tracking" },
  goals:    { focused: "flag",               unfocused: "flag-outline",               a11y: "Goals" },
  profile:  { focused: "person-circle",      unfocused: "person-circle-outline",      a11y: "Profile" },
};

export default function TabsLayout() {
  const theme = useTheme() || {};

  // --- defensive token access with safe defaults
  const colors = theme.colors || {};
  const typography = theme.typography || {};
  const body = typography.body || {};

  const active = colors.accentInfo || "#1A73E8";
  const inactive = colors.textMuted || "#7A8899";
  const bg = colors.surfaceAlt || "#FFFFFF";
  const border = colors.line || "#E3E8EF";

  const labelStyle = {
    fontFamily: body.family || undefined, // let RN pick system if not provided
    fontSize: body.xs || 11,
    marginBottom: 2,
  };

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: active,
        tabBarInactiveTintColor: inactive,
        tabBarShowLabel: true,
        tabBarLabelStyle: labelStyle,
        tabBarStyle: {
          backgroundColor: bg,
          borderTopColor: border,
          height: Platform.select({ ios: 86, android: 68, default: 68 }),
          paddingTop: 6,
          paddingBottom: Platform.select({ ios: 18, android: 12, default: 12 }),
        },
        tabBarIcon: ({ focused, color, size }) => {
          const key = route.name; // index | insights | tracking | goals | profile
          const icon = ICONS[key] || ICONS.index;
          return (
            <Ionicons
              name={focused ? icon.focused : icon.unfocused}
              size={size}
              color={color}
              accessibilityLabel={icon.a11y}
            />
          );
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: "Home",     tabBarAccessibilityLabel: ICONS.index.a11y }} />
      <Tabs.Screen name="insights" options={{ title: "Insights", tabBarAccessibilityLabel: ICONS.insights.a11y }} />
      <Tabs.Screen name="tracking" options={{ title: "Tracking", tabBarAccessibilityLabel: ICONS.tracking.a11y }} />
      <Tabs.Screen name="goals"    options={{ title: "Goals",    tabBarAccessibilityLabel: ICONS.goals.a11y }} />
      <Tabs.Screen name="profile"  options={{ title: "Profile",  tabBarAccessibilityLabel: ICONS.profile.a11y }} />
    </Tabs>
  );
}

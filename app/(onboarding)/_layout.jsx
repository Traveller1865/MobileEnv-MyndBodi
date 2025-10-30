// /app/(onboarding)/_layout.jsx
import React from "react";
import { Stack } from "expo-router";
import { useTheme } from "../../theme/useTheme";

export default function OnboardingLayout() {
  const theme = useTheme();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        contentStyle: { backgroundColor: theme.colors?.surfaceAlt || "#FFFFFF" },
        gestureEnabled: true,
      }}
    />
  );
}

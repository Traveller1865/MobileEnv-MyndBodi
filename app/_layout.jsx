// /app/_layout.jsx
import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ThemeProvider, useTheme } from "../theme/useTheme";
import { ToastHost } from "../components/ToastHost";

// Optional: a tiny bridge so StatusBar can read theme values inside the provider
function ThemedStatusBar() {
  const theme = useTheme();
  // If your theme exposes scheme: "light" | "dark", map it here
  const barStyle = theme.scheme === "dark" ? "light" : "dark";
  const bg = theme.colors?.surface || "#FFFFFF";
  return <StatusBar style={barStyle} backgroundColor={bg} />;
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      {/* Expo Router auto-registers routes in /app — no manual group wiring */}
      <Stack
        screenOptions={{
          headerShown: false,        // global header hidden
          animation: "slide_from_right",
          contentStyle: { backgroundColor: "transparent" }, // let Screen/Theme control bg
        }}
      />

      {/* Global toast host (top placement by default) */}
      <ToastHost placement="top" />

      {/* Status bar synchronized to theme */}
      <ThemedStatusBar />
    </ThemeProvider>
  );
}

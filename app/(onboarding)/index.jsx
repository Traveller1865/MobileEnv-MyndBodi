// /app/(onboarding)/index.jsx
import React from "react";
import { Redirect } from "expo-router";

// Redirect group index -> welcome
export default function OnboardingIndex() {
  return <Redirect href="/(onboarding)/welcome" />;
}

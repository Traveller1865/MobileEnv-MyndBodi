// /app/index.jsx
import React, { useEffect, useState } from "react";
import { Redirect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { View } from "react-native";
import { Loader } from "../components/Loader";

// Entry Gate — determines first route
// DEV FLAG: toggle true to skip onboarding
const DEV_SKIP_ONBOARDING = false;

export default function EntryGate() {
  const [initialRoute, setInitialRoute] = useState(null); // null=loading

  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        if (DEV_SKIP_ONBOARDING) {
          setInitialRoute("/(tabs)");
          return;
        }

        const flag = await AsyncStorage.getItem("hasOnboarded");
        if (flag === "true") {
          setInitialRoute("/(tabs)");
        } else {
          setInitialRoute("/(onboarding)");
        }
      } catch (err) {
        console.warn("EntryGate error:", err);
        setInitialRoute("/(onboarding)");
      }
    };
    checkOnboarding();
  }, []);

  if (!initialRoute) {
    // show small loader while checking
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Loader size="md" label="Loading..." />
      </View>
    );
  }

  return <Redirect href={initialRoute} />;
}

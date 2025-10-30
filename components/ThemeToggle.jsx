// /components/ThemeToggle.jsx
// Simple 3-way toggle: Light / Dark / System (dev surface).
import React, { useEffect, useState } from "react";
import { View, Pressable, Text, StyleSheet } from "react-native";
import { useTheme } from "../theme/useTheme.jsx";
import { loadSavedScheme, saveScheme, resolveScheme, subscribeSystemScheme } from "../theme/scheme.jsx";

const OPTIONS = ["light", "dark", "system"];

export default function ThemeToggle({ compact = false }) {
  const { scheme, setScheme, colors, radius, spacing, line, tones } = useTheme();
  const [value, setValue] = useState(scheme);          // "light" | "dark"
  const [effective, setEffective] = useState(resolveScheme(scheme));

  // Load saved pref on mount (once)
  useEffect(() => {
    let isMounted = true;
    loadSavedScheme().then((pref) => {
      if (isMounted) {
        setValue(pref);
        setScheme(resolveScheme(pref)); // update provider with concrete scheme
        setEffective(resolveScheme(pref));
      }
    });
    const sub = subscribeSystemScheme((sys) => {
      if (value === "system") {
        setEffective(sys);
        setScheme(sys);
      }
    });
    return () => { isMounted = false; sub?.remove?.(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPick = async (opt) => {
    setValue(opt);
    setEffective(resolveScheme(opt));
    await saveScheme(opt);
    setScheme(resolveScheme(opt));
  };

  return (
    <View style={[styles.wrap, { borderColor: "#d1d5db", borderRadius: radius.md, padding: compact ? 4 : 6 }]}>
      {OPTIONS.map((opt) => {
        const active = value === opt;
        return (
          <Pressable
            key={opt}
            onPress={() => onPick(opt)}
            style={({ pressed }) => [
              styles.item,
              { borderRadius: radius.sm, paddingVertical: compact ? 6 : 8, paddingHorizontal: compact ? 8 : 10 },
              active && { backgroundColor: "#e7f5ff", borderWidth: 1, borderColor: "#cfe9ff" },
              pressed && { opacity: 0.85 }
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Set theme ${opt}`}
          >
            <Text style={{ fontWeight: active ? "700" : "500", color: active ? "#004aad" : "#334155" }}>
              {opt.charAt(0).toUpperCase() + opt.slice(1)}
            </Text>
          </Pressable>
        );
      })}
      <View style={{ marginLeft: 8, justifyContent: "center" }}>
        <Text style={{ fontSize: 12, color: "#64748b" }}>Now: {effective}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: "row", alignItems: "center", borderWidth: 1, backgroundColor: "#fff" },
  item: { marginRight: 6, alignItems: "center", justifyContent: "center" },
});

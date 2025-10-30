// /components/Skeleton.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { View, StyleSheet, Animated, Easing } from "react-native";
import { useTheme } from "../theme/useTheme";

// Optional shimmer dep (keeps working even if not installed)
let LinearGradientSafe = null;
try {
  LinearGradientSafe = require("expo-linear-gradient").LinearGradient;
} catch (e) {
  LinearGradientSafe = null;
}

/**
 * Skeleton — rect/line placeholder with optional shimmer.
 *
 * Props:
 * - variant: "rect" | "line" (default: "line")
 * - width?: number | string (default: "100%")
 * - height?: number (default: line => 12, rect => 80)
 * - radius?: number (default: theme.radii.md for rect, theme.radii.sm for line)
 * - shimmer?: boolean (default: true)
 * - duration?: number (ms, default: 1400)
 * - tone?: "base" | "onCard" (default: "onCard")
 * - style?: ViewStyle
 */
export function Skeleton({
  variant = "line",
  width = "100%",
  height,
  radius,
  shimmer = true,
  duration = 1400,
  tone = "onCard",
  style,
}) {
  const theme = useTheme() || {};
  const [layoutW, setLayoutW] = useState(0);

  const defaults = getDefaults(theme, variant, height, radius, tone);
  const bg = defaults.bg;
  const hi = defaults.hi;

  // Shimmer animation
  const progress = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!shimmer) return;
    const loop = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    loop.start();
    return () => loop.stop();
  }, [progress, duration, shimmer]);

  // Translate from -60% to +60% of width for smooth sweep
  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-0.6 * layoutW, 0.6 * layoutW],
  });

  return (
    <View
      onLayout={(e) => setLayoutW(e.nativeEvent.layout.width)}
      style={[
        styles.base,
        {
          width,
          height: height ?? defaults.height,
          borderRadius: radius ?? defaults.radius,
          backgroundColor: bg,
          overflow: "hidden",
        },
        style,
      ]}
      accessible
      accessibilityLabel="Loading"
      accessibilityRole="progressbar"
    >
      {shimmer && layoutW > 0 ? (
        <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ translateX }] }]}>
          {LinearGradientSafe ? (
            <LinearGradientSafe
              colors={[bg, hi, bg]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={StyleSheet.absoluteFill}
            />
          ) : (
            <View style={[StyleSheet.absoluteFill, { backgroundColor: hi, opacity: 0.45 }]} />
          )}
        </Animated.View>
      ) : null}
    </View>
  );
}

export function SkeletonLines({
  lines = 3,
  lineHeight = 12,
  lineGap,
  widths,
  shimmer = true,
  duration,
  tone,
  style,
}) {
  const theme = useTheme() || {};
  const spacing = theme.spacing || { xs: 6 };
  const gap = lineGap ?? spacing.xs;

  const computedWidths = useMemo(() => {
    if (Array.isArray(widths) && widths.length) return widths;
    return Array.from({ length: lines }, (_, i) => (i === lines - 1 ? "65%" : "100%"));
  }, [widths, lines]);

  return (
    <View style={[{ width: "100%" }, style]}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          variant="line"
          width={computedWidths[i]}
          height={lineHeight}
          shimmer={shimmer}
          duration={duration}
          tone={tone}
          style={{ marginBottom: i === lines - 1 ? 0 : gap }}
        />
      ))}
    </View>
  );
}

// ---- helpers ------------------------------------------------------------

function getDefaults(theme, variant, height, radius, tone) {
  const colors = (theme && theme.colors) || {};
  const radii = (theme && theme.radii) || {};
  const isLine = variant === "line";

  // Choose a base surface for tone context
  const surface =
    tone === "base"
      ? colors.surface || "#F4F6F8"
      : colors.surfaceAlt || "#FFFFFF";

  // Skeleton chroma with safe fallbacks
  const skeletonBase = colors.skeletonBase || (tone === "base" ? "rgba(0,0,0,0.07)" : "rgba(0,0,0,0.06)");
  const skeletonHi = colors.skeletonHighlight || (tone === "base" ? "rgba(255,255,255,0.40)" : "rgba(0,0,0,0.035)");

  // Composite over surface (keeps theme cohesion)
  const bg = composite(surface, skeletonBase);
  const hi = composite(surface, skeletonHi);

  return {
    bg,
    hi,
    radius: radius ?? (isLine ? (radii.sm ?? 6) : (radii.md ?? 10)),
    height: height ?? (isLine ? 12 : 80),
  };
}

/** Simple alpha-over compositing for subtle tone-corrected bg */
function composite(base, overlayRGBA) {
  const m = /rgba?\((\d+),\s?(\d+),\s?(\d+)(?:,\s?([0-9.]+))?\)/.exec(overlayRGBA || "");
  if (!m) return overlayRGBA || base;
  const [, r, g, b, aStr] = m;
  const a = aStr ? parseFloat(aStr) : 1;

  // If base is hex (e.g., #FFFFFF), blend; otherwise just return overlay color
  if (!base || typeof base !== "string" || !base.startsWith("#")) return overlayRGBA;

  const br = parseInt(base.slice(1, 3), 16);
  const bg = parseInt(base.slice(3, 5), 16);
  const bb = parseInt(base.slice(5, 7), 16);

  const rr = Math.round(a * parseInt(r, 10) + (1 - a) * br);
  const rg = Math.round(a * parseInt(g, 10) + (1 - a) * bg);
  const rb = Math.round(a * parseInt(b, 10) + (1 - a) * bb);

  return `rgb(${rr}, ${rg}, ${rb})`;
}

const styles = StyleSheet.create({
  base: {
    alignSelf: "stretch",
  },
});

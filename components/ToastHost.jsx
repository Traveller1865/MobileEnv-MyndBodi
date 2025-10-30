// /components/ToastHost.jsx
import React, { useCallback, useEffect, useMemo, useRef, useState, createContext, useContext } from "react";
import { View, Text, Pressable, Animated, Easing, StyleSheet, Platform, AccessibilityInfo } from "react-native";
import { useTheme } from "../theme/useTheme";
import { Ionicons } from "@expo/vector-icons";

const ToastContext = createContext(null);

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within <ToastHost />");
  return ctx;
};

let _id = 0;
const nextId = () => `${Date.now()}-${_id++}`;

const DEFAULT_DURATION = 3500;
const MAX_TOASTS = 3;

const toneIcon = {
  success: "checkmark-circle",
  error: "close-circle",
  warn: "alert-circle",
  info: "information-circle",
};

const toneLabel = {
  success: "Success",
  error: "Error",
  warn: "Warning",
  info: "Info",
};

export function ToastHost({
  placement = "top", // "top" | "bottom"
  allowSwipeToDismiss = true,
  children, // typically null; host lives at root
}) {
  const theme = useTheme();
  const [toasts, setToasts] = useState([]);

  const show = useCallback((opts = {}) => {
    const {
      id = nextId(),
      title,
      message,
      tone = "info",
      duration = DEFAULT_DURATION,
      action, // { label, onPress }
      placement: p,
    } = opts;

    const item = {
      id,
      title,
      message,
      tone,
      duration,
      action,
      placement: p || placement,
      createdAt: Date.now(),
    };

    setToasts((prev) => {
      const next = [item, ...prev];
      return next.slice(0, MAX_TOASTS);
    });

    // Screen reader announce
    const announce = [toneLabel[tone], title, message].filter(Boolean).join(". ");
    AccessibilityInfo.announceForAccessibility?.(announce);

    return id;
  }, [placement]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const dismissAll = useCallback(() => setToasts([]), []);

  const ctxValue = useMemo(() => ({ show, dismiss, dismissAll }), [show, dismiss, dismissAll]);

  const containerStyle = [
    styles.host,
    placement === "top" ? styles.hostTop : styles.hostBottom,
    { pointerEvents: "box-none" },
  ];

  return (
    <ToastContext.Provider value={ctxValue}>
      {children}
      <View style={containerStyle} pointerEvents="box-none">
        <View style={{ gap: theme.spacing.xs, width: "100%", alignItems: "center" }} pointerEvents="box-none">
          {toasts
            .filter((t) => (t.placement || placement) === placement)
            .map((t) => (
              <ToastItem
                key={t.id}
                toast={t}
                onClose={() => dismiss(t.id)}
                theme={theme}
                allowSwipeToDismiss={allowSwipeToDismiss}
              />
            ))}
        </View>
      </View>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, onClose, theme, allowSwipeToDismiss }) {
  const { tone, title, message, duration, action } = toast;

  // Animations
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(8)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const closing = useRef(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 180, easing: Easing.out(Easing.ease), useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 180, easing: Easing.out(Easing.ease), useNativeDriver: true }),
    ]).start();

    const timer = setTimeout(() => handleClose(), duration);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClose = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    Animated.parallel([
      Animated.timing(opacity, { toValue: 0, duration: 150, easing: Easing.in(Easing.ease), useNativeDriver: true }),
      Animated.timing(translateY, { toValue: -6, duration: 150, easing: Easing.in(Easing.ease), useNativeDriver: true }),
    ]).start(onClose);
  }, [onClose, opacity, translateY]);

  const onHorizontalGesture = (dx) => {
    if (!allowSwipeToDismiss) return;
    translateX.setValue(dx);
  };

  const onRelease = () => {
    if (!allowSwipeToDismiss) return;
    translateX.flattenOffset?.();
    translateX.addListener(({ value }) => {
      if (Math.abs(value) > 120) handleClose();
    });
    // snap back if not dismissed
    Animated.spring(translateX, { toValue: 0, useNativeDriver: true, bounciness: 6 }).start();
  };

  // Tone styles via theme tokens
  const tones = getTone(theme, tone);
  const containerTokenStyles = {
    backgroundColor: tones.bg,
    borderColor: tones.border,
    shadowColor: tones.shadow,
  };
  const iconColor = tones.icon;
  const titleColor = tones.fg;
  const msgColor = tones.subtle;

  return (
    <Animated.View
      style={[
        styles.card,
        {
          minWidth: 320,
          maxWidth: 480,
          borderRadius: theme.radii.lg,
          borderWidth: StyleSheet.hairlineWidth,
          paddingVertical: theme.spacing.sm,
          paddingHorizontal: theme.spacing.md,
          shadowOpacity: theme.shadows.md.opacity,
          shadowRadius: theme.shadows.md.radius,
          shadowOffset: theme.shadows.md.offset,
          transform: [{ translateY }, { translateX }],
          opacity,
          ...containerTokenStyles,
        },
      ]}
      onStartShouldSetResponder={() => allowSwipeToDismiss}
      onResponderMove={(e) => onHorizontalGesture(e.nativeEvent.pageX - e.nativeEvent.locationX)} // crude horizontal
      onResponderRelease={onRelease}
    >
      <View style={{ flexDirection: "row", alignItems: "flex-start", gap: theme.spacing.sm }}>
        <View style={{ paddingTop: 1 }}>
          {Ionicons ? <Ionicons name={toneIcon[tone] || toneIcon.info} size={22} color={iconColor} /> : null}
        </View>

        <View style={{ flex: 1 }}>
          {!!title && (
            <Text
              style={{
                fontFamily: theme.typography.title.family, // Montserrat per your setup
                fontWeight: theme.typography.title.weight || "600",
                fontSize: theme.typography.title.sm || 15,
                color: titleColor,
                marginBottom: message ? 2 : 0,
              }}
              accessibilityRole="header"
            >
              {title}
            </Text>
          )}
          {!!message && (
            <Text
              style={{
                fontFamily: theme.typography.body.family, // Nexa (data/misc)
                fontSize: theme.typography.body.sm || 14,
                color: msgColor,
              }}
              numberOfLines={3}
            >
              {message}
            </Text>
          )}

          {action?.label ? (
            <Pressable
              onPress={() => {
                try { action.onPress?.(); } finally { handleClose(); }
              }}
              style={({ pressed }) => ({
                alignSelf: "flex-start",
                paddingVertical: 6,
                paddingHorizontal: 10,
                marginTop: 8,
                borderRadius: theme.radii.md,
                backgroundColor: pressed ? tones.actionBgPressed : tones.actionBg,
              })}
            >
              <Text
                style={{
                  fontFamily: theme.typography.body.family,
                  fontSize: theme.typography.body.sm || 14,
                  color: tones.actionFg,
                  fontWeight: "600",
                }}
              >
                {action.label}
              </Text>
            </Pressable>
          ) : null}
        </View>

        <Pressable
          onPress={handleClose}
          hitSlop={8}
          style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1, padding: 2 })}
          accessibilityLabel="Dismiss notification"
        >
          {Ionicons ? <Ionicons name="close" size={18} color={msgColor} /> : <Text style={{ color: msgColor }}>×</Text>}
        </Pressable>
      </View>
    </Animated.View>
  );
}

function getTone(theme, tone) {
  // Expecting your tokens to expose tone palettes; fallback safely if not.
  const c = theme.colors;
  const t = (tone || "info").toLowerCase();

  const map = {
    success: {
      bg: c?.surfaceSuccess || c.surfaceAlt || "#EAF7EF",
      border: c?.lineSuccess || "#BCE5C8",
      fg: c?.textSuccess || "#155B33",
      subtle: c?.textMuted || "#3A4A3F",
      icon: c?.accentSuccess || "#21A366",
      shadow: c?.shadow || "#000",
      actionBg: c?.chipSuccessBg || "rgba(33,163,102,0.10)",
      actionBgPressed: "rgba(33,163,102,0.18)",
      actionFg: c?.accentSuccess || "#21A366",
    },
    error: {
      bg: c?.surfaceError || c.surfaceAlt || "#FDECEC",
      border: c?.lineError || "#F5B8B8",
      fg: c?.textError || "#7A1A1A",
      subtle: c?.textMuted || "#513B3B",
      icon: c?.accentError || "#D93025",
      shadow: c?.shadow || "#000",
      actionBg: c?.chipErrorBg || "rgba(217,48,37,0.10)",
      actionBgPressed: "rgba(217,48,37,0.18)",
      actionFg: c?.accentError || "#D93025",
    },
    warn: {
      bg: c?.surfaceWarn || c.surfaceAlt || "#FFF8EA",
      border: c?.lineWarn || "#F4D49B",
      fg: c?.textWarn || "#7A4B0A",
      subtle: c?.textMuted || "#5B4A33",
      icon: c?.accentWarn || "#C68400",
      shadow: c?.shadow || "#000",
      actionBg: c?.chipWarnBg || "rgba(198,132,0,0.10)",
      actionBgPressed: "rgba(198,132,0,0.18)",
      actionFg: c?.accentWarn || "#C68400",
    },
    info: {
      bg: c?.surfaceInfo || c.surfaceAlt || "#EEF5FF",
      border: c?.lineInfo || "#BCD8FF",
      fg: c?.textInfo || "#0F3B75",
      subtle: c?.textMuted || "#3B495C",
      icon: c?.accentInfo || "#1A73E8",
      shadow: c?.shadow || "#000",
      actionBg: c?.chipInfoBg || "rgba(26,115,232,0.10)",
      actionBgPressed: "rgba(26,115,232,0.18)",
      actionFg: c?.accentInfo || "#1A73E8",
    },
  };

  return map[t] || map.info;
}

const styles = StyleSheet.create({
  host: {
    position: "absolute",
    left: 0,
    right: 0,
    zIndex: 9999,
    paddingHorizontal: 12,
  },
  hostTop: {
    top: Platform.select({ ios: 68, android: 12, default: 12 }),
  },
  hostBottom: {
    bottom: 32,
  },
  card: {
    width: "100%",
  },
});

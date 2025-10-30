// /components/EmptyState.jsx
import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../theme/useTheme";
import { Button } from "./Button";

/**
 * EmptyState — centered, tone-aware placeholder.
 *
 * Required:
 * - title: string
 *
 * Optional:
 * - subtitle?: string
 * - actionLabel?: string
 * - onAction?: () => void
 * - secondaryAction?: { label: string, onPress: () => void }
 * - tone?: "default" | "info" | "success" | "warn" | "error" (default "default")
 * - iconName?: Ionicons glyph (defaults by tone)
 * - compact?: boolean (reduced spacing/size)
 * - style?: ViewStyle (wrapper)
 * - contentStyle?: ViewStyle (inner column)
 * - children?: ReactNode (renders under subtitle, above actions)
 */
export function EmptyState({
  title,
  subtitle,
  actionLabel,
  onAction,
  secondaryAction,
  tone = "default",
  iconName,
  compact = false,
  style,
  contentStyle,
  children,
}) {
  const theme = useTheme();
  const t = resolveTone(theme, tone);

  const spacingY = compact ? theme.spacing.sm : theme.spacing.md;
  const titleSize = compact ? (theme.typography.title.sm || 16) : (theme.typography.title.md || 18);
  const iconSize = compact ? 40 : 56;

  return (
    <View
      style={[
        {
          alignItems: "center",
          justifyContent: "center",
          paddingVertical: compact ? theme.spacing.md : theme.spacing.lg,
          paddingHorizontal: theme.spacing.md,
          backgroundColor: t.bg,
          borderRadius: theme.radii.lg,
          borderWidth: t.border ? 1 : 0,
          borderColor: t.border,
        },
        style,
      ]}
      accessibilityRole="summary"
      accessibilityLabel={subtitle ? `${title}. ${subtitle}` : title}
    >
      <View style={[{ alignItems: "center", maxWidth: 520, width: "100%" }, contentStyle]}>
        {/* Icon */}
        <View style={{ marginBottom: spacingY }}>
          <Ionicons
            name={iconName || t.iconName}
            size={iconSize}
            color={t.icon}
            accessibilityElementsHidden
            importantForAccessibility="no"
          />
        </View>

        {/* Title */}
        <Text
          style={{
            textAlign: "center",
            color: t.fg,
            fontFamily: theme.typography.title.family, // Montserrat
            fontSize: titleSize,
            fontWeight: theme.typography.title.weight || "600",
          }}
        >
          {title}
        </Text>

        {/* Subtitle */}
        {subtitle ? (
          <Text
            style={{
              marginTop: theme.spacing.xs,
              textAlign: "center",
              color: t.subtle,
              fontFamily: theme.typography.body.family, // Nexa
              fontSize: theme.typography.body.sm || 14,
              lineHeight: (theme.typography.body.lhSm || 20),
            }}
          >
            {subtitle}
          </Text>
        ) : null}

        {/* Custom children (chips, hints, etc.) */}
        {children ? <View style={{ marginTop: spacingY }}>{children}</View> : null}

        {/* Actions */}
        {(actionLabel || secondaryAction) ? (
          <View
            style={{
              marginTop: spacingY,
              flexDirection: "row",
              gap: theme.spacing.sm,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {actionLabel ? (
              <Button
                variant="solid"
                label={actionLabel}
                onPress={onAction}
                // subtle tone mapping -> use primary/accent by default
              />
            ) : null}

            {secondaryAction ? (
              <Button
                variant="outline"
                label={secondaryAction.label}
                onPress={secondaryAction.onPress}
              />
            ) : null}
          </View>
        ) : null}
      </View>
    </View>
  );
}

// ---- helpers ------------------------------------------------------------

function resolveTone(theme, tone) {
  const c = theme.colors || {};
  const t = (tone || "default").toLowerCase();

  const map = {
    default: {
      bg: c.surfaceAlt || "#FFFFFF",
      border: c.line || "#E3E8EF",
      fg: c.text || "#0F1728",
      subtle: c.textMuted || "#5B6577",
      icon: c.accentInfo || "#1A73E8",
      iconName: "document-text-outline",
    },
    info: {
      bg: c.surfaceInfo || "#EEF5FF",
      border: c.lineInfo || "#BCD8FF",
      fg: c.textInfo || "#0F3B75",
      subtle: c.textMuted || "#415067",
      icon: c.accentInfo || "#1A73E8",
      iconName: "information-circle-outline",
    },
    success: {
      bg: c.surfaceSuccess || "#EAF7EF",
      border: c.lineSuccess || "#BCE5C8",
      fg: c.textSuccess || "#155B33",
      subtle: c.textMuted || "#3A4A3F",
      icon: c.accentSuccess || "#21A366",
      iconName: "checkmark-circle-outline",
    },
    warn: {
      bg: c.surfaceWarn || "#FFF8EA",
      border: c.lineWarn || "#F4D49B",
      fg: c.textWarn || "#7A4B0A",
      subtle: c.textMuted || "#5B4A33",
      icon: c.accentWarn || "#C68400",
      iconName: "alert-circle-outline",
    },
    error: {
      bg: c.surfaceError || "#FDECEC",
      border: c.lineError || "#F5B8B8",
      fg: c.textError || "#7A1A1A",
      subtle: c.textMuted || "#513B3B",
      icon: c.accentError || "#D93025",
      iconName: "close-circle-outline",
    },
  };

  return map[t] || map.default;
}

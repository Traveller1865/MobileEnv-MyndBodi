// /app/(tabs)/index.jsx
import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { useTheme } from "../../theme/useTheme";

// --- Compat shims: support both named and default exports -----------------
import * as ScreenMod from "../../components/Screen";
const Screen = ScreenMod.Screen || ScreenMod.default;

import * as SectionMod from "../../components/Section";
const Section = SectionMod.Section || SectionMod.default;

import * as CardMod from "../../components/card";
const Card = CardMod.Card || CardMod.default;

import * as RowMod from "../../components/Row";
const Row = RowMod.Row || RowMod.default;

import * as SpacerMod from "../../components/Spacer";
const Spacer = SpacerMod.Spacer || SpacerMod.default;

import * as DividerMod from "../../components/Divider";
const Divider = DividerMod.Divider || DividerMod.default;

import * as ButtonMod from "../../components/Button";
const Button = ButtonMod.Button || ButtonMod.default;

import * as BannerMod from "../../components/Banner";
const Banner = BannerMod.Banner || BannerMod.default;

import * as SevBadgeMod from "../../components/SeverityBadge";
const SeverityBadge = SevBadgeMod.SeverityBadge || SevBadgeMod.default;

import * as SkeletonMod from "../../components/Skeleton";
const Skeleton = SkeletonMod.Skeleton || SkeletonMod.default;
const SkeletonLines = SkeletonMod.SkeletonLines || (() => null);

import * as EmptyStateMod from "../../components/EmptyState";
const EmptyState = EmptyStateMod.EmptyState || EmptyStateMod.default;

// -------------------------------------------------------------------------

export default function Dashboard() {
  const theme = useTheme() || {};
  const spacing = theme.spacing || { xs: 6, sm: 8, md: 12, lg: 16, xl: 24 };

  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  // --- mock placeholders -------------------------------------------------
  const healthScore = 72; // pretend composite (0-100)
  const notifications = [
    { id: "1", tone: "warn",    title: "Low HRV trend", msg: "Down 12% vs 30-day baseline." },
    { id: "2", tone: "info",    title: "Sync complete", msg: "Wearable data updated at 6:05 AM." },
    { id: "3", tone: "success", title: "Hydration streak", msg: "7 days hitting your water goal." },
  ];

  const keyMetrics = [
    { key: "sleep", label: "Sleep", value: "7h 42m", delta: "+6%", level: "success" },
    { key: "hrv",   label: "HRV",   value: "58 ms",  delta: "-8%", level: "important" },
    { key: "steps", label: "Steps", value: "8,942",  delta: "+12%", level: "success" },
    { key: "hydr",  label: "Hydration", value: "82%", delta: "—", level: "info" },
  ];

  const actions = [
    { key: "water",   label: "Log Water",     onPress: () => {} },
    { key: "food",    label: "Log Food",      onPress: () => {} },
    { key: "insight", label: "Check Insight", onPress: () => {} },
    { key: "journal", label: "Journal",       onPress: () => {} },
  ];

  return (
    <Screen scroll>
      {/* HEALTH SCORE ----------------------------------------------------- */}
      <Section title="Health Score">
        <Card>
          <View style={{ padding: spacing.md, gap: spacing.md }}>
            {loading ? (
              <>
                <Skeleton variant="rect" height={120} />
                <SkeletonLines lines={2} />
              </>
            ) : (
              <>
                <View
                  style={{
                    height: 120,
                    borderRadius: (theme.radii && theme.radii.lg) || 12,
                    backgroundColor: (theme.colors && theme.colors.surfaceAlt) || "#fff",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <SeverityBadge
                    level={healthScore >= 80 ? "success" : healthScore >= 60 ? "info" : "important"}
                    variant="solid"
                    size="md"
                    label={`Score ${healthScore}`}
                  />
                </View>

                <Row align="center" justify="space-between">
                  <Row align="center" gap={spacing.xs}>
                    <SeverityBadge level="info" variant="soft" size="xs" label="Health" />
                    <SeverityBadge level="important" variant="soft" size="xs" label="Activity" />
                    <SeverityBadge level="success" variant="soft" size="xs" label="Recovery" />
                  </Row>
                  <Button variant="outline" label="View Details" onPress={() => {}} />
                </Row>
              </>
            )}
          </View>
        </Card>
      </Section>

      <Spacer size="md" />

      {/* KEY METRICS ------------------------------------------------------ */}
      <Section title="Key Metrics">
        <Card>
          <View style={{ padding: spacing.md, gap: spacing.md }}>
            {loading ? (
              <>
                <Row gap={spacing.md}>
                  <Skeleton variant="rect" height={72} />
                </Row>
                <SkeletonLines lines={2} />
              </>
            ) : (
              <>
                <Row gap={spacing.sm} wrap>
                  {keyMetrics.map((m) => (
                    <MetricTile key={m.key} label={m.label} value={m.value} delta={m.delta} level={m.level} />
                  ))}
                </Row>
                <Divider />
                <Row justify="flex-end">
                  <Button variant="ghost" label="Customize" onPress={() => {}} />
                </Row>
              </>
            )}
          </View>
        </Card>
      </Section>

      <Spacer size="md" />

      {/* QUICK ACTIONS ---------------------------------------------------- */}
      <Section title="Quick Actions">
        <Card>
          <View style={{ padding: spacing.md }}>
            {loading ? (
              <Row gap={spacing.sm}>
                <Skeleton variant="rect" height={40} />
                <Skeleton variant="rect" height={40} />
                <Skeleton variant="rect" height={40} />
                <Skeleton variant="rect" height={40} />
              </Row>
            ) : (
              <Row gap={spacing.sm} wrap>
                {actions.map((a) => (
                  <Button key={a.key} variant="solid" size="md" label={a.label} onPress={a.onPress} />
                ))}
              </Row>
            )}
          </View>
        </Card>
      </Section>

      <Spacer size="md" />

      {/* NOTIFICATIONS ---------------------------------------------------- */}
      <Section title="Notifications">
        {loading ? (
          <Card>
            <View style={{ padding: spacing.md, gap: spacing.sm }}>
              <SkeletonLines lines={3} />
            </View>
          </Card>
        ) : notifications.length === 0 ? (
          <EmptyState
            title="You’re all caught up"
            subtitle="New alerts and insights will appear here."
            actionLabel="Refresh"
            onAction={() => {}}
            tone="success"
          />
        ) : (
          <View style={{ gap: spacing.sm }}>
            {notifications.map((n) => (
              <Banner
                key={n.id}
                tone={n.tone}
                title={n.title}
                message={n.msg}
                dismissible
                elevated
              />
            ))}
          </View>
        )}
      </Section>

      <Spacer size="xl" />
    </Screen>
  );
}

/** Metric tile (placeholder: text inline for maximum compatibility) */
function MetricTile({ label, value, delta, level }) {
  const theme = useTheme() || {};
  const spacing = theme.spacing || { xs: 6, sm: 8, md: 12 };
  const colors = theme.colors || {};
  const body = (theme.typography && theme.typography.body) || {};

  return (
    <Card tone="neutral" style={{ flex: 1, minWidth: 150 }}>
      <View style={{ padding: spacing.md, gap: spacing.xs }}>
        <Row align="center" justify="space-between">
          <Text
            style={{
              color: colors.textMuted || "#556070",
              fontFamily: body.family || undefined,
              fontSize: body.xs || 12,
            }}
          >
            {label}
          </Text>
          <SeverityBadge level={level} variant="soft" size="xs" label={delta} />
        </Row>
        <Text
          style={{
            color: colors.text || "#0F1728",
            fontFamily: (theme.typography && theme.typography.title && theme.typography.title.family) || undefined,
            fontSize: (theme.typography && theme.typography.title && (theme.typography.title.sm || 16)) || 16,
            fontWeight: (theme.typography && theme.typography.title && theme.typography.title.weight) || "600",
          }}
        >
          {value}
        </Text>
      </View>
    </Card>
  );
}

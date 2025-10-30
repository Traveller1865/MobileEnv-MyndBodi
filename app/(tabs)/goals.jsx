// /app/(tabs)/goals.jsx
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../../theme/useTheme";

// --- compat shims --------------------------------------------------------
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

import * as SevMod from "../../components/SeverityBadge";
const SeverityBadge = SevMod.SeverityBadge || SevMod.default;

import * as SkeletonMod from "../../components/Skeleton";
const Skeleton = SkeletonMod.Skeleton || SkeletonMod.default;
const SkeletonLines = SkeletonMod.SkeletonLines || (() => null);

import * as EmptyMod from "../../components/EmptyState";
const EmptyState = EmptyMod.EmptyState || EmptyMod.default;
// -------------------------------------------------------------------------

export default function Goals() {
  const theme = useTheme() || {};
  const spacing = theme.spacing || { xs: 6, sm: 8, md: 12, lg: 16, xl: 24 };
  const colors = theme.colors || {};
  const title = theme.typography?.title || {};
  const body = theme.typography?.body || {};

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  // --- mock data ---------------------------------------------------------
  const dailyTargets = [
    { id: "steps",   label: "Steps",           target: "10,000", value: "8,420",   pct: 84,  tone: "info" },
    { id: "water",   label: "Water",           target: "96 oz",  value: "64 oz",   pct: 67,  tone: "success" },
    { id: "sleep",   label: "Sleep",           target: "7:30",   value: "6:40",    pct: 89,  tone: "important" },
    { id: "meditate",label: "Meditation",      target: "10 min", value: "6 min",   pct: 60,  tone: "info" },
  ];

  const streaks = [
    { id: "hydration", label: "Hydration",   days: 7, tone: "success" },
    { id: "steps",     label: "Steps 8k+",   days: 3, tone: "info" },
    { id: "sleep",     label: "Sleep >7h",   days: 1, tone: "important" },
  ];

  const weeklySummary = [
    { id: "hrv",     label: "HRV",           change: "+6%",   tone: "success" },
    { id: "rhr",     label: "Resting HR",    change: "-2 bpm",tone: "success" },
    { id: "sleep",   label: "Sleep",         change: "+4%",   tone: "info" },
    { id: "steps7d", label: "Steps (avg)",   change: "-9%",   tone: "critical" },
  ];

  return (
    <Screen scroll>
      {/* DAILY TARGETS ---------------------------------------------------- */}
      <Section title="Daily Targets">
        <Card>
          <View style={{ padding: spacing.md, gap: spacing.sm }}>
            {loading ? (
              <>
                <Skeleton variant="rect" height={68} />
                <Skeleton variant="rect" height={68} />
                <Skeleton variant="rect" height={68} />
              </>
            ) : dailyTargets.length === 0 ? (
              <EmptyState
                title="No targets yet"
                subtitle="Create daily goals to track progress here."
                actionLabel="Add Target"
                onAction={() => {}}
                tone="info"
              />
            ) : (
              dailyTargets.map((t, i) => (
                <TargetRow key={t.id} t={t} last={i === dailyTargets.length - 1} />
              ))
            )}
          </View>
        </Card>
        <Row justify="flex-end" style={{ paddingTop: spacing.xs }}>
          <Button variant="ghost" label="Manage Targets" onPress={() => {}} />
        </Row>
      </Section>

      <Spacer size="md" />

      {/* STREAKS ---------------------------------------------------------- */}
      <Section title="Streaks">
        <Card>
          <View style={{ padding: spacing.md, gap: spacing.sm }}>
            {loading ? (
              <SkeletonLines lines={3} />
            ) : streaks.length === 0 ? (
              <EmptyState
                title="No streaks yet"
                subtitle="Hit your targets daily to start a streak."
                tone="info"
              />
            ) : (
              <Row gap={spacing.sm} wrap>
                {streaks.map((s) => (
                  <StreakPill key={s.id} s={s} />
                ))}
              </Row>
            )}
          </View>
        </Card>
      </Section>

      <Spacer size="md" />

      {/* WEEKLY SUMMARY --------------------------------------------------- */}
      <Section title="Weekly Summary">
        <Card>
          <View style={{ padding: spacing.md, gap: spacing.sm }}>
            {loading ? (
              <>
                <SkeletonLines lines={4} />
              </>
            ) : (
              weeklySummary.map((w, i) => (
                <Row key={w.id} align="center" justify="space-between" style={{ paddingVertical: 6 }}>
                  <Text style={{ color: colors.text || "#0F1728", fontFamily: body.family, fontSize: 14 }}>
                    {w.label}
                  </Text>
                  <SeverityBadge level={w.tone} label={w.change} size="xs" variant="soft" />
                </Row>
              ))
            )}
          </View>
        </Card>
      </Section>

      <Spacer size="xl" />
    </Screen>
  );
}

// ---- subcomponents ------------------------------------------------------

function TargetRow({ t, last }) {
  const theme = useTheme() || {};
  const spacing = theme.spacing || { sm: 8, md: 12 };
  const colors = theme.colors || {};
  const body = theme.typography?.body || {};
  const radii = theme.radii || { md: 10 };

  const pct = clampPct(t.pct);
  const barBg = colors.surfaceAlt || "#FFFFFF";
  const fill = pickFill(colors, t.tone);

  return (
    <View style={{ gap: spacing.xs }}>
      <Row align="center" justify="space-between">
        <Text style={{ color: colors.text || "#0F1728", fontFamily: body.family, fontSize: 14 }}>
          {t.label}
        </Text>
        <Text style={{ color: colors.textMuted || "#5B6577", fontFamily: body.family, fontSize: 13 }}>
          {t.value} / {t.target}
        </Text>
      </Row>

      {/* progress bar */}
      <View
        style={{
          height: 10,
          borderRadius: radii.md,
          backgroundColor: barBg,
          overflow: "hidden",
        }}
      >
        <View style={{ width: `${pct}%`, height: "100%", backgroundColor: fill }} />
      </View>

      <Row align="center" justify="space-between">
        <SeverityBadge level={t.tone} size="xs" variant="outline" label={`${pct}%`} />
        <Row gap={spacing.xs}>
          <Button variant="outline" label="-1" onPress={() => {}} />
          <Button variant="solid" label="+1" onPress={() => {}} />
        </Row>
      </Row>

      {!last ? <Divider /> : null}
    </View>
  );
}

function StreakPill({ s }) {
  const theme = useTheme() || {};
  const colors = theme.colors || {};
  const body = theme.typography?.body || {};
  const radii = theme.radii || { lg: 12 };
  const spacing = theme.spacing || { xs: 6, sm: 8 };

  const bg = colors.surface || "#F6F8FB";
  const fg = colors.text || "#0F1728";
  const muted = colors.textMuted || "#5B6577";

  return (
    <View
      style={{
        paddingVertical: spacing.xs,
        paddingHorizontal: spacing.sm,
        borderRadius: radii.lg,
        backgroundColor: bg,
        borderWidth: StyleSheet?.hairlineWidth || 1,
        borderColor: colors.line || "#E3E8EF",
      }}
    >
      <Row align="center" gap={6}>
        <SeverityBadge level={s.tone} variant="soft" size="xs" label={`${s.days}d`} />
        <Text style={{ color: fg, fontFamily: body.family, fontSize: 13, fontWeight: "600" }}>
          {s.label}
        </Text>
        <Text style={{ color: muted, fontFamily: body.family, fontSize: 12 }}>streak</Text>
      </Row>
    </View>
  );
}

// ---- utils --------------------------------------------------------------

function clampPct(p) {
  const n = Number(p);
  if (Number.isNaN(n)) return 0;
  return Math.max(0, Math.min(100, n));
}

function pickFill(colors = {}, tone) {
  switch (tone) {
    case "success": return colors.accentSuccess || "#21A366";
    case "critical": return colors.accentError || "#D93025";
    case "important": return colors.accentWarn || "#C68400";
    case "info":
    default: return colors.accentInfo || "#1A73E8";
  }
}

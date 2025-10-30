// /app/(tabs)/insights.jsx
import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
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

import * as SeverityMod from "../../components/SeverityBadge";
const SeverityBadge = SeverityMod.SeverityBadge || SeverityMod.default;

import * as SkeletonMod from "../../components/Skeleton";
const Skeleton = SkeletonMod.Skeleton || SkeletonMod.default;
const SkeletonLines = SkeletonMod.SkeletonLines || (() => null);

import * as EmptyMod from "../../components/EmptyState";
const EmptyState = EmptyMod.EmptyState || EmptyMod.default;

// -------------------------------------------------------------------------

export default function Insights() {
  const theme = useTheme() || {};
  const spacing = theme.spacing || { sm: 8, md: 12, lg: 16 };
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  // --- mock data ---------------------------------------------------------
  const weekSummary = { avgScore: 74, trend: +3, msg: "Up 3 pts vs last week" };
  const trends = [
    { label: "HRV", change: "+8%", tone: "success" },
    { label: "Resting HR", change: "-3 bpm", tone: "success" },
    { label: "Sleep Duration", change: "+5%", tone: "info" },
    { label: "Steps", change: "-10%", tone: "important" },
  ];
  const watching = [
    { metric: "Hydration %", status: "Stable", tone: "info" },
    { metric: "VO₂ Max", status: "Improving", tone: "success" },
    { metric: "Stress Score", status: "Elevated", tone: "critical" },
  ];
  const targets = [
    { goal: "Sleep > 7 h", progress: "92%", tone: "success" },
    { goal: "Steps 10 k", progress: "84%", tone: "info" },
    { goal: "Meditate 10 min", progress: "65%", tone: "important" },
  ];
  const aiFeed = [
    { id: 1, title: "Good recovery pattern", msg: "HRV ↑ 8 % week-over-week." },
    { id: 2, title: "Hydration lag", msg: "Water intake dropped 15 % on weekends." },
    { id: 3, title: "Workout intensity", msg: "Average HR zone 4 sessions ↑ 2 days." },
  ];

  return (
    <Screen scroll>
      {/* WEEK HERO -------------------------------------------------------- */}
      <Section title="This Week">
        <Card>
          <View style={{ padding: spacing.lg, alignItems: "center", gap: spacing.sm }}>
            {loading ? (
              <>
                <Skeleton variant="rect" height={90} />
                <SkeletonLines lines={2} />
              </>
            ) : (
              <>
                <SeverityBadge
                  level={weekSummary.avgScore >= 80 ? "success" : "info"}
                  variant="solid"
                  size="md"
                  label={`${weekSummary.avgScore}`}
                />
                <Text
                  style={{
                    color: theme.colors?.text || "#0F1728",
                    fontFamily: theme.typography?.title?.family,
                    fontSize: theme.typography?.title?.lg || 22,
                    fontWeight: "700",
                  }}
                >
                  {weekSummary.msg}
                </Text>
              </>
            )}
          </View>
        </Card>
      </Section>

      <Spacer size="md" />

      {/* TRENDS ----------------------------------------------------------- */}
      <Section title="Trends">
        <Card>
          <View style={{ padding: spacing.md, gap: spacing.sm }}>
            {loading ? (
              <SkeletonLines lines={4} />
            ) : (
              trends.map((t, i) => (
                <Row key={i} align="center" justify="space-between">
                  <Text
                    style={{
                      color: theme.colors?.text || "#0F1728",
                      fontFamily: theme.typography?.body?.family,
                      fontSize: 14,
                    }}
                  >
                    {t.label}
                  </Text>
                  <SeverityBadge level={t.tone} label={t.change} size="xs" variant="soft" />
                </Row>
              ))
            )}
          </View>
        </Card>
      </Section>

      <Spacer size="md" />

      {/* WATCHING --------------------------------------------------------- */}
      <Section title="Watching">
        <Card>
          <View style={{ padding: spacing.md, gap: spacing.sm }}>
            {loading ? (
              <SkeletonLines lines={3} />
            ) : (
              watching.map((w, i) => (
                <Row key={i} align="center" justify="space-between">
                  <Text
                    style={{
                      color: theme.colors?.text || "#0F1728",
                      fontFamily: theme.typography?.body?.family,
                      fontSize: 14,
                    }}
                  >
                    {w.metric}
                  </Text>
                  <SeverityBadge level={w.tone} label={w.status} size="xs" variant="outline" />
                </Row>
              ))
            )}
          </View>
        </Card>
      </Section>

      <Spacer size="md" />

      {/* TARGETS ---------------------------------------------------------- */}
      <Section title="Targets">
        <Card>
          <View style={{ padding: spacing.md, gap: spacing.sm }}>
            {loading ? (
              <SkeletonLines lines={3} />
            ) : (
              targets.map((g, i) => (
                <Row key={i} align="center" justify="space-between">
                  <Text
                    style={{
                      color: theme.colors?.text || "#0F1728",
                      fontFamily: theme.typography?.body?.family,
                      fontSize: 14,
                    }}
                  >
                    {g.goal}
                  </Text>
                  <SeverityBadge level={g.tone} label={g.progress} size="xs" variant="soft" />
                </Row>
              ))
            )}
          </View>
        </Card>
      </Section>

      <Spacer size="md" />

      {/* AI FEED ---------------------------------------------------------- */}
      <Section title="AI Feed">
        {loading ? (
          <Card>
            <View style={{ padding: spacing.md, gap: spacing.sm }}>
              <SkeletonLines lines={3} />
            </View>
          </Card>
        ) : aiFeed.length === 0 ? (
          <EmptyState
            title="No new insights"
            subtitle="AI-driven feedback will appear here as data syncs."
            tone="info"
          />
        ) : (
          aiFeed.map((item) => (
            <Card key={item.id}>
              <View style={{ padding: spacing.md, gap: spacing.xs }}>
                <Text
                  style={{
                    color: theme.colors?.text || "#0F1728",
                    fontFamily: theme.typography?.title?.family,
                    fontSize: 15,
                    fontWeight: "600",
                  }}
                >
                  {item.title}
                </Text>
                <Text
                  style={{
                    color: theme.colors?.textMuted || "#5B6577",
                    fontFamily: theme.typography?.body?.family,
                    fontSize: 13,
                  }}
                >
                  {item.msg}
                </Text>
              </View>
            </Card>
          ))
        )}
      </Section>

      <Spacer size="xl" />
    </Screen>
  );
}

// /app/(tabs)/tracking.jsx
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

import * as ButtonMod from "../../components/Button";
const Button = ButtonMod.Button || ButtonMod.default;

import * as SegmentedMod from "../../components/Segmented";
const Segmented = SegmentedMod.Segmented || SegmentedMod.default;

import * as SkeletonMod from "../../components/Skeleton";
const Skeleton = SkeletonMod.Skeleton || SkeletonMod.default;
const SkeletonLines = SkeletonMod.SkeletonLines || (() => null);

import * as EmptyMod from "../../components/EmptyState";
const EmptyState = EmptyMod.EmptyState || EmptyMod.default;

import * as SevMod from "../../components/SeverityBadge";
const SeverityBadge = SevMod.SeverityBadge || SevMod.default;
// -------------------------------------------------------------------------

const TABS = [
  { label: "Activity", value: "activity" },
  { label: "Diet", value: "diet" },
  { label: "Journal", value: "journal" },
  { label: "Water", value: "water" },
  { label: "Deep Insight", value: "insight" },
];

export default function Tracking() {
  const theme = useTheme() || {};
  const spacing = theme.spacing || { xs: 6, sm: 8, md: 12, lg: 16, xl: 24 };
  const colors = theme.colors || {};
  const title = theme.typography?.title || {};
  const body = theme.typography?.body || {};

  const [tab, setTab] = useState("activity");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, [tab]);

  return (
    <Screen scroll>
      {/* Top Segmented Control */}
      <Section title="Tracking">
        <Card>
          <View style={{ padding: spacing.md }}>
            <Segmented options={TABS} value={tab} onChange={setTab} />
          </View>
        </Card>
      </Section>

      <Spacer size="md" />

      {tab === "activity" && (
        <Section title="Activity">
          {loading ? (
            <Card><View style={{ padding: spacing.md, gap: spacing.sm }}>
              <Skeleton variant="rect" height={140} />
              <SkeletonLines lines={3} />
            </View></Card>
          ) : (
            <>
              <Card>
                <View style={{ padding: spacing.md, gap: spacing.sm }}>
                  <Text
                    style={{
                      color: colors.text || "#0F1728",
                      fontFamily: title.family,
                      fontSize: title.md || 18,
                      fontWeight: title.weight || "600",
                    }}
                  >
                    Today’s Summary
                  </Text>
                  <Row gap={spacing.sm} wrap>
                    <ActivityStat label="Steps" value="8,420" delta="+12%" tone="success" />
                    <ActivityStat label="Active min" value="46 min" delta="+8%" tone="info" />
                    <ActivityStat label="Calories" value="612" delta="—" tone="important" />
                    <ActivityStat label="VO₂ Max" value="41" delta="+1" tone="success" />
                  </Row>
                </View>
              </Card>
              <Spacer size="sm" />
              <Card>
                <View style={{ padding: spacing.md }}>
                  <Text
                    style={{
                      color: colors.text || "#0F1728",
                      fontFamily: title.family,
                      fontSize: title.sm || 16,
                      fontWeight: title.weight || "600",
                      marginBottom: spacing.sm,
                    }}
                  >
                    Recent Sessions
                  </Text>
                  <SessionRow name="Zone 2 Run" when="Today 6:10 AM" stat="34 min" />
                  <Divider />
                  <SessionRow name="Mobility" when="Yesterday 8:05 PM" stat="15 min" />
                  <Divider />
                  <SessionRow name="Walk" when="Mon 5:42 PM" stat="22 min" />
                </View>
              </Card>
            </>
          )}
        </Section>
      )}

      {tab === "diet" && (
        <Section title="Diet">
          {loading ? (
            <Card><View style={{ padding: spacing.md, gap: spacing.sm }}>
              <SkeletonLines lines={4} />
              <Skeleton variant="rect" height={44} />
            </View></Card>
          ) : (
            <>
              <Card>
                <View style={{ padding: spacing.md, gap: spacing.sm }}>
                  <Row align="center" justify="space-between">
                    <Text style={{ color: colors.text || "#0F1728", fontFamily: body.family, fontSize: 14 }}>
                      Calories (est.)
                    </Text>
                    <SeverityBadge level="info" label="1,820 / 2,300" size="xs" variant="soft" />
                  </Row>
                  <Row gap={spacing.sm} wrap>
                    <Button variant="solid" label="Log Meal" onPress={() => {}} />
                    <Button variant="outline" label="Scan Barcode" onPress={() => {}} />
                    <Button variant="ghost" label="Add Photo" onPress={() => {}} />
                  </Row>
                </View>
              </Card>
              <Spacer size="sm" />
              <Card>
                <View style={{ padding: spacing.md, gap: spacing.xs }}>
                  <Text
                    style={{
                      color: colors.text || "#0F1728",
                      fontFamily: title.family,
                      fontSize: title.sm || 16,
                      fontWeight: title.weight || "600",
                    }}
                  >
                    Today’s Meals
                  </Text>
                  <Text style={{ color: colors.textMuted || "#5B6577", fontFamily: body.family, fontSize: 13 }}>
                    Log your first meal to see macro breakdowns here.
                  </Text>
                </View>
              </Card>
            </>
          )}
        </Section>
      )}

      {tab === "journal" && (
        <Section title="Journal">
          {loading ? (
            <Card><View style={{ padding: spacing.md }}><SkeletonLines lines={3} /></View></Card>
          ) : (
            <>
              <Card>
                <View style={{ padding: spacing.md, gap: spacing.sm }}>
                  <Text
                    style={{
                      color: colors.text || "#0F1728",
                      fontFamily: title.family,
                      fontSize: title.sm || 16,
                      fontWeight: title.weight || "600",
                    }}
                  >
                    Reflections
                  </Text>
                  <Row gap={spacing.sm} wrap>
                    <Button variant="solid" label="New Entry" onPress={() => {}} />
                    <Button variant="outline" label="Add Mood" onPress={() => {}} />
                  </Row>
                </View>
              </Card>
              <Spacer size="sm" />
              <EmptyState
                title="No entries yet"
                subtitle="Capture a quick note or mood to start building your timeline."
                actionLabel="Write Now"
                onAction={() => {}}
                tone="info"
              />
            </>
          )}
        </Section>
      )}

      {tab === "water" && (
        <Section title="Water">
          {loading ? (
            <Card><View style={{ padding: spacing.md }}>
              <Skeleton variant="rect" height={64} />
            </View></Card>
          ) : (
            <>
              <Card>
                <View style={{ padding: spacing.md, gap: spacing.sm }}>
                  <Row align="center" justify="space-between">
                    <Text style={{ color: colors.text || "#0F1728", fontFamily: body.family, fontSize: 14 }}>
                      Today’s Intake
                    </Text>
                    <SeverityBadge level="success" label="64 / 96 oz" size="xs" variant="solid" />
                  </Row>
                  <Row gap={spacing.sm} wrap>
                    <Button variant="solid" label="+8 oz" onPress={() => {}} />
                    <Button variant="solid" label="+12 oz" onPress={() => {}} />
                    <Button variant="outline" label="Custom" onPress={() => {}} />
                  </Row>
                </View>
              </Card>
              <Spacer size="sm" />
              <Card>
                <View style={{ padding: spacing.md }}>
                  <Text style={{ color: colors.textMuted || "#5B6577", fontFamily: body.family, fontSize: 13 }}>
                    Tip: aim for steady intake across the day for better HRV and sleep.
                  </Text>
                </View>
              </Card>
            </>
          )}
        </Section>
      )}

      {tab === "insight" && (
        <Section title="Deep Insight">
          {loading ? (
            <Card><View style={{ padding: spacing.md }}>
              <Skeleton variant="rect" height={160} />
            </View></Card>
          ) : (
            <>
              <Card>
                <View style={{ padding: spacing.md, gap: spacing.xs }}>
                  <Text
                    style={{
                      color: colors.text || "#0F1728",
                      fontFamily: title.family,
                      fontSize: title.sm || 16,
                      fontWeight: title.weight || "600",
                    }}
                  >
                    Recovery vs. Activity (7d)
                  </Text>
                  <Text
                    style={{
                      color: colors.textMuted || "#5B6577",
                      fontFamily: body.family,
                      fontSize: 13,
                    }}
                  >
                    Placeholder for correlation/forecast module. Coming in Sprint 1.
                  </Text>
                </View>
              </Card>
              <Spacer size="sm" />
              <Card>
                <View style={{ padding: spacing.md }}>
                  <Row align="center" justify="space-between">
                    <Text style={{ color: colors.text || "#0F1728", fontFamily: body.family, fontSize: 14 }}>
                      Risk Signal
                    </Text>
                    <SeverityBadge level="important" label="Watch" size="xs" variant="outline" />
                  </Row>
                </View>
              </Card>
            </>
          )}
        </Section>
      )}

      <Spacer size="xl" />
    </Screen>
  );
}

// --- small helpers -------------------------------------------------------

function ActivityStat({ label, value, delta, tone }) {
  const theme = useTheme() || {};
  const spacing = theme.spacing || { md: 12, xs: 6 };
  const colors = theme.colors || {};
  const title = theme.typography?.title || {};
  const body = theme.typography?.body || {};

  return (
    <Card tone="neutral" style={{ flex: 1, minWidth: 150 }}>
      <View style={{ padding: spacing.md, gap: spacing.xs }}>
        <Row align="center" justify="space-between">
          <Text style={{ color: colors.textMuted || "#556070", fontFamily: body.family, fontSize: 12 }}>
            {label}
          </Text>
          <SeverityBadge level={tone} variant="soft" size="xs" label={delta} />
        </Row>
        <Text
          style={{
            color: colors.text || "#0F1728",
            fontFamily: title.family,
            fontSize: title.sm || 16,
            fontWeight: title.weight || "600",
          }}
        >
          {value}
        </Text>
      </View>
    </Card>
  );
}

function SessionRow({ name, when, stat }) {
  const theme = useTheme() || {};
  const colors = theme.colors || {};
  const body = theme.typography?.body || {};
  return (
    <Row align="center" justify="space-between" style={{ paddingVertical: 6 }}>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={{ color: colors.text || "#0F1728", fontFamily: body.family, fontSize: 14 }}>{name}</Text>
        <Text style={{ color: colors.textMuted || "#5B6577", fontFamily: body.family, fontSize: 12 }}>{when}</Text>
      </View>
      <Text style={{ color: colors.text || "#0F1728", fontFamily: body.family, fontSize: 14 }}>{stat}</Text>
    </Row>
  );
}

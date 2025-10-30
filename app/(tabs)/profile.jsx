// /app/(tabs)/profile.jsx
import React, { useState } from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import { useTheme } from "../../theme/useTheme";
import ThemeToggle from "../../components/ThemeToggle"; // ✅ Added import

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

import * as BannerMod from "../../components/Banner";
const Banner = BannerMod.Banner || BannerMod.default;
// -------------------------------------------------------------------------

export default function Profile() {
  const theme = useTheme() || {};
  const spacing = theme.spacing || { xs: 6, sm: 8, md: 12, lg: 16, xl: 24 };
  const colors = theme.colors || {};
  const title = theme.typography?.title || {};
  const body = theme.typography?.body || {};
  const radii = theme.radii || { md: 10 };

  const [notifications, setNotifications] = useState(true);
  const [shareAnonymized, setShareAnonymized] = useState(false);
  const [deviceConnected, setDeviceConnected] = useState(false);

  return (
    <Screen scroll>
      {/* ACCOUNT ---------------------------------------------------------- */}
      <Section title="Account">
        <Card>
          <View style={{ padding: spacing.md, gap: spacing.sm }}>
            {/* Account Info */}
            <Row align="center" justify="space-between">
              <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                <Text
                  style={{
                    color: colors.text || "#0F1728",
                    fontFamily: title.family,
                    fontWeight: title.weight || "600",
                    fontSize: title.sm || 16,
                  }}
                >
                  Peyton Cooper
                </Text>
                <Text
                  style={{
                    color: colors.textMuted || "#5B6577",
                    fontFamily: body.family,
                    fontSize: body.sm || 14,
                  }}
                >
                  peyton@example.com
                </Text>
              </View>
              <Button variant="outline" label="Edit" onPress={() => {}} />
            </Row>

            <Divider />

            {/* Notifications Toggle */}
            <Row align="center" justify="space-between" style={{ paddingVertical: 6 }}>
              <Text style={{ color: colors.text || "#0F1728", fontFamily: body.family, fontSize: 14 }}>
                Push Notifications
              </Text>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                thumbColor={notifications ? (colors.accentInfo || "#1A73E8") : "#f4f3f4"}
                trackColor={{ false: "#D1D5DB", true: "#CFE1FF" }}
              />
            </Row>

            <Divider />

            {/* Theme Toggle Row — ✅ added */}
            <Row align="center" justify="space-between" style={{ paddingVertical: 6 }}>
              <Text style={{ color: colors.text || "#0F1728", fontFamily: body.family, fontSize: 14 }}>
                Appearance
              </Text>
              <ThemeToggle />
            </Row>
          </View>
        </Card>
      </Section>

      <Spacer size="md" />

      {/* DEVICES ---------------------------------------------------------- */}
      <Section title="Devices">
        <Card>
          <View style={{ padding: spacing.md, gap: spacing.sm }}>
            {deviceConnected ? (
              <ConnectedDevice
                name="Apple Watch"
                status="Syncing hourly"
                onDisconnect={() => setDeviceConnected(false)}
              />
            ) : (
              <>
                <Banner
                  tone="info"
                  title="No device connected"
                  message="Connect a wearable to unlock continuous insights."
                  dismissible={false}
                  compact
                />
                <Row gap={spacing.sm} wrap>
                  <Button variant="solid" label="Connect Apple Health" onPress={() => setDeviceConnected(true)} />
                  <Button variant="outline" label="Connect Oura" onPress={() => {}} />
                  <Button variant="ghost" label="More Devices" onPress={() => {}} />
                </Row>
              </>
            )}
          </View>
        </Card>
      </Section>

      <Spacer size="md" />

      {/* PRIVACY ---------------------------------------------------------- */}
      <Section title="Privacy">
        <Card>
          <View style={{ padding: spacing.md, gap: spacing.sm }}>
            <Row align="center" justify="space-between" style={{ paddingVertical: 6 }}>
              <Text style={{ color: colors.text || "#0F1728", fontFamily: body.family, fontSize: 14 }}>
                Share anonymized analytics
              </Text>
              <Switch
                value={shareAnonymized}
                onValueChange={setShareAnonymized}
                thumbColor={shareAnonymized ? (colors.accentSuccess || "#21A366") : "#f4f3f4"}
                trackColor={{ false: "#D1D5DB", true: "#CDEFE0" }}
              />
            </Row>

            <Divider />

            <Row align="center" justify="space-between" style={{ paddingVertical: 6 }}>
              <Text style={{ color: colors.text || "#0F1728", fontFamily: body.family, fontSize: 14 }}>
                Data request / export
              </Text>
              <Button variant="outline" label="Request" onPress={() => {}} />
            </Row>

            <Divider />

            <Row align="center" justify="space-between" style={{ paddingVertical: 6 }}>
              <Text style={{ color: colors.text || "#0F1728", fontFamily: body.family, fontSize: 14 }}>
                Delete account
              </Text>
              <Button variant="outline" label="Start Process" onPress={() => {}} />
            </Row>
          </View>
        </Card>
      </Section>

      <Spacer size="md" />

      {/* SIGN OUT --------------------------------------------------------- */}
      <Section title=" ">
        <Card tone="neutral" style={{ borderRadius: radii.md }}>
          <View style={{ padding: spacing.md }}>
            <Button
              variant="solid"
              label="Sign Out"
              onPress={() => {
                // stub: wire to auth in Sprint 1
              }}
            />
          </View>
        </Card>
      </Section>

      <Spacer size="xl" />
    </Screen>
  );
}

// --- subcomponents -------------------------------------------------------

function ConnectedDevice({ name, status, onDisconnect }) {
  const theme = useTheme() || {};
  const colors = theme.colors || {};
  const spacing = theme.spacing || { xs: 6, sm: 8, md: 12 };
  const body = theme.typography?.body || {};
  const title = theme.typography?.title || {};

  return (
    <View style={{ gap: spacing.xs }}>
      <Row align="center" justify="space-between" style={{ paddingVertical: 4 }}>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text
            style={{
              color: colors.text || "#0F1728",
              fontFamily: title.family,
              fontWeight: title.weight || "600",
              fontSize: title.sm || 16,
            }}
          >
            {name}
          </Text>
          <Text
            style={{
              color: colors.textMuted || "#5B6577",
              fontFamily: body.family,
              fontSize: body.sm || 14,
            }}
          >
            {status}
          </Text>
        </View>
        <Button variant="outline" label="Disconnect" onPress={onDisconnect} />
      </Row>
    </View>
  );
}

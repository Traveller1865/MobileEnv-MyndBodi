// /app/(onboarding)/connect-device.jsx
import React, { useState } from "react";
import { View, Text } from "react-native";
import { useRouter } from "expo-router";
import { useTheme } from "../../theme/useTheme";

// shims
import * as ScreenMod from "../../components/Screen";
const Screen = ScreenMod.Screen || ScreenMod.default;

import * as SectionMod from "../../components/Section";
const Section = SectionMod.Section || SectionMod.default;

import * as CardMod from "../../components/card";
const Card = CardMod.Card || CardMod.default;

import * as RowMod from "../../components/Row";
const Row = RowMod.Row || RowMod.default;

import * as ButtonMod from "../../components/Button";
const Button = ButtonMod.Button || ButtonMod.default;

import * as BannerMod from "../../components/Banner";
const Banner = BannerMod.Banner || BannerMod.default;

import Footer from "../../components/OnboardingFooter";

export default function ConnectDevice() {
  const theme = useTheme() || {};
  const spacing = theme.spacing || { sm: 8, md: 12, lg: 16 };
  const colors = theme.colors || {};
  const title = theme.typography?.title || {};
  const body = theme.typography?.body || {};
  const router = useRouter();

  const [connecting, setConnecting] = useState(false);
  const [connected, setConnected] = useState(false);

  return (
    <Screen scroll>
      <Section title="Connect Device">
        <Card>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <Text
              style={{
                color: colors.text || "#0F1728",
                fontFamily: title.family,
                fontWeight: title.weight || "600",
                fontSize: title.sm || 16,
              }}
            >
              Link your wearable
            </Text>
            <Text
              style={{
                color: colors.textMuted || "#5B6577",
                fontFamily: body.family,
                fontSize: body.sm || 14,
              }}
            >
              Connect Apple Health, Oura, Garmin, or Fitbit to unlock continuous biometrics and insights.
            </Text>

            {!connected ? (
              <>
                <Row gap={spacing.sm} wrap>
                  <Button
                    variant="solid"
                    label={connecting ? "Connecting..." : "Connect Apple Health"}
                    onPress={() => {
                      setConnecting(true);
                      setTimeout(() => {
                        setConnecting(false);
                        setConnected(true);
                      }, 700);
                    }}
                    disabled={connecting}
                  />
                  <Button variant="outline" label="Connect Oura" onPress={() => {}} />
                  <Button variant="ghost" label="More Devices" onPress={() => {}} />
                </Row>
                <Banner
                  tone="info"
                  compact
                  title="You can skip this for now"
                  message="You’ll be able to connect devices anytime from Profile › Devices."
                  dismissible={false}
                />
              </>
            ) : (
              <Banner
                tone="success"
                title="Apple Health connected"
                message="We’ll sync in the background for improved insights."
                dismissible={false}
              />
            )}

            <Footer
              primaryLabel="Continue"
              onPrimary={() => router.push("/(onboarding)/consent")}
              secondaryLabel="Back"
              onSecondary={() => router.back()}
            />
          </View>
        </Card>
      </Section>
    </Screen>
  );
}

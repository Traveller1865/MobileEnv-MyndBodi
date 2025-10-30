// /app/(onboarding)/welcome.jsx
import React from "react";
import { View, Text, Image } from "react-native";
import { useRouter } from "expo-router";
import { useTheme } from "../../theme/useTheme";

// shims
import * as ScreenMod from "../../components/Screen";
const Screen = ScreenMod.Screen || ScreenMod.default;

import * as SectionMod from "../../components/Section";
const Section = SectionMod.Section || SectionMod.default;

import * as CardMod from "../../components/card";
const Card = CardMod.Card || CardMod.default;

import * as SpacerMod from "../../components/Spacer";
const Spacer = SpacerMod.Spacer || SpacerMod.default;

import * as DividerMod from "../../components/Divider";
const Divider = DividerMod.Divider || DividerMod.default;

import * as BannerMod from "../../components/Banner";
const Banner = BannerMod.Banner || BannerMod.default;

import Footer from "../../components/OnboardingFooter";

export default function Welcome() {
  const theme = useTheme() || {};
  const spacing = theme.spacing || { md: 12, lg: 16 };
  const colors = theme.colors || {};
  const title = theme.typography?.title || {};
  const body = theme.typography?.body || {};
  const router = useRouter();

  return (
    <Screen scroll>
      <Section title="Welcome">
        <Card>
          <View style={{ padding: spacing.lg, alignItems: "center", gap: spacing.md }}>
            {/* Optional logo placeholder */}
            <View
              style={{
                width: 96,
                height: 96,
                borderRadius: 16,
                backgroundColor: colors.surface || "#F6F8FB",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Replace with <Image source={...} /> when ready */}
              <Text style={{ fontSize: 28, color: colors.text || "#0F1728" }}>MBI</Text>
            </View>

            <Text
              style={{
                color: colors.text || "#0F1728",
                fontFamily: title.family,
                fontWeight: title.weight || "700",
                fontSize: title.lg || 22,
                textAlign: "center",
              }}
            >
              Know your body. Own your health.
            </Text>

            <Text
              style={{
                color: colors.textMuted || "#5B6577",
                fontFamily: body.family,
                fontSize: body.sm || 14,
                textAlign: "center",
              }}
            >
              A proactive, AI-powered health experience with real-time insights,
              continuous tracking, and incentive-driven wellness.
            </Text>

            <Banner
              tone="info"
              compact
              title="Beta Preview"
              message="Some features are placeholders during the Sprint 0 foundation."
              dismissible={false}
              style={{ alignSelf: "stretch" }}
            />

            <Divider />
            <Footer
              primaryLabel="Get Started"
              onPrimary={() => router.push("/(onboarding)/account")}
              secondaryLabel="Maybe later"
              onSecondary={() => router.replace("/(tabs)")}
            />
          </View>
        </Card>
      </Section>
    </Screen>
  );
}

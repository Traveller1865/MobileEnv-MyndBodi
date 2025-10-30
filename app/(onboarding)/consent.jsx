// /app/(onboarding)/consent.jsx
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

import * as DividerMod from "../../components/Divider";
const Divider = DividerMod.Divider || DividerMod.default;

import * as ButtonMod from "../../components/Button";
const Button = ButtonMod.Button || ButtonMod.default;

import * as SeverityMod from "../../components/SeverityBadge";
const SeverityBadge = SeverityMod.SeverityBadge || SeverityMod.default;

import Footer from "../../components/OnboardingFooter";

export default function Consent() {
  const theme = useTheme() || {};
  const spacing = theme.spacing || { sm: 8, md: 12, lg: 16 };
  const colors = theme.colors || {};
  const title = theme.typography?.title || {};
  const body = theme.typography?.body || {};
  const router = useRouter();

  const [accept, setAccept] = useState(false);

  return (
    <Screen scroll>
      <Section title="Consent">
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
              Data Use & Privacy
            </Text>

            <Text
              style={{
                color: colors.textMuted || "#5B6577",
                fontFamily: body.family,
                fontSize: body.sm || 14,
              }}
            >
              We use your wearable and self-reported data to generate personalized insights and
              proactive health nudges. Your identifiable data is never sold. Aggregated,
              anonymized data may be used to improve our models and programs.
            </Text>

            <Divider />

            <Row align="center" justify="space-between">
              <Text
                style={{ color: colors.text || "#0F1728", fontFamily: body.family, fontSize: 14, flex: 1 }}
                numberOfLines={2}
              >
                I agree to the Terms & Privacy Policy.
              </Text>
              <Button
                variant={accept ? "solid" : "outline"}
                label={accept ? "Agreed" : "Agree"}
                onPress={() => setAccept((v) => !v)}
              />
            </Row>

            <Footer
              primaryLabel="Finish"
              onPrimary={() => {
                // TODO: mark onboarded in storage if desired
                // e.g., AsyncStorage.setItem("mbi_onboarded", "1")
                router.replace("/(tabs)");
              }}
              secondaryLabel="Back"
              onSecondary={() => router.back()}
              disabled={!accept}
            />

            <SeverityBadge
              level="info"
              size="xs"
              variant="soft"
              label="You can revisit settings in Profile › Privacy."
            />
          </View>
        </Card>
      </Section>
    </Screen>
  );
}

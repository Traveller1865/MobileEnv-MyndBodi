// /app/(onboarding)/account.jsx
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

import * as SpacerMod from "../../components/Spacer";
const Spacer = SpacerMod.Spacer || SpacerMod.default;

import * as InputMod from "../../components/Input";
const Input = InputMod.Input || InputMod.default;

import * as ButtonMod from "../../components/Button";
const Button = ButtonMod.Button || ButtonMod.default;

import Footer from "../../components/OnboardingFooter";

export default function Account() {
  const theme = useTheme() || {};
  const spacing = theme.spacing || { sm: 8, md: 12, lg: 16 };
  const colors = theme.colors || {};
  const body = theme.typography?.body || {};
  const title = theme.typography?.title || {};
  const router = useRouter();

  const [name, setName] = useState("Peyton Cooper");
  const [email, setEmail] = useState("peyton@example.com");
  const [zip, setZip] = useState("");

  const canContinue = Boolean(name && email);

  return (
    <Screen scroll>
      <Section title="Account">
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
              Tell us a bit about you
            </Text>

            <Input label="Full Name" value={name} onChangeText={setName} placeholder="Your name" />
            <Input label="Email" value={email} onChangeText={setEmail} placeholder="you@domain.com" />
            <Input label="ZIP (optional)" value={zip} onChangeText={setZip} placeholder="e.g., 70118" />

            <Footer
              primaryLabel="Continue"
              onPrimary={() => router.push("/(onboarding)/connect-device")}
              secondaryLabel="Back"
              onSecondary={() => router.back()}
              disabled={!canContinue}
            />
          </View>
        </Card>
      </Section>
    </Screen>
  );
}

// /components/OnboardingFooter.jsx
import React from "react";
import { View } from "react-native";
import { useTheme } from "../theme/useTheme";

// compat shims
import * as RowMod from "./Row";
const Row = RowMod.Row || RowMod.default;

import * as ButtonMod from "./Button";
const Button = ButtonMod.Button || ButtonMod.default;

export default function OnboardingFooter({
  primaryLabel = "Continue",
  onPrimary,
  secondaryLabel,
  onSecondary,
  primaryVariant = "solid",
  secondaryVariant = "outline",
  disabled = false,
  style,
}) {
  const theme = useTheme() || {};
  const spacing = theme.spacing || { sm: 8, md: 12 };

  return (
    <View
      style={[
        {
          paddingTop: spacing.md,
          paddingBottom: spacing.md,
        },
        style,
      ]}
    >
      <Row gap={spacing.sm} justify="space-between">
        {secondaryLabel ? (
          <Button
            variant={secondaryVariant}
            label={secondaryLabel}
            onPress={onSecondary}
          />
        ) : <View style={{ flex: 1 }} />}

        <Button
          variant={primaryVariant}
          label={primaryLabel}
          onPress={onPrimary}
          disabled={disabled}
        />
      </Row>
    </View>
  );
}

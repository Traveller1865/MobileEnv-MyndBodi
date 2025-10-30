// /components/Input.jsx
import React, { forwardRef, useMemo, useState } from "react";
import { View, Text, TextInput, StyleSheet, Platform } from "react-native";
import { useTheme } from "../theme/useTheme";

/**
 * Input — themed text field with optional label & error.
 *
 * Props:
 * - label?: string
 * - value: string
 * - onChangeText: (text: string) => void
 * - placeholder?: string
 * - error?: string | boolean
 * - helperText?: string
 * - secureTextEntry?: boolean
 * - keyboardType?: TextInput['props']['keyboardType']
 * - autoCapitalize?: TextInput['props']['autoCapitalize']
 * - autoCorrect?: boolean
 * - returnKeyType?: TextInput['props']['returnKeyType']
 * - editable?: boolean
 * - multiline?: boolean
 * - numberOfLines?: number
 * - left?: React.ReactNode
 * - right?: React.ReactNode
 * - style?: ViewStyle
 * - inputStyle?: TextStyle
 * - onBlur?, onFocus?, ...TextInput props
 */
export const Input = forwardRef(function Input(
  {
    label,
    value,
    onChangeText,
    placeholder,
    error,
    helperText,
    secureTextEntry,
    keyboardType,
    autoCapitalize = "none",
    autoCorrect = false,
    returnKeyType = "done",
    editable = true,
    multiline = false,
    numberOfLines,
    left,
    right,
    style,
    inputStyle,
    onBlur,
    onFocus,
    ...rest
  },
  ref
) {
  const theme = useTheme() || {};
  const colors = theme.colors || {};
  const spacing = theme.spacing || { xs: 6, sm: 8, md: 12 };
  const radii = theme.radii || { md: 10 };
  const body = theme.typography?.body || {};
  const [focused, setFocused] = useState(false);

  const palette = useMemo(() => {
    const isError = !!error;
    const borderBase = colors.line || "#E3E8EF";
    const borderFocus = isError ? (colors.lineError || "#F5B8B8") : (colors.accentInfo || "#1A73E8");
    const borderColor = focused ? borderFocus : isError ? (colors.lineError || "#F5B8B8") : borderBase;
    const bg = editable ? (colors.surfaceAlt || "#FFFFFF") : (colors.surface || "#F6F8FB");
    const text = colors.text || "#0F1728";
    const placeholderColor = colors.textMuted || "#5B6577";
    const labelColor = isError ? (colors.textError || "#7A1A1A") : (colors.textMuted || "#5B6577");
    const helperColor = isError ? (colors.textError || "#7A1A1A") : (colors.textMuted || "#5B6577");
    return { borderColor, bg, text, placeholderColor, labelColor, helperColor };
  }, [colors, focused, error, editable]);

  return (
    <View style={style}>
      {!!label && (
        <Text
          style={{
            marginBottom: spacing.xs,
            color: palette.labelColor,
            fontFamily: body.family || undefined,
            fontSize: body.sm || 14,
            fontWeight: "600",
          }}
        >
          {label}
        </Text>
      )}

      <View
        style={[
          styles.field,
          {
            backgroundColor: palette.bg,
            borderColor: palette.borderColor,
            borderRadius: radii.md,
            borderWidth: StyleSheet.hairlineWidth,
            paddingHorizontal: spacing.md,
            paddingVertical: multiline ? spacing.sm : spacing.sm,
            minHeight: 44,
          },
        ]}
      >
        {!!left && <View style={{ marginRight: spacing.xs }}>{left}</View>}

        <TextInput
          ref={ref}
          style={[
            styles.input,
            {
              color: palette.text,
              fontFamily: body.family || undefined, // Nexa body
              fontSize: body.sm || 14,
              padding: 0,
              margin: 0,
              flex: 1,
            },
            inputStyle,
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={palette.placeholderColor}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          returnKeyType={returnKeyType}
          editable={editable}
          multiline={multiline}
          numberOfLines={numberOfLines}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...rest}
        />

        {!!right && <View style={{ marginLeft: spacing.xs }}>{right}</View>}
      </View>

      {!!(helperText || error) && (
        <Text
          style={{
            marginTop: spacing.xs,
            color: palette.helperColor,
            fontFamily: body.family || undefined,
            fontSize: 12,
          }}
        >
          {typeof error === "string" ? error : helperText}
        </Text>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  field: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    width: "100%",
  },
});

// Export both for import-compat (named + default)
export default Input;

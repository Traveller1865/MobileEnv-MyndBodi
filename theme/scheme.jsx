// /theme/scheme.jsx
// Color-scheme utilities: resolve "system" → "light"/"dark", persist preference.

import { Appearance } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const SCHEME_KEY = "mbi:color-scheme"; // "light" | "dark" | "system"

export const getScheme = (mode = 'light') => {
  const light = {
    mode: 'light',
    bg: '#F7F8FA',
    surface: '#FFFFFF',
    surfaceAlt: '#F1F3F5',
    text: '#111418',
    textMuted: '#5A6872',
    border: '#E4E7EB',
    // status tones
    success: '#0FB37A',
    warn: '#F5A524',
    danger: '#D64545',
    info: '#2E90FA',
  };

  const dark = {
    mode: 'dark',
    bg: '#0E1116',
    surface: '#151A21',
    surfaceAlt: '#0F141B',
    text: '#EEF2F6',
    textMuted: '#97A3B6',
    border: '#232B36',
    success: '#22C38A',
    warn: '#F6C35E',
    danger: '#F97066',
    info: '#53B1FD',
  };
};

// Turn "system" into a concrete scheme
export const resolveScheme = (pref = "light") =>
  pref === "system" ? getSystemScheme() : pref;

// Subscribe to OS changes (returns unsubscribe)
export const subscribeSystemScheme = (cb) =>
  Appearance.addChangeListener(() => cb(getSystemScheme()));

// Storage
export async function loadSavedScheme() {
  try {
    const saved = await AsyncStorage.getItem(SCHEME_KEY);
    return saved || "light";
  } catch {
    return "light";
  }
}

export async function saveScheme(scheme) {
  try {
    await AsyncStorage.setItem(SCHEME_KEY, scheme);
  } catch {}
}

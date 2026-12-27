import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Type scale in pt (Readex Pro for Latin and Arabic). Line height is 1.4 for Latin and about 1.6 for Arabic.
export const type = { display: 32, title: 24, heading: 18, body: 16, secondary: 14, meta: 12 } as const;
export const fonts = { regular: "ReadexPro_400Regular", medium: "ReadexPro_500Medium", semibold: "ReadexPro_600SemiBold" } as const;

// Motion: 150 to 250 ms, a gentle spring with no bounce, only in answer to an action or a live state.
export const motion = { quick: 150, base: 200, slow: 250 } as const;
export const gentle = (duration: number = motion.base) => ({ dampingRatio: 1, duration });

// Soft depth, only for sheets, toasts and floating call controls.
export const depth = {
  shadowColor: "#0B0D24",
  shadowOpacity: 0.18,
  shadowRadius: 24,
  shadowOffset: { width: 0, height: 8 },
  elevation: 12,
} as const;

// Hex mirror of the RGB channels in global.css — change a token in both places.
export const palette = {
  light: {
    background: "#F6F7FB",
    foreground: "#151938",
    card: "#FFFFFF",
    cardForeground: "#151938",
    primary: "#2E3A9F",
    primaryPressed: "#25307F",
    primaryForeground: "#FFFFFF",
    secondary: "#E9EBF5",
    secondaryForeground: "#151938",
    muted: "#E9EBF5",
    mutedForeground: "#595F7D",
    bubbleOut: "#2E3A9F",
    bubbleOutForeground: "#FFFFFF",
    bubbleIn: "#E9EBF5",
    attention: "#F2B23E",
    attentionForeground: "#151938",
    success: "#16724F",
    successForeground: "#FFFFFF",
    destructive: "#B8323F",
    destructiveForeground: "#FFFFFF",
    border: "#DDE0EC",
    input: "#FFFFFF",
  },
  dark: {
    background: "#0E1027",
    foreground: "#EEF0FF",
    card: "#181B38",
    cardForeground: "#EEF0FF",
    primary: "#98A3FF",
    primaryPressed: "#808CF0",
    primaryForeground: "#0E1027",
    secondary: "#23264A",
    secondaryForeground: "#EEF0FF",
    muted: "#23264A",
    mutedForeground: "#A6ABCB",
    bubbleOut: "#3D49B8",
    bubbleOutForeground: "#FFFFFF",
    bubbleIn: "#23264A",
    attention: "#F2B23E",
    attentionForeground: "#151938",
    success: "#5FD0A2",
    successForeground: "#0E1027",
    destructive: "#FF8088",
    destructiveForeground: "#0E1027",
    border: "#2E3259",
    input: "#181B38",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = { [K in keyof (typeof palette)["light"]]: string };

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};

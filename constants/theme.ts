// constants/theme.ts
import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#6b5b00",
    background: "#fffdf0",
    card: "#ffffff",
    cardForeground: "#6b5b00",
    primary: "#ffd700",
    primaryForeground: "#6b5b00",
    secondary: "#fff8dc",
    secondaryForeground: "#6b5b00",
    accent: "#ffeb3b",
    accentForeground: "#6b5b00",
    muted: "#fef7cd",
    mutedForeground: "#a08628",
    destructive: "#d4183d",
    destructiveForeground: "#ffffff",
    border: "rgba(255, 215, 0, 0.3)",
    inputBackground: "#fff8dc",
    switchBackground: "#ffd700",
  },
  dark: {
    text: "#fff8dc",
    background: "#1a1a1a",
    card: "#2a2a2a",
    cardForeground: "#fff8dc",
    primary: "#ffd700",
    primaryForeground: "#1a1a1a",
    secondary: "#3a3a3a",
    secondaryForeground: "#fff8dc",
    accent: "#ffd700",
    accentForeground: "#1a1a1a",
    muted: "#3a3a3a",
    mutedForeground: "#d4c583",
    destructive: "#ff6b6b",
    destructiveForeground: "#ffffff",
    border: "rgba(255, 215, 0, 0.2)",
    inputBackground: "#3a3a3a",
    switchBackground: "#ffd700",
  },
};



export const Fonts = {
  // custom cross-platform brand fonts
  en: "ComicNeue",       // from expo-google-fonts
  ar: "NotoSansArabic",  // from expo-google-fonts

  // platform fallbacks
  ...Platform.select({
    ios: {
      sans: "system-ui",
      serif: "ui-serif",
      rounded: "ui-rounded",
      mono: "ui-monospace",
    },
    android: {
      sans: "normal",
      serif: "serif",
      rounded: "normal",
      mono: "monospace",
    },
     web: {
      sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      serif: "Georgia, 'Times New Roman', serif",
      rounded:
        "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
      mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
    },
  }),
};
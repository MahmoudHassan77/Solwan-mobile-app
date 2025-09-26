// hooks/use-themed-font.ts
import { I18nManager } from "react-native";
import { Fonts } from "@/constants/theme";

export function useThemedFont() {
  const isRTL = I18nManager.isRTL;
  return isRTL ? Fonts.ar : Fonts.en;
}

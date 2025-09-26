import { useThemeColor } from "@/hooks/use-theme-color";
import { useThemedFont } from "@/hooks/use-themed-font";
import { router } from "expo-router";
import { MotiText, MotiView } from "moti";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface ParentSelectionProps {
  language: "ar" | "en";
}

export default function ParentSelection({
  language,
}: ParentSelectionProps) {
  const [selectedParent, setSelectedParent] = React.useState<string | null>(null);
  const t = {
    ar: {
      head: "اختر الوالد",
      dad: "بابا",
      mom: "ماما",
      continue: "متابعة",
    },
    en: {
      head: "Choose Parent",
      dad: "Dad",
      mom: "Mom",
      continue: "Continue",
    },
  }["ar"];

  const bg = useThemeColor({}, "background");
  const text = useThemeColor({}, "text");
  const card = useThemeColor({}, "card");
  const border = useThemeColor({}, "border");
  const primary = useThemeColor({}, "primary");
  const primaryFg = useThemeColor({}, "primaryForeground");

  const fontFamily = useThemedFont();

  const onParentSelect=(parent: string)=>{
    setSelectedParent(parent);
  }

  return (
    <MotiView
      from={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 600 }}
      style={[styles.container, { backgroundColor: bg }]}
    >
      <View style={styles.inner}>
        {/* Title */}
        <MotiText
          from={{ translateY: -30, opacity: 0 }}
          animate={{ translateY: 0, opacity: 1 }}
          transition={{ delay: 200, duration: 600 }}
          style={[
            styles.title,
            { color: text, fontFamily, textAlign: "center" },
          ]}
        >
          {t.head}
        </MotiText>

        {/* Dad Card */}
        <MotiView
          from={{ translateY: 30, opacity: 0 }}
          animate={{ translateY: 0, opacity: 1 }}
          transition={{ delay: 400, duration: 500 }}
        >
          <TouchableOpacity
            style={[
              styles.card,
              {
                backgroundColor:
                  selectedParent === "dad" ? primary : card,
                borderColor:
                  selectedParent === "dad" ? primary : border,
              },
            ]}
            activeOpacity={0.8}
            onPress={() => onParentSelect("dad")}
          >
            <>
            <Text style={styles.emoji}>👨</Text>
            <Text
              style={{
                fontFamily,
                fontSize: 18,
                fontWeight: "bold",
                color: selectedParent === "dad" ? primaryFg : text,
              }}
            >
              {t.dad}
            </Text>
            </>
          </TouchableOpacity>
        </MotiView>

        {/* Mom Card */}
        <MotiView
          from={{ translateY: 30, opacity: 0 }}
          animate={{ translateY: 0, opacity: 1 }}
          transition={{ delay: 500, duration: 500 }}
        >
          <TouchableOpacity
            style={[
              styles.card,
              {
                backgroundColor:
                  selectedParent === "mom" ? primary : card,
                borderColor:
                  selectedParent === "mom" ? primary : border,
              },
            ]}
            activeOpacity={0.8}
            onPress={() => onParentSelect("mom")}
          >
            <Text style={styles.emoji}>👩</Text>
            <Text
              style={{
                fontFamily,
                fontSize: 18,
                fontWeight: "bold",
                color: selectedParent === "mom" ? primaryFg : text,
              }}
            >
              {t.mom}
            </Text>
          </TouchableOpacity>
        </MotiView>

        {/* Continue Button */}
        <MotiView
          from={{ translateY: 30, opacity: 0 }}
          animate={{ translateY: 0, opacity: 1 }}
          transition={{ delay: 600, duration: 500 }}
          style={{ width: "100%", marginTop: 32 }}
        >
          <TouchableOpacity
            onPress={()=> router.replace("/(app)/(tabs)/welcome")}
            activeOpacity={0.8}
            style={[
              styles.continueBtn,
              { backgroundColor: primary, borderColor: primary },
            ]}
          >
            <Text
              style={{
                fontFamily,
                fontSize: 18,
                fontWeight: "600",
                color: primaryFg,
              }}
            >
              {t.continue}
            </Text>
          </TouchableOpacity>
        </MotiView>
      </View>
    </MotiView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  inner: {
    flex: 1,
    maxWidth: 400,
    width: "100%",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 48,
  },
  card: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    marginVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    minWidth: "80%",
  },
  emoji: {
    fontSize: 32,
    marginRight: 12,
  },
  continueBtn: {
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    borderWidth: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
});

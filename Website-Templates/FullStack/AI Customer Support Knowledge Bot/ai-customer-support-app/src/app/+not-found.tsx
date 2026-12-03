import React from "react";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { colors, Screen } from "../components/SupportUI";

export default function NotFoundScreen() {
  return (
    <Screen scroll={false} contentStyle={styles.content}>
      <View style={styles.mark}><Text style={styles.markText}>?</Text></View>
      <Text style={styles.title}>Page not found</Text>
      <Text style={styles.description}>This SupportPulse screen does not exist.</Text>
      <Link href="/" style={styles.link}>Return to SupportPulse</Link>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, alignItems: "center", justifyContent: "center" },
  mark: { width: 58, height: 58, alignItems: "center", justifyContent: "center", borderRadius: 20, backgroundColor: colors.mint },
  markText: { color: colors.teal, fontSize: 28, fontWeight: "800" },
  title: { marginTop: 18, color: colors.ink, fontSize: 22, fontWeight: "800" },
  description: { marginTop: 7, color: colors.muted, fontSize: 14 },
  link: { marginTop: 20, paddingHorizontal: 18, paddingVertical: 12, overflow: "hidden", borderRadius: 12, color: colors.white, backgroundColor: colors.teal, fontSize: 14, fontWeight: "700" },
});
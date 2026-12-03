import React, { useState } from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { BrandMark, PrimaryButton, Screen, colors } from '../../components/SupportUI';
import { useSupport } from '../../context/SupportContext';

const pages = [
  { icon: 'message-circle', eyebrow: 'ONE INBOX, EVERY CHANNEL', title: 'Support that feels personal.', body: 'Bring customer conversations together and see what needs your attention first.' },
  { icon: 'zap', eyebrow: 'YOUR AI COPILOT', title: 'Good answers, in seconds.', body: 'Draft clear replies from your help articles. Review each answer before it reaches a customer.' },
  { icon: 'book-open', eyebrow: 'BUILT ON YOUR KNOWLEDGE', title: 'Your policies, always close.', body: 'Keep trusted answers in one searchable knowledge base. Everything in this demo stays on your device.' },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { completeOnboarding } = useSupport();
  const [page, setPage] = useState(0);
  const current = pages[page];

  const finish = async () => {
    await completeOnboarding();
    router.replace('/(auth)/login');
  };

  return (
    <Screen contentStyle={styles.content}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.top}><BrandMark size={42} /><Text style={styles.brandName}>SupportPulse AI</Text><Text style={styles.skip} onPress={finish}>Skip</Text></View>
      <View style={styles.hero}>
        <View style={styles.illustration}>
          <View style={styles.orbit} />
          <View style={styles.bigIcon}><Feather name={current.icon} size={38} color={colors.white} /></View>
          <View style={[styles.sparkle, styles.sparkleOne]}><Feather name="star" size={16} color={colors.teal} /></View>
          <View style={[styles.sparkle, styles.sparkleTwo]}><Feather name="check" size={17} color="#A46A15" /></View>
          <View style={styles.miniCard}><View style={styles.miniDot} /><View style={styles.miniLine} /><View style={styles.miniLineShort} /></View>
        </View>
        <Text style={styles.eyebrow}>{current.eyebrow}</Text>
        <Text style={styles.title}>{current.title}</Text>
        <Text style={styles.body}>{current.body}</Text>
      </View>
      <View style={styles.footer}>
        <View style={styles.dots}>{pages.map((item, index) => <View key={item.eyebrow} style={[styles.dot, index === page && styles.dotActive]} />)}</View>
        <PrimaryButton title={page === pages.length - 1 ? 'Get started' : 'Continue'} icon="arrow-right" onPress={() => page === pages.length - 1 ? finish() : setPage(page + 1)} />
        <Text style={styles.signin} onPress={() => router.replace('/(auth)/login')}>Already have an account? <Text style={styles.signinLink}>Sign in</Text></Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: 'space-between', paddingTop: 10 },
  top: { height: 48, flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandName: { flex: 1, color: colors.ink, fontSize: 15, fontWeight: '800' },
  skip: { padding: 8, color: colors.muted, fontSize: 13, fontWeight: '600' },
  hero: { alignItems: 'center', paddingHorizontal: 8, paddingTop: 5 },
  illustration: { width: 250, height: 245, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  orbit: { position: 'absolute', width: 205, height: 205, borderRadius: 110, backgroundColor: '#E8F7F1', borderWidth: 1, borderColor: '#D5EFE4' },
  bigIcon: { width: 108, height: 108, borderRadius: 36, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center', shadowColor: colors.teal, shadowOpacity: 0.22, shadowRadius: 24, shadowOffset: { width: 0, height: 12 }, elevation: 8 },
  sparkle: { position: 'absolute', width: 42, height: 42, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white, shadowColor: colors.ink, shadowOpacity: 0.08, shadowRadius: 12, elevation: 4 },
  sparkleOne: { top: 43, right: 35 },
  sparkleTwo: { bottom: 43, left: 36 },
  miniCard: { position: 'absolute', right: 16, bottom: 35, width: 102, height: 54, borderRadius: 14, padding: 10, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, justifyContent: 'center', gap: 5 },
  miniDot: { position: 'absolute', top: 12, left: 11, width: 8, height: 8, borderRadius: 4, backgroundColor: '#5FC79A' },
  miniLine: { marginLeft: 13, width: 60, height: 5, borderRadius: 3, backgroundColor: '#DCE6E1' },
  miniLineShort: { marginLeft: 13, width: 44, height: 4, borderRadius: 3, backgroundColor: '#EDF1EF' },
  eyebrow: { color: colors.teal, fontSize: 10, fontWeight: '800', letterSpacing: 1.4, marginBottom: 11 },
  title: { color: colors.ink, fontSize: 30, lineHeight: 36, fontWeight: '800', letterSpacing: -1, textAlign: 'center', maxWidth: 330 },
  body: { color: colors.muted, fontSize: 14, lineHeight: 22, textAlign: 'center', marginTop: 12, maxWidth: 320 },
  footer: { gap: 15, paddingBottom: 4 },
  dots: { flexDirection: 'row', alignSelf: 'center', gap: 7, marginBottom: 4 },
  dot: { width: 7, height: 7, borderRadius: 5, backgroundColor: '#CFDAD5' },
  dotActive: { width: 22, backgroundColor: colors.teal },
  signin: { color: colors.muted, textAlign: 'center', fontSize: 12, paddingVertical: 5 },
  signinLink: { color: colors.teal, fontWeight: '800' },
});

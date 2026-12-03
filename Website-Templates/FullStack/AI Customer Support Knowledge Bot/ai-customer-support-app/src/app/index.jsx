import React, { useEffect } from 'react';
import { ActivityIndicator, StatusBar, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BrandMark } from '../components/SupportUI';
import { colors } from '../components/SupportUI';
import { useSupport } from '../context/SupportContext';

export default function SplashScreen() {
  const router = useRouter();
  const { ready, user, onboardingComplete } = useSupport();

  useEffect(() => {
    if (!ready) return undefined;
    const timer = setTimeout(() => {
      router.replace(user ? '/(main)/(tabs)/home' : onboardingComplete ? '/(auth)/login' : '/(auth)/onboarding');
    }, 1400);
    return () => clearTimeout(timer);
  }, [ready, user, onboardingComplete, router]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.navy} />
      <BrandMark size={70} dark />
      <Text style={styles.brand}>SupportPulse AI</Text>
      <Text style={styles.tagline}>Every customer conversation, understood.</Text>
      <View style={styles.loading}><ActivityIndicator color="#73D5B4" size="small" /><Text style={styles.loadingText}>Your workspace is getting ready</Text></View>
      <Text style={styles.footer}>AI support workspace · Local demo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28, backgroundColor: colors.navy },
  brand: { marginTop: 18, color: colors.white, fontSize: 26, fontWeight: '800', letterSpacing: -0.5 },
  tagline: { marginTop: 9, color: '#B9CDC7', fontSize: 14, textAlign: 'center' },
  loading: { marginTop: 38, flexDirection: 'row', alignItems: 'center', gap: 9 },
  loadingText: { color: '#B9CDC7', fontSize: 12 },
  footer: { position: 'absolute', bottom: 34, color: '#7C9690', fontSize: 11 },
});

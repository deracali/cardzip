import React from 'react';
import { Stack } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { colors } from '../../components/SupportUI';
import { useSupport } from '../../context/SupportContext';

export default function MainLayout() {
  const router = useRouter();
  const segments = useSegments();
  const { ready, user } = useSupport();

  useEffect(() => {
    if (ready && !user) router.replace('/(auth)/login');
  }, [ready, user, router, segments]);

  if (!ready || !user) return <View style={styles.loading}><ActivityIndicator color={colors.teal} /></View>;

  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="conversation/[id]" />
      <Stack.Screen name="article/[id]" />
      <Stack.Screen name="customer/[id]" />
      <Stack.Screen name="settings" />
    </Stack>
  );
}

const styles = StyleSheet.create({ loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.canvas } });

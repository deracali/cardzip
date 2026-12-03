import React from 'react';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SupportProvider } from '../context/SupportContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SupportProvider>
        <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(main)" />
        </Stack>
      </SupportProvider>
    </SafeAreaProvider>
  );
}

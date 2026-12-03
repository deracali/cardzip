import React from 'react';
import { Platform, StyleSheet, useWindowDimensions } from 'react-native';
import { Tabs } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { colors } from '../../../components/SupportUI';

const tabIcons = {
  home: 'inbox',
  'ai-studio': 'zap',
  explore: 'book-open',
  profile: 'user',
};

const tabTitles = {
  home: 'Inbox',
  'ai-studio': 'AI replies',
  explore: 'Knowledge',
  profile: 'Profile',
};

export default function TabsLayout() {
  const { width } = useWindowDimensions();
  const iconSize = width > 600 ? 21 : 20;
  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: colors.teal,
      tabBarInactiveTintColor: colors.muted,
      tabBarStyle: [styles.tabBar, { height: Platform.OS === 'ios' ? 82 : 62, paddingBottom: Platform.OS === 'ios' ? 22 : 7 }],
      tabBarLabelStyle: styles.label,
      tabBarIcon: ({ color }) => <Feather name={tabIcons[route.name] || 'circle'} size={iconSize} color={color} />,
    })}>
      <Tabs.Screen name="home" options={{ title: tabTitles.home }} />
      <Tabs.Screen name="ai-studio" options={{ title: tabTitles['ai-studio'] }} />
      <Tabs.Screen name="explore" options={{ title: tabTitles.explore }} />
      <Tabs.Screen name="profile" options={{ title: tabTitles.profile }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: { backgroundColor: '#FFFFFF', borderTopColor: colors.border, borderTopWidth: 1, paddingTop: 7, elevation: 10 },
  label: { fontSize: 10, fontWeight: '700' },
});

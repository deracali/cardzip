import React from 'react';
import { Platform, StyleSheet, useWindowDimensions } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

export default function TabsLayout() {
  const { width } = useWindowDimensions();

  // Dynamic responsive scaling based on standard 375px viewport
  const scale = (size: number) => (width / 375) * size;

  const isTablet = width > 600;
  const iconSize = Math.max(18, Math.min(scale(22), 26));
  const fontSize = Math.min(scale(11), 12);
  const tabBarHeight = scale(isTablet ? 72 : Platform.OS === 'ios' ? 84 : 64);
  const paddingBottom = Platform.OS === 'ios' ? scale(20) : scale(8);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#E29524', // Amber/Orange tint from the image
        tabBarInactiveTintColor: '#9CA3AF', // Cool gray tint from the image
        tabBarStyle: [
          styles.tabBar,
          {
            height: tabBarHeight,
            paddingBottom: paddingBottom,
            paddingTop: scale(8),
          },
        ],
        tabBarLabelStyle: [
          styles.tabBarLabel,
          {
            fontSize: fontSize,
            marginTop: scale(4),
          },
        ],
        tabBarItemStyle: styles.tabBarItem,
      }}
    >
      {/* 1. Radar Tab */}
      <Tabs.Screen
        name="radar"
        options={{
          title: 'Radar',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="radar" size={iconSize} color={color} />
          ),
        }}
      />

      {/* 2. Inbox Tab */}
      <Tabs.Screen
        name="inbox"
        options={{
          title: 'Inbox',
          tabBarIcon: ({ color }) => (
            <Ionicons name="chatbox-outline" size={iconSize} color={color} />
          ),
        }}
      />

      {/* 3. Dispatch Tab */}
      <Tabs.Screen
        name="dispatch"
        options={{
          title: 'Dispatch',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="calendar-check-outline" size={iconSize} color={color} />
          ),
        }}
      />

      {/* 4. Settings Tab */}
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => (
            <Feather name="settings" size={iconSize} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#121214', // Match image dark background
    borderTopColor: '#1F1F23',
    borderTopWidth: 1,
    elevation: 0,
    shadowOpacity: 0,
  },
  tabBarLabel: {
    fontWeight: '500',
  },
  tabBarItem: {
    paddingVertical: 2,
  },
});
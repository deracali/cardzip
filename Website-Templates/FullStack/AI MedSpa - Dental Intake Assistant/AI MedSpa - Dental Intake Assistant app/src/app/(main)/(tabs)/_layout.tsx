import React from 'react';
import { Platform, StyleSheet, useWindowDimensions } from 'react-native';
import { Tabs } from 'expo-router';
import { Feather, MaterialCommunityIcons, Octicons } from '@expo/vector-icons';

export default function TabsLayout() {
  const { width, height } = useWindowDimensions();

  // Dynamic responsive scaling based on standard 375x812 viewport
  const scaleWidth = (size: number) => (width / 375) * size;
  const scaleHeight = (size: number) => (height / 812) * size;

  const isTablet = width > 600;

  // Responsive sizes
  const iconSize = Math.max(20, Math.min(scaleWidth(24), 28));
  const fontSize = Math.max(10, Math.min(scaleWidth(11), 12));
  const tabBarHeight = scaleHeight(isTablet ? 72 : Platform.OS === 'ios' ? 84 : 64);
  const paddingBottom = Platform.OS === 'ios' ? scaleHeight(20) : scaleHeight(8);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#00E5BE', // Bright teal from image
        tabBarInactiveTintColor: '#C5D1DE', // Clean off-white/slate outline color from image
        tabBarStyle: [
          styles.tabBar,
          {
            height: tabBarHeight,
            paddingBottom: paddingBottom,
            paddingTop: scaleHeight(8),
          },
        ],
        tabBarLabelStyle: [
          styles.tabBarLabel,
          {
            fontSize: fontSize,
            marginTop: scaleHeight(4),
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
            <MaterialCommunityIcons name="sine-wave" size={iconSize} color={color} />
          ),
        }}
      />

      {/* 2. Chat Tab */}
      <Tabs.Screen
        name="chat"
        options={{
          title: 'Chat',
          tabBarIcon: ({ color }) => (
            <Feather name="message-circle" size={iconSize} color={color} />
          ),
        }}
      />

      {/* 3. Calendar Tab */}
      <Tabs.Screen
        name="calendar"
        options={{
          title: 'Calendar',
          tabBarIcon: ({ color }) => (
            <Feather name="calendar" size={iconSize} color={color} />
          ),
        }}
      />

      {/* 4. Sync Tab */}
      <Tabs.Screen
        name="sync"
        options={{
          title: 'Sync',
          tabBarIcon: ({ color }) => (
            <Octicons name="sync" size={iconSize} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#0B0E17', // Matching dark navy background color
    borderTopWidth: 0, // Image shows no visible top divider border
    elevation: 0,
    shadowOpacity: 0,
  },
  tabBarLabel: {
    fontWeight: '400',
    letterSpacing: 0.2,
  },
  tabBarItem: {
    paddingVertical: 2,
  },
});
import React from 'react';
import { Platform, StyleSheet, useWindowDimensions } from 'react-native';
import { Tabs } from 'expo-router';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

export default function TabsLayout() {
  const { width } = useWindowDimensions();

  // Dynamic responsive scaling helper based on a standard 375px design width
  const scale = (size: number) => (width / 375) * size;

  // Responsive dynamic values
  const isTablet = width > 600;
  const iconSize = scale(isTablet ? 20 : 22);
  const fontSize = scale(isTablet ? 10 : 11);
  const tabBarHeight = scale(isTablet ? 60 : Platform.OS === 'ios' ? 84 : 64);
  const paddingBottom = Platform.OS === 'ios' ? scale(22) : scale(8);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#0D9488',   // Modern Teal
        tabBarInactiveTintColor: '#94A3B8', // Soft Slate Gray
        tabBarStyle: [
          styles.tabBar,
          {
            height: tabBarHeight,
            paddingBottom: paddingBottom,
            paddingTop: scale(6),
          },
        ],
        tabBarLabelStyle: [
          styles.tabBarLabel,
          {
            fontSize: fontSize,
            marginTop: scale(2),
          },
        ],
        tabBarItemStyle: styles.tabBarItem,
      }}
    >
      {/* 1. Listings / Home Screen */}
      <Tabs.Screen
        name="home"
        options={{
          title: 'Listings',
          tabBarIcon: ({ focused, color }) => (
            <MaterialCommunityIcons
              name={focused ? 'home-city' : 'home-city-outline'}
              size={iconSize + scale(2)}
              color={color}
            />
          ),
        }}
      />

      {/* 2. AI Studio Screen */}
      <Tabs.Screen
        name="ai-studio"
        options={{
          title: 'Studio',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'sparkles' : 'sparkles-outline'}
              size={iconSize}
              color={color}
            />
          ),
        }}
      />

      {/* 3. Explore / Media Screen */}
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Media',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'images' : 'images-outline'}
              size={iconSize}
              color={color}
            />
          ),
        }}
      />

      {/* 4. Profile Screen */}
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'person' : 'person-outline'}
              size={iconSize}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopColor: '#F1F5F9',
    borderTopWidth: 1,
    elevation: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  tabBarLabel: {
    fontWeight: '600',
  },
  tabBarItem: {
    paddingVertical: 2,
  },
});
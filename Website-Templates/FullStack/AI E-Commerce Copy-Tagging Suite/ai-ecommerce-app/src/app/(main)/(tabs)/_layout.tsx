import React from 'react';
import { Platform, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons, MaterialCommunityIcons, Octicons } from '@expo/vector-icons';

export default function TabsLayout() {
  const { width } = useWindowDimensions();

  // Dynamic responsive scaling based on standard 375px viewport
  const scale = (size: number) => (width / 375) * size;

  const isTablet = width > 600;
  const iconSize = Math.max(18, Math.min(scale(20), 24));
  const fontSize = Math.min(scale(11), 12);
  const tabBarHeight = scale(isTablet ? 72 : Platform.OS === 'ios' ? 88 : 72);
  const paddingBottom = Platform.OS === 'ios' ? scale(20) : scale(10);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#8B5CF6',
        tabBarInactiveTintColor: '#64748B',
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
      {/* 1. Catalog Tab */}
      <Tabs.Screen
        name="catalog"
        options={{
          title: 'Catalog',
          tabBarIcon: ({ color }) => (
            <Ionicons name="grid-outline" size={iconSize} color={color} />
          ),
        }}
      />

      {/* 2. AI Studio Tab */}
      <Tabs.Screen
        name="ai-studio"
        options={{
          title: 'AI Studio',
          tabBarIcon: ({ focused, color }) => (
            <View style={styles.activeIconContainer}>
              <View style={[styles.pillBadge, focused && styles.pillBadgeActive]}>
                <MaterialCommunityIcons
                  name="auto-fix"
                  size={iconSize}
                  color={focused ? '#C084FC' : color}
                />
              </View>
              {focused && <View style={styles.activeDot} />}
            </View>
          ),
        }}
      />

      {/* 3. Bulk Tag Tab */}
      <Tabs.Screen
        name="bulk-tag"
        options={{
          title: 'Bulk Tag',
          tabBarIcon: ({ color }) => (
            <Octicons name="tag" size={iconSize} color={color} />
          ),
        }}
      />

      {/* 4. Sync Tab */}
      <Tabs.Screen
        name="sync"
        options={{
          title: 'Sync',
          tabBarIcon: ({ color }) => (
            <Ionicons name="bar-chart-outline" size={iconSize} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#121118',
    borderTopColor: '#1E1B2E',
    borderTopWidth: 1,
    elevation: 0,
    shadowOpacity: 0,
  },
  tabBarLabel: {
    fontWeight: '500',
  },
  tabBarItem: {
    paddingVertical: 2,
    marginHorizontal: 4,
  },
  activeIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    minWidth: 48,
    minHeight: 30,
    overflow: 'visible',
  },
  pillBadge: {
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillBadgeActive: {
    backgroundColor: '#2E2242',
  },
  activeDot: {
    position: 'absolute',
    bottom: -4,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#A855F7',
  },
});
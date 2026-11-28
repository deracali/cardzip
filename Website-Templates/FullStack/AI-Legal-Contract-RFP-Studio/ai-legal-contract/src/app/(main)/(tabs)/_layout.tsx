import React from 'react';
import { Platform, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Tabs } from 'expo-router';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

export default function TabsLayout() {
  const { width } = useWindowDimensions();

  // Dynamic responsive scaling helper based on a standard 375px mobile screen
  const scale = (size: number) => (width / 375) * size;

  const isTablet = width > 600;
  const iconSize = Math.min(scale(22), 26);
  const fontSize = Math.min(scale(11), 13);
  const tabBarHeight = scale(isTablet ? 68 : Platform.OS === 'ios' ? 88 : 72);
  const paddingBottom = Platform.OS === 'ios' ? scale(20) : scale(10);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#34D399', // Bright emerald green
        tabBarInactiveTintColor: '#94A3B8', // Muted slate gray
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
            marginTop: scale(2),
          },
        ],
        tabBarItemStyle: styles.tabBarItem,
      }}
    >
      {/* 1. RFP Hub Screen */}
      <Tabs.Screen
        name="rfp-hub"
        options={{
          title: 'RFP Hub',
          tabBarIcon: ({ focused, color }) => (
            <MaterialCommunityIcons
              name={focused ? 'view-dashboard' : 'view-dashboard-outline'}
              size={iconSize}
              color={color}
            />
          ),
        }}
      />

      {/* 2. Vault Screen */}
      <Tabs.Screen
        name="vault"
        options={{
          title: 'Vault',
          tabBarIcon: ({ focused, color }) => (
            <MaterialCommunityIcons
              name={focused ? 'database' : 'database-outline'}
              size={iconSize}
              color={color}
            />
          ),
        }}
      />

      {/* 3. Drafts Screen */}
      <Tabs.Screen
        name="drafts"
        options={{
          title: 'Drafts',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'document-text' : 'document-text-outline'}
              size={iconSize}
              color={color}
            />
          ),
        }}
      />

      {/* 4. Account Screen (Active highlight style with bottom bar) */}
      <Tabs.Screen
        name="account"
        options={{
          title: 'Account',
          tabBarIcon: ({ focused, color }) => (
            <View style={styles.activeIconWrapper}>
              <Ionicons
                name={focused ? 'shield-checkmark' : 'shield-checkmark-outline'}
                size={iconSize}
                color={color}
              />
              {focused && <View style={styles.activeIndicator} />}
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#080C16', // Dark background matching UI
    borderTopColor: '#1E293B',
    borderTopWidth: 1,
    elevation: 0,
    shadowOpacity: 0,
  },
  tabBarLabel: {
    fontWeight: '600',
  },
  tabBarItem: {
    paddingVertical: 2,
    marginHorizontal: 4,
    borderRadius: 12,
  },
  activeIconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -18,
    width: 20,
    height: 3,
    backgroundColor: '#059669', // Emerald accent bar under selected tab
    borderRadius: 2,
  },
});
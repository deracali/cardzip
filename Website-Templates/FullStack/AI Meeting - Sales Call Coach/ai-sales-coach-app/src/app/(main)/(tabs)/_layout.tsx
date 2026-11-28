import React from 'react';
import { View, StyleSheet, Platform, useWindowDimensions } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';

export default function TabsLayout() {
  const { width } = useWindowDimensions();

  // Dynamic responsive scaling helper based on a standard 375px design width
  const scale = (size: number) => (width / 375) * size;

  // Responsive dynamic values
  const isTablet = width > 600;
  const iconSize = scale(isTablet ? 18 : 22);
  const fontSize = scale(isTablet ? 9 : 11);
  const tabBarHeight = scale(isTablet ? 58 : 68);
  const fabSize = scale(isTablet ? 48 : 54);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#00E5FF',   // Bright Cyan
        tabBarInactiveTintColor: '#94A3B8', // Muted Slate Gray
        tabBarStyle: [
          styles.tabBar,
          {
            height: tabBarHeight,
            borderRadius: scale(24),
            marginHorizontal: scale(16),
            marginBottom: Platform.OS === 'ios' ? scale(24) : scale(16),
            paddingBottom: scale(8),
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
      {/* 1. Live Call Screen */}
      <Tabs.Screen
        name="live-call"
        options={{
          title: 'Live Call',
          tabBarIcon: ({ color }) => (
            <Feather name="phone-call" size={iconSize} color={color} />
          ),
        }}
      />

      {/* 2. Insights Screen */}
      <Tabs.Screen
        name="insights"
        options={{
          title: 'Insights',
          tabBarIcon: ({ color }) => (
            <Ionicons name="bar-chart-outline" size={iconSize} color={color} />
          ),
        }}
      />

      {/* 3. Center Microphone Button */}
      <Tabs.Screen
        name="record"
        options={{
          title: '', // Empty label for center FAB
          tabBarIcon: () => (
            <View
              style={[
                styles.fabButton,
                {
                  width: fabSize,
                  height: fabSize,
                  borderRadius: fabSize / 2,
                  marginTop: -fabSize / 2, // Lifts the button above the tab bar
                },
              ]}
            >
              <Feather name="mic" size={scale(22)} color="#090D16" />
            </View>
          ),
        }}
      />

      {/* 4. Deals Screen */}
      <Tabs.Screen
        name="deals"
        options={{
          title: 'Deals',
          tabBarIcon: ({ color }) => (
            <Feather name="users" size={iconSize} color={color} />
          ),
        }}
      />

      {/* 5. Settings Screen */}
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => (
            <Ionicons name="settings-outline" size={iconSize} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    backgroundColor: '#0F172A', // Dark container color from image
    borderTopWidth: 0,
    elevation: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  tabBarLabel: {
    fontWeight: '600',
  },
  tabBarItem: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabButton: {
    backgroundColor: '#00E5FF', // Cyan color from the image
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#00E5FF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
});
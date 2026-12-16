import React from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabsLayout() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const iconSize = Math.max(18, Math.min((width / 375) * 22, 26));
  const tabBarHeight = 56 + insets.bottom;
  const paddingBottom = Math.max(insets.bottom, 6);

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
            paddingBottom,
            paddingTop: 6,
          },
        ],
        tabBarLabelStyle: [
          styles.tabBarLabel,
          {
            fontSize: 11,
            marginTop: 2,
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

      <Tabs.Screen
        name="leads"
        options={{
          title: 'Leads',
          tabBarIcon: ({ color }) => (
            <Ionicons name="people-outline" size={iconSize} color={color} />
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

      <Tabs.Screen name="insights" options={{ href: null }} />
      <Tabs.Screen name="team" options={{ href: null }} />
      <Tabs.Screen name="profile" options={{ href: null }} />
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
    paddingVertical: 0,
  },
});
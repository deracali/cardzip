import React from 'react';
import { Platform, StyleSheet, View, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Tabs, router } from 'expo-router';
import { Ionicons, Feather } from '@expo/vector-icons';

export default function TabsLayout() {
  const { width } = useWindowDimensions();

  // Dynamic responsive scaling helper based on a standard 375px design width
  const scale = (size: number) => (width / 375) * size;

  // Responsive dynamic values
  const isTablet = width > 600;
  const iconSize = scale(isTablet ? 20 : 22);
  const fontSize = scale(isTablet ? 10 : 11);
  const tabBarHeight = scale(isTablet ? 64 : Platform.OS === 'ios' ? 88 : 68);
  const paddingBottom = Platform.OS === 'ios' ? scale(24) : scale(10);
  
  // Center Floating Button Size
  const fabSize = scale(isTablet ? 48 : 52);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#F59E0B',   // Bright Orange / Amber
        tabBarInactiveTintColor: '#6B7280', // Slate Gray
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
      {/* 1. Home Screen */}
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={iconSize}
              color={color}
            />
          ),
        }}
      />

      {/* 2. Projects Screen */}
      <Tabs.Screen
        name="projects"
        options={{
          title: 'Projects',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'folder' : 'folder-outline'}
              size={iconSize}
              color={color}
            />
          ),
        }}
      />

      {/* 3. Center (+) Action Button */}
      <Tabs.Screen
        name="create"
        options={{
          title: '', // Empty label for center FAB
          tabBarButton: (props) => (
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.fabContainer}
              onPress={() => {
                // Navigate or trigger a create modal action
                router.push('/(main)/pages/CreateProjectScreen');
              }}
            >
              <View
                style={[
                  styles.fab,
                  {
                    width: fabSize,
                    height: fabSize,
                    borderRadius: fabSize / 2,
                    top: -scale(16), // Elevate button above bottom bar
                  },
                ]}
              >
                <Feather name="plus" size={scale(26)} color="#000000" />
              </View>
            </TouchableOpacity>
          ),
        }}
      />

      <Tabs.Screen
        name="assets"
        options={{
          href: null,
          title: 'Assets',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'documents' : 'documents-outline'}
              size={iconSize}
              color={color}
            />
          ),
        }}
      />

      {/* 5. Analytics Screen */}
      <Tabs.Screen
        name="analytics"
        options={{
          title: 'Analytics',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'stats-chart' : 'stats-chart-outline'}
              size={iconSize}
              color={color}
            />
          ),
        }}
      />

      {/* 6. Settings Screen */}
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'settings' : 'settings-outline'}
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
    backgroundColor: '#0A0A0A', // Dark theme background
    borderTopColor: '#1F2937',  // Subtle top border divider
    borderTopWidth: 0.5,
    elevation: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  tabBarLabel: {
    fontWeight: '600',
  },
  tabBarItem: {
    paddingVertical: 2,
  },
  fabContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fab: {
    backgroundColor: '#F59E0B', // Glowing Orange Accent
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#F59E0B',     // Glow effect for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
});
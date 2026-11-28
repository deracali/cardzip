import React, { useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Responsive scaling utilities matching the dark theme design system
const scaleWidth = (size: number) => (SCREEN_WIDTH / 375) * size;
const scaleHeight = (size: number) => (SCREEN_HEIGHT / 812) * size;
const moderateScale = (size: number, factor = 0.5) =>
  size + (scaleWidth(size) - size) * factor;

export default function SplashScreen() {
  const router = useRouter();

  // Animation shared values
  const logoScale = useSharedValue(0.5);
  const logoOpacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(20);

  useEffect(() => {
    // 1. Animate Logo Scale and Opacity
    logoScale.value = withSpring(1, { damping: 12, stiffness: 100 });
    logoOpacity.value = withTiming(1, { duration: 600 });

    // 2. Animate Text Fade-In and Slide-Up after a short delay
    textOpacity.value = withDelay(300, withTiming(1, { duration: 500 }));
    textTranslateY.value = withDelay(
      300,
      withTiming(0, { duration: 500, easing: Easing.out(Easing.cubic) })
    );

    // 3. Navigate to Main Application Route after duration
    const timer = setTimeout(() => {
      router.replace('/(auth)/login');
    }, 2400);

    return () => clearTimeout(timer);
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const textAnimatedStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslateY.value }],
  }));

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0C" />

      {/* Main Brand Animation */}
      <View style={styles.centerContent}>
        <Animated.View style={[styles.logoBadge, logoAnimatedStyle]}>
          <Ionicons name="flash-sharp" size={scaleWidth(38)} color="#000000" />
        </Animated.View>

        <Animated.View style={[styles.textContainer, textAnimatedStyle]}>
          <Text style={styles.brandTitle}>Apex HVAC</Text>
          <Text style={styles.tagline}>AI Lead Dispatch & Auto-Response</Text>
        </Animated.View>
      </View>

      {/* Footer Status Indicator */}
      <Animated.View style={[styles.footer, textAnimatedStyle]}>
        <View style={styles.badgeRow}>
          <View style={styles.activeDot} />
          <Text style={styles.footerText}>ACTIVE — 0.8s avg response</Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContent: {
    alignItems: 'center',
  },
  logoBadge: {
    width: scaleWidth(72),
    height: scaleWidth(72),
    borderRadius: scaleWidth(18),
    backgroundColor: '#FF9F0A',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF9F0A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 10,
  },
  textContainer: {
    alignItems: 'center',
    marginTop: scaleHeight(20),
  },
  brandTitle: {
    fontSize: moderateScale(24),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  tagline: {
    fontSize: moderateScale(13),
    color: '#9CA3AF',
    fontWeight: '500',
    marginTop: scaleHeight(6),
  },
  footer: {
    position: 'absolute',
    bottom: scaleHeight(48),
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleWidth(8),
    backgroundColor: '#16161B',
    paddingHorizontal: scaleWidth(14),
    paddingVertical: scaleHeight(7),
    borderRadius: scaleWidth(20),
    borderWidth: 1,
    borderColor: '#22222A',
  },
  activeDot: {
    width: scaleWidth(6),
    height: scaleWidth(6),
    borderRadius: scaleWidth(3),
    backgroundColor: '#10B981',
  },
  footerText: {
    fontSize: moderateScale(11),
    color: '#10B981',
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
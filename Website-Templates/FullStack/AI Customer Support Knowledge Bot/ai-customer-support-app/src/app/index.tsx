import React, { useEffect } from 'react';
import { StyleSheet, Text, View, useWindowDimensions, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { Ionicons, MaterialCommunityIcons, Feather, Octicons } from '@expo/vector-icons';

export default function SplashScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const scale = (size: number) => (width / 375) * size;

  // Animation shared values
  const logoScale = useSharedValue(0.5);
  const logoOpacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(20);

  useEffect(() => {
    // 1. Animate Logo Scale and Opacity
    logoScale.value = withSpring(1, { damping: 12, stiffness: 100 });
    logoOpacity.value = withTiming(1, { duration: 600 });

    // 2. Animate Text Fade-In and Slide-Up after short delay
    textOpacity.value = withDelay(300, withTiming(1, { duration: 500 }));
    textTranslateY.value = withDelay(
      300,
      withTiming(0, { duration: 500, easing: Easing.out(Easing.cubic) })
    );

    // 3. Navigate to Login Route after duration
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
      <StatusBar barStyle="light-content" backgroundColor="#0B0E14" />

      {/* Main Brand Animation */}
      <View style={styles.centerContent}>
        <Animated.View
          style={[
            styles.logoBadge,
            logoAnimatedStyle,
            { width: scale(72), height: scale(72), borderRadius: scale(20) },
          ]}
        >
          <Text style={[styles.logoText, { fontSize: scale(32) }]}>S</Text>
          <View style={styles.sparkleBadge}>
            <Ionicons name="sparkles-sharp" size={scale(13)} color="#818CF8" />
          </View>
        </Animated.View>

        <Animated.View style={[styles.textContainer, textAnimatedStyle]}>
          <Text style={[styles.brandTitle, { fontSize: scale(24) }]}>SupportPulse AI</Text>
          <Text style={[styles.tagline, { fontSize: scale(13) }]}>
            Automated Support & Intelligence
          </Text>
        </Animated.View>
      </View>

      {/* Footer Status Indicator */}
      <Animated.View style={[styles.footer, textAnimatedStyle]}>
        <View style={styles.badgeRow}>
          <View style={styles.activeDot} />
          <Text style={[styles.footerText, { fontSize: scale(11) }]}>
            Zendesk & Intercom Engine Active
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0E14',
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContent: {
    alignItems: 'center',
  },
  logoBadge: {
    backgroundColor: '#6366F1',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 18,
    elevation: 12,
  },
  logoText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  sparkleBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#1E1B4B',
    padding: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#312E81',
  },
  textContainer: {
    alignItems: 'center',
    marginTop: 22,
  },
  brandTitle: {
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  tagline: {
    color: '#9CA3AF',
    fontWeight: '500',
    marginTop: 6,
  },
  footer: {
    position: 'absolute',
    bottom: 48,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#131722',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
  },
  footerText: {
    color: '#9CA3AF',
    fontWeight: '600',
  },
});
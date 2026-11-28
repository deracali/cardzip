import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Responsive scaling utilities matching the dark theme design system
const scaleWidth = (size: number) => (SCREEN_WIDTH / 375) * size;
const scaleHeight = (size: number) => (SCREEN_HEIGHT / 812) * size;
const moderateScale = (size: number, factor = 0.5) =>
  size + (scaleWidth(size) - size) * factor;

export default function LoginScreen() {
  const router = useRouter();
  const isTablet = SCREEN_WIDTH >= 600;

  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isAppleLoading, setIsAppleLoading] = useState(false);

  // Google Sign-In Handler
  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    try {
      setTimeout(() => {
        setIsGoogleLoading(false);
        router.replace('/(main)/(tabs)/radar');
      }, 1200);
    } catch (error) {
      setIsGoogleLoading(false);
      Alert.alert('Sign-In Error', 'Unable to sign in with Google. Please try again.');
    }
  };

  // Apple Sign-In Handler
  const handleAppleSignIn = async () => {
    setIsAppleLoading(true);
    try {
      setTimeout(() => {
        setIsAppleLoading(false);
        router.replace('/(main)/(tabs)/radar');
      }, 1200);
    } catch (error) {
      setIsAppleLoading(false);
      Alert.alert('Sign-In Error', 'Unable to sign in with Apple. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0C" />

      <View
        style={[
          styles.container,
          {
            paddingHorizontal: scaleWidth(24),
            maxWidth: isTablet ? 420 : '100%',
            alignSelf: isTablet ? 'center' : 'stretch',
          },
        ]}
      >
        {/* Brand Header Section */}
        <View style={styles.brandHeader}>
          <View style={styles.logoBadge}>
            <Ionicons name="flash-sharp" size={scaleWidth(32)} color="#000000" />
          </View>
          <Text style={styles.brandTitle}>Apex HVAC</Text>
          <Text style={styles.brandSubtitle}>
            Sign in to manage your AI agent, dispatch lead responses, and configure integration channels.
          </Text>
        </View>

        {/* Auth Action Buttons */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[styles.socialButton, styles.googleButton]}
            onPress={handleGoogleSignIn}
            disabled={isGoogleLoading || isAppleLoading}
            activeOpacity={0.8}
          >
            {isGoogleLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Ionicons name="logo-google" size={scaleWidth(18)} color="#EA4335" />
                <Text style={styles.googleButtonText}>Continue with Google</Text>
              </>
            )}
          </TouchableOpacity>

          {Platform.OS === 'ios' && (
            <TouchableOpacity
              style={[styles.socialButton, styles.appleButton]}
              onPress={handleAppleSignIn}
              disabled={isGoogleLoading || isAppleLoading}
              activeOpacity={0.8}
            >
              {isAppleLoading ? (
                <ActivityIndicator color="#000000" />
              ) : (
                <>
                  <Ionicons name="logo-apple" size={scaleWidth(18)} color="#000000" />
                  <Text style={styles.appleButtonText}>Continue with Apple</Text>
                </>
              )}
            </TouchableOpacity>
          )}
        </View>

        {/* Footer Legal Terms */}
        <Text style={styles.termsText}>
          By continuing, you agree to Apex HVAC's{' '}
          <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
          <Text style={styles.termsLink}>Privacy Policy</Text>.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0A0A0C',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  brandHeader: {
    alignItems: 'center',
    marginBottom: scaleHeight(40),
  },
  logoBadge: {
    width: scaleWidth(64),
    height: scaleWidth(64),
    borderRadius: scaleWidth(16),
    backgroundColor: '#FF9F0A',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scaleHeight(16),
    shadowColor: '#FF9F0A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  brandTitle: {
    fontSize: moderateScale(24),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  brandSubtitle: {
    color: '#9CA3AF',
    fontSize: moderateScale(12.5),
    fontWeight: '500',
    marginTop: scaleHeight(8),
    textAlign: 'center',
    lineHeight: scaleHeight(18),
    paddingHorizontal: scaleWidth(8),
  },
  buttonGroup: {
    width: '100%',
    gap: scaleHeight(12),
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: scaleWidth(10),
    borderRadius: scaleWidth(10),
    width: '100%',
    height: scaleHeight(48),
  },
  googleButton: {
    backgroundColor: '#16161B',
    borderWidth: 1,
    borderColor: '#22222A',
  },
  googleButtonText: {
    fontSize: moderateScale(13),
    fontWeight: '600',
    color: '#FFFFFF',
  },
  appleButton: {
    backgroundColor: '#FFFFFF',
  },
  appleButtonText: {
    fontSize: moderateScale(13),
    fontWeight: '700',
    color: '#000000',
  },
  termsText: {
    fontSize: moderateScale(11),
    color: '#6B7280',
    textAlign: 'center',
    marginTop: scaleHeight(32),
    lineHeight: scaleHeight(16),
  },
  termsLink: {
    color: '#FF9F0A',
    fontWeight: '600',
  },
});
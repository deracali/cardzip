import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  useWindowDimensions,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function LoginScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const scale = (size: number) => (width / 375) * size;
  const isTablet = width >= 600;

  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isAppleLoading, setIsAppleLoading] = useState(false);

  // Google Sign-In Handler
  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    try {
      setTimeout(() => {
        setIsGoogleLoading(false);
        // Direct route string cast to bypass strict TS router mismatch
       router.replace('../(main)/pages/onboardingchatscreen');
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
      router.replace('../(main)/pages/onboardingchatscreen');
      }, 1200);
    } catch (error) {
      setIsAppleLoading(false);
      Alert.alert('Sign-In Error', 'Unable to sign in with Apple. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0D17" />

      <View
        style={[
          styles.container,
          {
            paddingHorizontal: scale(24),
            maxWidth: isTablet ? 420 : '100%',
            alignSelf: isTablet ? 'center' : 'stretch',
          },
        ]}
      >
        {/* Brand Header Section */}
        <View style={styles.brandHeader}>
          <View
            style={[
              styles.logoBadge,
              { width: scale(64), height: scale(64), borderRadius: scale(20) },
            ]}
          >
          <MaterialCommunityIcons name="domain" size={scale(34)} color="#FFFFFF" />
          </View>
          <Text style={[styles.brandTitle, { fontSize: scale(24) }]}>ACMA CORP</Text>
          <Text style={[styles.brandSubtitle, { fontSize: scale(13) }]}>
            Sign in to access your agent workspace, listing assets, and automation rules.
          </Text>
        </View>

        {/* Auth Action Buttons */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[styles.socialButton, styles.googleButton, { height: scale(50) }]}
            onPress={handleGoogleSignIn}
            disabled={isGoogleLoading || isAppleLoading}
            activeOpacity={0.8}
          >
            {isGoogleLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Ionicons name="logo-google" size={scale(18)} color="#EA4335" />
                <Text style={[styles.googleButtonText, { fontSize: scale(13) }]}>
                  Continue with Google
                </Text>
              </>
            )}
          </TouchableOpacity>

          {Platform.OS === 'ios' && (
            <TouchableOpacity
              style={[styles.socialButton, styles.appleButton, { height: scale(50) }]}
              onPress={handleAppleSignIn}
              disabled={isGoogleLoading || isAppleLoading}
              activeOpacity={0.8}
            >
              {isAppleLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Ionicons name="logo-apple" size={scale(18)} color="#FFFFFF" />
                  <Text style={[styles.appleButtonText, { fontSize: scale(13) }]}>
                    Continue with Apple
                  </Text>
                </>
              )}
            </TouchableOpacity>
          )}
        </View>

        {/* Footer Legal Terms */}
        <Text style={[styles.termsText, { fontSize: scale(11) }]}>
          By continuing, you agree to RealtyAI Studio's{' '}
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
    backgroundColor: '#0B0D17',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  brandHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoBadge: {
    backgroundColor: '#6366F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  brandTitle: {
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  brandSubtitle: {
    color: '#9CA3AF',
    fontWeight: '400',
    marginTop: 10,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 12,
  },
  buttonGroup: {
    width: '100%',
    gap: 14,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: 14,
    width: '100%',
  },
  googleButton: {
    backgroundColor: '#131629',
    borderWidth: 1,
    borderColor: '#232742',
  },
  googleButtonText: {
    fontWeight: '600',
    color: '#FFFFFF',
  },
  appleButton: {
    backgroundColor: '#6366F1',
  },
  appleButtonText: {
    fontWeight: '600',
    color: '#FFFFFF',
  },
  termsText: {
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 36,
    lineHeight: 18,
  },
  termsLink: {
    color: '#6366F1',
    fontWeight: '600',
  },
});
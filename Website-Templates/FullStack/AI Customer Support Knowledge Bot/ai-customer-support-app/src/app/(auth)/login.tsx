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
import { Ionicons, Octicons } from '@expo/vector-icons';

export default function LoginScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const scale = (size: number) => (width / 375) * size;
  const isTablet = width >= 600;

  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isAppleLoading, setIsAppleLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    try {
      setTimeout(() => {
        setIsGoogleLoading(false);
        router.replace('/(main)/pages/SupportPulseDashboard');
      }, 1200);
    } catch (error) {
      setIsGoogleLoading(false);
      Alert.alert('Sign-In Error', 'Unable to sign in with Google. Please try again.');
    }
  };

  const handleAppleSignIn = async () => {
    setIsAppleLoading(true);
    try {
      setTimeout(() => {
        setIsAppleLoading(false);
        router.replace('/(main)/pages/SupportPulseDashboard');
      }, 1200);
    } catch (error) {
      setIsAppleLoading(false);
      Alert.alert('Sign-In Error', 'Unable to sign in with Apple. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0E14" />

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
              { width: scale(64), height: scale(64), borderRadius: scale(18) },
            ]}
          >
            <Text style={[styles.logoText, { fontSize: scale(28) }]}>S</Text>
            <View style={styles.sparkleIcon}>
              <Ionicons name="sparkles-sharp" size={scale(13)} color="#818CF8" />
            </View>
          </View>
          <Text style={[styles.brandTitle, { fontSize: scale(24) }]}>SupportPulse AI</Text>
          <Text style={[styles.brandSubtitle, { fontSize: scale(13) }]}>
            Sign in to automate support workflows, resolve tickets instantly, and trigger AI agent actions.
          </Text>
        </View>

        {/* Auth Action Buttons */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[styles.socialButton, styles.googleButton, { height: scale(48) }]}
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
              style={[styles.socialButton, styles.appleButton, { height: scale(48) }]}
              onPress={handleAppleSignIn}
              disabled={isGoogleLoading || isAppleLoading}
              activeOpacity={0.8}
            >
              {isAppleLoading ? (
                <ActivityIndicator color="#0B0E14" />
              ) : (
                <>
                  <Ionicons name="logo-apple" size={scale(18)} color="#0B0E14" />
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
          By continuing, you agree to SupportPulse AI's{' '}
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
    backgroundColor: '#0B0E14',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  brandHeader: {
    alignItems: 'center',
    marginBottom: 36,
  },
  logoBadge: {
    backgroundColor: '#6366F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    position: 'relative',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  logoText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  sparkleIcon: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#1E1B4B',
    padding: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#312E81',
  },
  brandTitle: {
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  brandSubtitle: {
    color: '#9CA3AF',
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 8,
  },
  buttonGroup: {
    width: '100%',
    gap: 12,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: 12,
    width: '100%',
  },
  googleButton: {
    backgroundColor: '#131722',
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  googleButtonText: {
    fontWeight: '600',
    color: '#FFFFFF',
  },
  appleButton: {
    backgroundColor: '#FFFFFF',
  },
  appleButtonText: {
    fontWeight: '600',
    color: '#0B0E14',
  },
  termsText: {
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 32,
    lineHeight: 16,
  },
  termsLink: {
    color: '#818CF8',
    fontWeight: '600',
  },
});
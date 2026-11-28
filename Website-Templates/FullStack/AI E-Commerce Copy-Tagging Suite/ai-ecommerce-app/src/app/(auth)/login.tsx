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
      // Plug in native Google Sign-In logic here:
      // await GoogleSignin.hasPlayServices();
      // const userInfo = await GoogleSignin.signIn();
      setTimeout(() => {
        setIsGoogleLoading(false);
        router.replace('/(main)/(tabs)/catalog');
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
      // Plug in Apple authentication logic here
      setTimeout(() => {
        setIsAppleLoading(false);
         router.replace('/(main)/(tabs)/rfp-hub');
      }, 1200);
    } catch (error) {
      setIsAppleLoading(false);
      Alert.alert('Sign-In Error', 'Unable to sign in with Apple. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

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
              { width: scale(64), height: scale(64), borderRadius: scale(16) },
            ]}
          >
            <MaterialCommunityIcons name="home-city" size={scale(36)} color="#FFFFFF" />
          </View>
          <Text style={[styles.brandTitle, { fontSize: scale(24) }]}>RealtyAI Studio</Text>
          <Text style={[styles.brandSubtitle, { fontSize: scale(13) }]}>
            Sign in to access your agent workspace, listing assets, and automation rules.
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
              <ActivityIndicator color="#0F172A" />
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
    backgroundColor: '#FFFFFF',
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
    backgroundColor: '#0D9488',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#0D9488',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  brandTitle: {
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
  brandSubtitle: {
    color: '#64748B',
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
    borderRadius: 10,
    width: '100%',
  },
  googleButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  googleButtonText: {
    fontWeight: '600',
    color: '#1E293B',
  },
  appleButton: {
    backgroundColor: '#0F172A',
  },
  appleButtonText: {
    fontWeight: '600',
    color: '#FFFFFF',
  },
  termsText: {
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 32,
    lineHeight: 16,
  },
  termsLink: {
    color: '#0D9488',
    fontWeight: '600',
  },
});
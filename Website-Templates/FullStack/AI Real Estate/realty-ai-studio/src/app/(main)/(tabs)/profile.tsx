import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Switch,
  KeyboardAvoidingView,
  useWindowDimensions,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  // Dynamic responsive scaling based on 375px mobile reference
  const scale = (size: number) => (width / 375) * size;
  const isTablet = width >= 600;

  // Profile Form States
  const [fullName, setFullName] = useState('Alex Rivera');
  const [email, setEmail] = useState('alex.rivera@realtyai.com');
  const [phone, setPhone] = useState('+1 (555) 234-5678');
  const [brokerage, setBrokerage] = useState('Keystone Realty Group');
  const [licenseNumber, setLicenseNumber] = useState('RE-8820391');

  // Toggle Preferences States
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [autoGenerateCopy, setAutoGenerateCopy] = useState(true);

  const handleSaveProfile = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push('/home');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header */}
      <View style={[styles.header, { paddingHorizontal: scale(16) }]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => (router.canGoBack() ? router.back() : router.push('/home'))}
            style={{ marginRight: scale(8) }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="arrow-back" size={scale(20)} color="#1E293B" />
          </TouchableOpacity>
          <View style={styles.logoBadge}>
            <MaterialCommunityIcons name="home-city" size={scale(18)} color="#FFFFFF" />
          </View>
          <View>
            <Text style={[styles.brandTitle, { fontSize: scale(14) }]}>RealtyAI Studio</Text>
            <Text style={[styles.workspaceText, { fontSize: scale(11) }]}>Agent Settings</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => (router.canGoBack() ? router.back() : router.push('/home'))}
          style={styles.cancelButton}
        >
          <Text style={[styles.cancelText, { fontSize: scale(12) }]}>Done</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContainer,
            {
              paddingHorizontal: scale(16),
              paddingBottom: scale(32),
              maxWidth: isTablet ? 640 : '100%',
              alignSelf: isTablet ? 'center' : 'stretch',
              width: '100%',
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* User Profile Card Header */}
          <View style={[styles.card, styles.profileHeroCard, { padding: scale(16), marginBottom: scale(16) }]}>
            <View style={styles.avatarContainer}>
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
                }}
                style={[styles.avatar, { width: scale(64), height: scale(64), borderRadius: scale(32) }]}
              />
              <TouchableOpacity
                style={[styles.editAvatarBadge, { width: scale(22), height: scale(22), borderRadius: scale(11) }]}
                activeOpacity={0.8}
              >
                <Feather name="camera" size={scale(11)} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <View style={styles.heroDetails}>
              <Text style={[styles.userNameText, { fontSize: scale(16) }]}>{fullName}</Text>
              <Text style={[styles.userRoleText, { fontSize: scale(12) }]}>Licensed Real Estate Agent</Text>
              <View style={styles.verifiedBadgeRow}>
                <Ionicons name="checkmark-circle" size={scale(14)} color="#0D9488" />
                <Text style={[styles.verifiedText, { fontSize: scale(10) }]}>Pro Workspace Member</Text>
              </View>
            </View>
          </View>

          <View style={{ gap: scale(16) }}>
            {/* 1. Account Info Section */}
            <View style={[styles.card, { padding: scale(16) }]}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionTitleRow}>
                  <Feather name="user" size={scale(16)} color="#1E293B" />
                  <Text style={[styles.sectionTitle, { fontSize: scale(14) }]}>
                    Personal Details
                  </Text>
                </View>
              </View>

              <View style={{ gap: scale(12), marginTop: scale(14) }}>
                <View>
                  <Text style={[styles.inputLabel, { fontSize: scale(11) }]}>Full Name</Text>
                  <TextInput
                    style={[styles.textInput, { fontSize: scale(12) }]}
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="John Doe"
                    placeholderTextColor="#94A3B8"
                  />
                </View>

                <View style={styles.inputRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.inputLabel, { fontSize: scale(11) }]}>Email Address</Text>
                    <TextInput
                      style={[styles.textInput, { fontSize: scale(12) }]}
                      value={email}
                      onChangeText={setEmail}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      placeholder="agent@realty.com"
                      placeholderTextColor="#94A3B8"
                    />
                  </View>
                </View>

                <View style={styles.inputRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.inputLabel, { fontSize: scale(11) }]}>Phone Number</Text>
                    <TextInput
                      style={[styles.textInput, { fontSize: scale(12) }]}
                      value={phone}
                      onChangeText={setPhone}
                      keyboardType="phone-pad"
                      placeholder="+1 (555) 000-0000"
                      placeholderTextColor="#94A3B8"
                    />
                  </View>
                </View>
              </View>
            </View>

            {/* 2. Billing, Credits & Subscription Redirects */}
            <View style={[styles.card, { padding: scale(16) }]}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionTitleRow}>
                  <MaterialCommunityIcons name="lightning-bolt" size={scale(18)} color="#0D9488" />
                  <Text style={[styles.sectionTitle, { fontSize: scale(14) }]}>
                    Billing & Plan Credits
                  </Text>
                </View>
              </View>

              <View style={{ gap: scale(10), marginTop: scale(14) }}>
                {/* Redirect to Credits & Usage Page */}
                <TouchableOpacity
                  style={styles.redirectOptionRow}
                  onPress={() => router.push('/property/credits')}
                  activeOpacity={0.7}
                >
                  <View style={styles.redirectOptionLeft}>
                    <View style={styles.redirectIconContainer}>
                      <Ionicons name="pie-chart-outline" size={scale(16)} color="#0D9488" />
                    </View>
                    <View>
                      <Text style={[styles.redirectOptionTitle, { fontSize: scale(12) }]}>
                        Credits & Usage
                      </Text>
                      <Text style={[styles.redirectOptionSubtitle, { fontSize: scale(10) }]}>
                        160 credits remaining • View activity breakdown
                      </Text>
                    </View>
                  </View>
                  <Ionicons name="chevron-forward" size={scale(16)} color="#94A3B8" />
                </TouchableOpacity>

                <View style={styles.divider} />

                {/* Redirect to Upgrade Subscription Page */}
                <TouchableOpacity
                  style={styles.redirectOptionRow}
                  onPress={() => router.push('/property/upgrade')}
                  activeOpacity={0.7}
                >
                  <View style={styles.redirectOptionLeft}>
                    <View style={styles.redirectIconContainer}>
                      <Ionicons name="sparkles-outline" size={scale(16)} color="#0D9488" />
                    </View>
                    <View>
                      <Text style={[styles.redirectOptionTitle, { fontSize: scale(12) }]}>
                        Upgrade Plan
                      </Text>
                      <Text style={[styles.redirectOptionSubtitle, { fontSize: scale(10) }]}>
                        Switch to Pro or Agency tier for extra credits
                      </Text>
                    </View>
                  </View>
                  <Ionicons name="chevron-forward" size={scale(16)} color="#94A3B8" />
                </TouchableOpacity>
              </View>
            </View>

            {/* 3. Brokerage & License Info */}
            <View style={[styles.card, { padding: scale(16) }]}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionTitleRow}>
                  <Feather name="briefcase" size={scale(16)} color="#1E293B" />
                  <Text style={[styles.sectionTitle, { fontSize: scale(14) }]}>
                    Brokerage & Branding
                  </Text>
                </View>
              </View>

              <View style={{ gap: scale(12), marginTop: scale(14) }}>
                <View style={styles.inputRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.inputLabel, { fontSize: scale(11) }]}>Brokerage Agency</Text>
                    <TextInput
                      style={[styles.textInput, { fontSize: scale(12) }]}
                      value={brokerage}
                      onChangeText={setBrokerage}
                      placeholder="Agency Name"
                      placeholderTextColor="#94A3B8"
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.inputLabel, { fontSize: scale(11) }]}>License #</Text>
                    <TextInput
                      style={[styles.textInput, { fontSize: scale(12) }]}
                      value={licenseNumber}
                      onChangeText={setLicenseNumber}
                      placeholder="RE-12345"
                      placeholderTextColor="#94A3B8"
                    />
                  </View>
                </View>
              </View>
            </View>

            {/* 4. Preferences & AI Settings */}
            <View style={[styles.card, { padding: scale(16) }]}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionTitleRow}>
                  <Feather name="sliders" size={scale(16)} color="#1E293B" />
                  <Text style={[styles.sectionTitle, { fontSize: scale(14) }]}>
                    Preferences & Studio Rules
                  </Text>
                </View>
              </View>

              <View style={{ gap: scale(14), marginTop: scale(14) }}>
                <View style={styles.toggleRow}>
                  <View style={{ flex: 1, paddingRight: 8 }}>
                    <Text style={[styles.toggleTitle, { fontSize: scale(12) }]}>
                      Auto-Generate Copy on Upload
                    </Text>
                    <Text style={[styles.toggleSubtitle, { fontSize: scale(10) }]}>
                      Automatically write listing copy when new photos are uploaded.
                    </Text>
                  </View>
                  <Switch
                    value={autoGenerateCopy}
                    onValueChange={setAutoGenerateCopy}
                    trackColor={{ false: '#CBD5E1', true: '#CCFBF1' }}
                    thumbColor={autoGenerateCopy ? '#0D9488' : '#94A3B8'}
                  />
                </View>

                <View style={styles.divider} />

                <View style={styles.toggleRow}>
                  <View style={{ flex: 1, paddingRight: 8 }}>
                    <Text style={[styles.toggleTitle, { fontSize: scale(12) }]}>
                      Email Notifications
                    </Text>
                    <Text style={[styles.toggleSubtitle, { fontSize: scale(10) }]}>
                      Receive updates on export completions and marketing insights.
                    </Text>
                  </View>
                  <Switch
                    value={emailNotifications}
                    onValueChange={setEmailNotifications}
                    trackColor={{ false: '#CBD5E1', true: '#CCFBF1' }}
                    thumbColor={emailNotifications ? '#0D9488' : '#94A3B8'}
                  />
                </View>
              </View>
            </View>

            {/* Save Profile Button */}
            <TouchableOpacity
              style={[styles.saveButton, { height: scale(46), borderRadius: scale(8) }]}
              onPress={handleSaveProfile}
              activeOpacity={0.85}
            >
              <Feather name="check" size={scale(18)} color="#FFFFFF" />
              <Text style={[styles.saveButtonText, { fontSize: scale(13) }]}>
                Save Changes
              </Text>
            </TouchableOpacity>

            {/* Logout Link */}
            <TouchableOpacity
              style={styles.logoutButton}
              onPress={() => router.push('/')}
              activeOpacity={0.7}
            >
              <Feather name="log-out" size={scale(14)} color="#EF4444" />
              <Text style={[styles.logoutText, { fontSize: scale(12) }]}>Log Out of Studio</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBadge: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#0D9488',
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandTitle: {
    fontWeight: '700',
    color: '#0F172A',
  },
  workspaceText: {
    color: '#64748B',
    fontWeight: '500',
  },
  cancelButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  cancelText: {
    color: '#0D9488',
    fontWeight: '700',
  },
  scrollContainer: {
    paddingTop: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  profileHeroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    backgroundColor: '#E2E8F0',
  },
  editAvatarBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#0D9488',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroDetails: {
    flex: 1,
  },
  userNameText: {
    fontWeight: '700',
    color: '#0F172A',
  },
  userRoleText: {
    color: '#64748B',
    fontWeight: '500',
    marginTop: 2,
  },
  verifiedBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  verifiedText: {
    color: '#0D9488',
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontWeight: '700',
    color: '#0F172A',
  },
  redirectOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  redirectOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  redirectIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#CCFBF1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  redirectOptionTitle: {
    fontWeight: '600',
    color: '#0F172A',
  },
  redirectOptionSubtitle: {
    color: '#64748B',
    marginTop: 1,
  },
  inputLabel: {
    fontWeight: '600',
    color: '#475569',
    marginBottom: 4,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: '#0F172A',
    backgroundColor: '#FFFFFF',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleTitle: {
    fontWeight: '600',
    color: '#0F172A',
  },
  toggleSubtitle: {
    color: '#64748B',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
  },
  saveButton: {
    backgroundColor: '#0D9488',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
  },
  logoutText: {
    color: '#EF4444',
    fontWeight: '600',
  },
});
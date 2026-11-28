import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Dimensions,
  useWindowDimensions,
  StatusBar,
} from 'react-native';
import {
  Shield,
  Plus,
  Settings,
  Zap,
  Users,
  Key,
  Bell,
  Lock,
  Award,
  ChevronRight,
  LogOut,
} from 'lucide-react-native';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function DashboardScreen() {
  const router = useRouter()
  const { width } = useWindowDimensions();
  const isTablet = width >= 600;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#080C16" />
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          isTablet && styles.tabletContent,
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.avatarIcon}>
              <Text style={styles.avatarText}>A</Text>
            </View>
            <View style={styles.brandTextContainer}>
              <Text style={styles.brandName} numberOfLines={1}>
                Apex Legal & Advisory
              </Text>
              <View style={styles.statusRow}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>
                  1,240 Knowledge Specs Indexed
                </Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.uploadBtn} activeOpacity={0.8}>
            <Plus color="#FFFFFF" size={16} strokeWidth={2.5} />
            <Text style={styles.uploadBtnText}>Upload RFP</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Card */}
        <View style={styles.card}>
          <View style={styles.profileRow}>
            <View style={styles.profileAvatar}>
              <Text style={styles.profileAvatarText}>AL</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Apex Legal & Advisory</Text>
              <Text style={styles.subtext}>
                Enterprise Plan • admin@apexlegal.com
              </Text>
            </View>
            <TouchableOpacity style={styles.settingsBtn}>
              <Settings color="#94A3B8" size={18} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Security Badges Row */}
        <View style={styles.badgesContainer}>
          <View style={styles.badge}>
            <Shield color="#34D399" size={14} />
            <Text style={styles.badgeText}>SOC2 II</Text>
          </View>
          <View style={styles.badge}>
            <Award color="#34D399" size={14} />
            <Text style={styles.badgeText}>ISO 27001</Text>
          </View>
          <View style={styles.badge}>
            <Lock color="#34D399" size={14} />
            <Text style={styles.badgeText}>E2E Encrypted</Text>
          </View>
        </View>

        {/* Usage Credits Card */}
        <View style={styles.card}>
          <View style={styles.creditsHeader}>
            <Text style={styles.cardTitle}>Usage Credits</Text>
            <View style={styles.pill}>
              <Text style={styles.pillText}>7,840 / 10,000 left</Text>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '78.4%' }]} />
          </View>

          <View style={styles.creditsFooter}>
            <Text style={styles.subtext}>2,160 generations used</Text>
            <Text style={styles.subtext}>Resets Jul 1</Text>
          </View>

         <TouchableOpacity 
      style={styles.actionBtn} 
      activeOpacity={0.8}
      onPress={() => router.push('/property/topup-credit')} // 3. Push to your credits route
    >
      <Zap color="#FFFFFF" size={16} fill="#FFFFFF" />
      <Text style={styles.actionBtnText}>Top Up Credits</Text>
    </TouchableOpacity>
        </View>

        {/* Navigation Section */}
        <View style={styles.menuContainer}>
          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <View style={styles.menuIconBox}>
              <Shield color="#94A3B8" size={18} />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>Security Credentials</Text>
              <Text style={styles.subtext}>SSO, audit log, retention</Text>
            </View>
            <ChevronRight color="#64748B" size={18} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <View style={styles.menuIconBox}>
              <Users color="#94A3B8" size={18} />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>Team & Roles</Text>
              <Text style={styles.subtext}>14 seats • 3 legal approvers</Text>
            </View>
            <ChevronRight color="#64748B" size={18} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <View style={styles.menuIconBox}>
              <Key color="#94A3B8" size={18} />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>API & Integrations</Text>
              <Text style={styles.subtext}>SharePoint, Drive, Slack</Text>
            </View>
            <ChevronRight color="#64748B" size={18} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, styles.lastMenuItem]} activeOpacity={0.7}>
            <View style={styles.menuIconBox}>
              <Bell color="#94A3B8" size={18} />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>Notifications</Text>
              <Text style={styles.subtext}>Review alerts, deadlines</Text>
            </View>
            <ChevronRight color="#64748B" size={18} />
          </TouchableOpacity>
        </View>

        {/* Footer Sign-Out */}
        <TouchableOpacity style={styles.signOutBtn} activeOpacity={0.6}>
          <LogOut color="#94A3B8" size={16} />
          <Text style={styles.signOutText}>Sign out of vault</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080C16',
  },
  scrollContent: {
    paddingHorizontal: SCREEN_WIDTH * 0.04,
    paddingVertical: 12,
    gap: 12,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
    flexGrow: 1, // Replaced forced minHeight with flexGrow to prevent unnecessary gaps
  },
  tabletContent: {
    maxWidth: 600,
    paddingHorizontal: 24,
  },
  
  /* Top Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  avatarIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#059669',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  brandTextContainer: {
    flex: 1,
  },
  brandName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#34D399',
  },
  statusText: {
    color: '#94A3B8',
    fontSize: 10,
  },
  uploadBtn: {
    backgroundColor: '#059669',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 4,
  },
  uploadBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },

  /* Base Card Styling */
  card: {
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
  },

  /* Profile Card */
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  profileAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#0284C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatarText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  subtext: {
    color: '#94A3B8',
    fontSize: 11,
  },
  settingsBtn: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Security Badges */
  badgesContainer: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'space-between',
  },
  badge: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#E2E8F0',
    fontSize: 11,
    fontWeight: '600',
  },

  /* Credits Card */
  creditsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  pill: {
    backgroundColor: '#064E3B',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  pillText: {
    color: '#34D399',
    fontSize: 10,
    fontWeight: '600',
  },
  progressTrack: {
    height: 8,
    backgroundColor: '#1E293B',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#059669',
    borderRadius: 4,
  },
  creditsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  actionBtn: {
    backgroundColor: '#059669',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    gap: 6,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },

  /* Navigation Menu */
  menuContainer: {
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  lastMenuItem: {
    borderBottomWidth: 0,
  },
  menuIconBox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
  },

  /* Footer Sign-Out */
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 8,
    marginTop: 2,
  },
  signOutText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '500',
  },
});
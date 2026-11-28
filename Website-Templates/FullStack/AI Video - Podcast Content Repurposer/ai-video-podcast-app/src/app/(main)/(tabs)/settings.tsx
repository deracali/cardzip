import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  Image,
  useWindowDimensions,
  Platform,
  StatusBar,
} from 'react-native';
import {
  Ionicons,
  Feather,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

export default function SettingsScreen() {
  const { width } = useWindowDimensions();

  // Dynamic scaling helper
  const scale = (size: number) => (width / 375) * size;

  // Toggle States
  const [autoRepurpose, setAutoRepurpose] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(false);
  const [darkTheme, setDarkTheme] = useState(true);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: scale(40) }}
      showsVerticalScrollIndicator={false}
    >
      {/* ---------------- 1. HEADER SECTION ---------------- */}
      <View style={[styles.header, { paddingHorizontal: scale(16) }]}>
        <View>
          <Text style={[styles.pageTitle, { fontSize: scale(20) }]}>Settings</Text>
          <Text style={[styles.pageSubtitle, { fontSize: scale(11), marginTop: scale(2) }]}>
            Manage your account preferences and integrations
          </Text>
        </View>
      </View>

      {/* ---------------- 2. USER PROFILE CARD ---------------- */}
      <View style={[styles.profileCard, { marginHorizontal: scale(16), marginTop: scale(16), padding: scale(14), borderRadius: scale(16) }]}>
        <View style={styles.rowBetween}>
          <View style={styles.rowCenter}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' }}
              style={[styles.avatar, { width: scale(48), height: scale(48), borderRadius: scale(24) }]}
            />
            <View style={{ marginLeft: scale(12) }}>
              <View style={styles.rowCenter}>
                <Text style={{ color: '#FFF', fontSize: scale(14), fontWeight: 'bold' }}>Sarah Connor</Text>
                <View style={[styles.proBadge, { paddingHorizontal: scale(5), paddingVertical: scale(2), borderRadius: scale(4), marginLeft: scale(6) }]}>
                  <Text style={{ color: '#000', fontSize: scale(8), fontWeight: 'bold' }}>PRO</Text>
                </View>
              </View>
              <Text style={{ color: '#6B7280', fontSize: scale(11), marginTop: scale(2) }}>sarah@remixai.app</Text>
            </View>
          </View>

          <TouchableOpacity style={[styles.editBtn, { paddingHorizontal: scale(10), paddingVertical: scale(6), borderRadius: scale(8) }]}>
            <Text style={{ color: '#F59E0B', fontSize: scale(10), fontWeight: 'bold' }}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Subscription Plan Storage Meter */}
        <View style={[styles.planBox, { marginTop: scale(14), padding: scale(10), borderRadius: scale(10) }]}>
          <View style={styles.rowBetween}>
            <Text style={{ color: '#9CA3AF', fontSize: scale(10) }}>Pro Plan • Renews Oct 2026</Text>
            <Text style={{ color: '#F59E0B', fontSize: scale(10), fontWeight: 'bold' }}>Manage Subscription</Text>
          </View>
        </View>
      </View>

      {/* ---------------- 3. PREFERENCES SECTION ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(20) }}>
        <Text style={[styles.sectionTitle, { fontSize: scale(12) }]}>AUTOMATION & AI</Text>

        <View style={[styles.groupCard, { marginTop: scale(8), borderRadius: scale(14) }]}>
          {/* Item 1 */}
          <View style={[styles.settingRow, { padding: scale(12) }]}>
            <View style={styles.rowCenter}>
              <View style={[styles.iconBox, { width: scale(32), height: scale(32), borderRadius: scale(8) }]}>
                <MaterialCommunityIcons name="auto-fix" size={scale(16)} color="#F59E0B" />
              </View>
              <View style={{ marginLeft: scale(10) }}>
                <Text style={{ color: '#FFF', fontSize: scale(12), fontWeight: '600' }}>Auto-Generate Clips</Text>
                <Text style={{ color: '#6B7280', fontSize: scale(10) }}>Process new video links instantly</Text>
              </View>
            </View>
            <Switch
              value={autoRepurpose}
              onValueChange={setAutoRepurpose}
              trackColor={{ false: '#2A2F3A', true: '#F59E0B' }}
              thumbColor="#FFF"
            />
          </View>

          <View style={styles.divider} />

          {/* Item 2 */}
          <TouchableOpacity style={[styles.settingRow, { padding: scale(12) }]}>
            <View style={styles.rowCenter}>
              <View style={[styles.iconBox, { width: scale(32), height: scale(32), borderRadius: scale(8) }]}>
                <Feather name="sliders" size={scale(16)} color="#F59E0B" />
              </View>
              <View style={{ marginLeft: scale(10) }}>
                <Text style={{ color: '#FFF', fontSize: scale(12), fontWeight: '600' }}>Default Output Style</Text>
                <Text style={{ color: '#6B7280', fontSize: scale(10) }}>Casual tone, viral captions</Text>
              </View>
            </View>
            <Feather name="chevron-right" size={scale(16)} color="#6B7280" />
          </TouchableOpacity>
        </View>
      </View>

      {/* ---------------- 4. NOTIFICATIONS SECTION ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(20) }}>
        <Text style={[styles.sectionTitle, { fontSize: scale(12) }]}>NOTIFICATIONS</Text>

        <View style={[styles.groupCard, { marginTop: scale(8), borderRadius: scale(14) }]}>
          <View style={[styles.settingRow, { padding: scale(12) }]}>
            <View style={styles.rowCenter}>
              <View style={[styles.iconBox, { width: scale(32), height: scale(32), borderRadius: scale(8) }]}>
                <Ionicons name="notifications-outline" size={scale(16)} color="#F59E0B" />
              </View>
              <Text style={{ color: '#FFF', fontSize: scale(12), fontWeight: '600', marginLeft: scale(10) }}>
                Push Notifications
              </Text>
            </View>
            <Switch
              value={pushNotifications}
              onValueChange={setPushNotifications}
              trackColor={{ false: '#2A2F3A', true: '#F59E0B' }}
              thumbColor="#FFF"
            />
          </View>

          <View style={styles.divider} />

          <View style={[styles.settingRow, { padding: scale(12) }]}>
            <View style={styles.rowCenter}>
              <View style={[styles.iconBox, { width: scale(32), height: scale(32), borderRadius: scale(8) }]}>
                <Ionicons name="mail-outline" size={scale(16)} color="#F59E0B" />
              </View>
              <Text style={{ color: '#FFF', fontSize: scale(12), fontWeight: '600', marginLeft: scale(10) }}>
                Weekly Analytics Email
              </Text>
            </View>
            <Switch
              value={emailAlerts}
              onValueChange={setEmailAlerts}
              trackColor={{ false: '#2A2F3A', true: '#F59E0B' }}
              thumbColor="#FFF"
            />
          </View>
        </View>
      </View>

      {/* ---------------- 5. CONNECTED ACCOUNTS ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(20) }}>
        <Text style={[styles.sectionTitle, { fontSize: scale(12) }]}>INTEGRATIONS</Text>

        <View style={[styles.groupCard, { marginTop: scale(8), borderRadius: scale(14) }]}>
          <TouchableOpacity style={[styles.settingRow, { padding: scale(12) }]}>
            <View style={styles.rowCenter}>
              <View style={[styles.iconBox, { width: scale(32), height: scale(32), borderRadius: scale(8) }]}>
                <Ionicons name="logo-youtube" size={scale(16)} color="#E11D48" />
              </View>
              <View style={{ marginLeft: scale(10) }}>
                <Text style={{ color: '#FFF', fontSize: scale(12), fontWeight: '600' }}>YouTube Account</Text>
                <Text style={{ color: '#10B981', fontSize: scale(10) }}>Connected (@sarahcreates)</Text>
              </View>
            </View>
            <Feather name="check" size={scale(16)} color="#10B981" />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={[styles.settingRow, { padding: scale(12) }]}>
            <View style={styles.rowCenter}>
              <View style={[styles.iconBox, { width: scale(32), height: scale(32), borderRadius: scale(8) }]}>
                <Ionicons name="logo-twitter" size={scale(16)} color="#1DA1F2" />
              </View>
              <View style={{ marginLeft: scale(10) }}>
                <Text style={{ color: '#FFF', fontSize: scale(12), fontWeight: '600' }}>X (Twitter)</Text>
                <Text style={{ color: '#6B7280', fontSize: scale(10) }}>Not connected</Text>
              </View>
            </View>
            <Text style={{ color: '#F59E0B', fontSize: scale(10), fontWeight: 'bold' }}>Connect</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ---------------- 6. LOGOUT BUTTON ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(28) }}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.logoutBtn, { paddingVertical: scale(12), borderRadius: scale(12) }]}
        >
          <Feather name="log-out" size={scale(16)} color="#EF4444" />
          <Text style={{ color: '#EF4444', fontSize: scale(12), fontWeight: 'bold', marginLeft: scale(6) }}>
            Log Out
          </Text>
        </TouchableOpacity>

        <Text style={{ color: '#4B5563', fontSize: scale(10), textAlign: 'center', marginTop: scale(12) }}>
          RemixAI v2.4.0 (Build 2026.09)
        </Text>
      </View>
    </ScrollView>
  );
}

// ---------------- STYLES ----------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090A0C',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 50,
  },
  pageTitle: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  pageSubtitle: {
    color: '#6B7280',
  },

  // Profile Card
  profileCard: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
  },
  avatar: {
    borderWidth: 1,
    borderColor: '#374151',
  },
  proBadge: {
    backgroundColor: '#F59E0B',
  },
  editBtn: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
  },
  planBox: {
    backgroundColor: '#181A20',
    borderWidth: 1,
    borderColor: '#262B36',
  },

  // Group Containers
  sectionTitle: {
    color: '#6B7280',
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  groupCard: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBox: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#1F242D',
  },

  // Logout
  logoutBtn: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
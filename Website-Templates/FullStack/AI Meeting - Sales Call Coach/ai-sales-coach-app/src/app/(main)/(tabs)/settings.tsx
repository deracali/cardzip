import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  useWindowDimensions,
  SafeAreaView,
} from 'react-native';
import {
  Ionicons,
  Feather,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

export default function SettingsScreen() {
  const { width } = useWindowDimensions();

  // Responsive scaling helper based on a standard 375px mobile screen width
  const scale = (size: number) => (width / 375) * size;

  // Toggle States
  const [autoSync, setAutoSync] = useState(true);
  const [liveTranscription, setLiveTranscription] = useState(true);
  const [sentimentAlerts, setSentimentAlerts] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.mainWrapper}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.container,
            {
              padding: scale(14),
              paddingBottom: scale(120),
            },
          ]}
          showsVerticalScrollIndicator={false}
        >
          {/* 1. HEADER */}
          <View style={[styles.rowBetween, { marginBottom: scale(16) }]}>
            <View>
              <Text style={[styles.headerTitle, { fontSize: scale(18) }]}>Settings</Text>
              <Text style={[styles.subText, { fontSize: scale(11) }]}>AI Agent & Account Configuration</Text>
            </View>
            <TouchableOpacity style={[styles.iconHeaderBtn, { padding: scale(8) }]}>
              <Ionicons name="log-out-outline" size={scale(18)} color="#EF4444" />
            </TouchableOpacity>
          </View>

          {/* 2. USER PROFILE CARD */}
          <View style={[styles.card, { padding: scale(14), marginBottom: scale(14) }]}>
            <View style={styles.rowBetween}>
              <View style={styles.rowAlign}>
                <View style={[styles.avatar, { width: scale(44), height: scale(44), borderRadius: scale(22) }]}>
                  <Text style={[styles.avatarText, { fontSize: scale(16) }]}>JD</Text>
                </View>
                <View style={{ marginLeft: scale(12) }}>
                  <Text style={[styles.userName, { fontSize: scale(14) }]}>John Doe</Text>
                  <Text style={[styles.subText, { fontSize: scale(10) }]}>Senior Account Executive</Text>
                  <View style={[styles.roleBadge, { marginTop: scale(4), paddingHorizontal: scale(6), paddingVertical: scale(2) }]}>
                    <Text style={[styles.roleBadgeText, { fontSize: scale(9) }]}>Pro AI Tier</Text>
                  </View>
                </View>
              </View>

              <TouchableOpacity style={[styles.editBtn, { paddingHorizontal: scale(10), paddingVertical: scale(6) }]}>
                <Text style={[styles.editBtnText, { fontSize: scale(10) }]}>Edit Profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 3. AI & CALL ASSISTANT CONFIGURATION */}
          <Text style={[styles.sectionHeader, { fontSize: scale(12), marginBottom: scale(8) }]}>AI & CALL PREFERENCES</Text>
          <View style={[styles.card, { paddingHorizontal: scale(14), marginBottom: scale(14) }]}>
            {/* Setting Item 1 */}
            <View style={[styles.settingRow, { paddingVertical: scale(12) }]}>
              <View style={[styles.settingLeftContent, { marginRight: scale(8) }]}>
                <View style={[styles.settingIconBg, { backgroundColor: 'rgba(0, 229, 255, 0.1)' }]}>
                  <Ionicons name="sparkles" size={scale(16)} color="#00E5FF" />
                </View>
                <View style={{ marginLeft: scale(10), flex: 1 }}>
                  <Text style={[styles.settingLabel, { fontSize: scale(12) }]}>Real-Time Transcription</Text>
                  <Text style={[styles.subText, { fontSize: scale(10) }]} numberOfLines={2}>
                    Generate transcript during active calls
                  </Text>
                </View>
              </View>
              <Switch
                style={{ transform: [{ scaleX: Math.min(scale(0.85), 1) }, { scaleY: Math.min(scale(0.85), 1) }] }}
                value={liveTranscription}
                onValueChange={setLiveTranscription}
                trackColor={{ false: '#1E293B', true: '#00E5FF' }}
                thumbColor="#FFFFFF"
              />
            </View>

            {/* Setting Item 2 */}
            <View style={[styles.settingRow, styles.borderTop, { paddingVertical: scale(12) }]}>
              <View style={[styles.settingLeftContent, { marginRight: scale(8) }]}>
                <View style={[styles.settingIconBg, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
                  <Ionicons name="sync-outline" size={scale(16)} color="#10B981" />
                </View>
                <View style={{ marginLeft: scale(10), flex: 1 }}>
                  <Text style={[styles.settingLabel, { fontSize: scale(12) }]}>Auto CRM Sync</Text>
                  <Text style={[styles.subText, { fontSize: scale(10) }]} numberOfLines={2}>
                    Push summaries to Salesforce/HubSpot
                  </Text>
                </View>
              </View>
              <Switch
                style={{ transform: [{ scaleX: Math.min(scale(0.85), 1) }, { scaleY: Math.min(scale(0.85), 1) }] }}
                value={autoSync}
                onValueChange={setAutoSync}
                trackColor={{ false: '#1E293B', true: '#00E5FF' }}
                thumbColor="#FFFFFF"
              />
            </View>

            {/* Setting Item 3 */}
            <View style={[styles.settingRow, styles.borderTop, { paddingVertical: scale(12) }]}>
              <View style={[styles.settingLeftContent, { marginRight: scale(8) }]}>
                <View style={[styles.settingIconBg, { backgroundColor: 'rgba(245, 158, 11, 0.1)' }]}>
                  <Ionicons name="notifications-outline" size={scale(16)} color="#F59E0B" />
                </View>
                <View style={{ marginLeft: scale(10), flex: 1 }}>
                  <Text style={[styles.settingLabel, { fontSize: scale(12) }]}>Sentiment Shift Alerts</Text>
                  <Text style={[styles.subText, { fontSize: scale(10) }]} numberOfLines={2}>
                    Notify when buyer sentiment drops
                  </Text>
                </View>
              </View>
              <Switch
                style={{ transform: [{ scaleX: Math.min(scale(0.85), 1) }, { scaleY: Math.min(scale(0.85), 1) }] }}
                value={sentimentAlerts}
                onValueChange={setSentimentAlerts}
                trackColor={{ false: '#1E293B', true: '#00E5FF' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>

          {/* 4. CONNECTED INTEGRATIONS */}
          <Text style={[styles.sectionHeader, { fontSize: scale(12), marginBottom: scale(8) }]}>INTEGRATIONS</Text>
          <View style={[styles.card, { paddingHorizontal: scale(14), marginBottom: scale(14) }]}>
            {/* CRM 1 */}
            <View style={[styles.settingRow, { paddingVertical: scale(12) }]}>
              <View style={styles.settingLeftContent}>
                <View style={[styles.settingIconBg, { backgroundColor: '#1E293B' }]}>
                  <Ionicons name="cloud-done-outline" size={scale(16)} color="#00E5FF" />
                </View>
                <View style={{ marginLeft: scale(10) }}>
                  <Text style={[styles.settingLabel, { fontSize: scale(12) }]}>Salesforce CRM</Text>
                  <Text style={[styles.connectedText, { fontSize: scale(9) }]}>● Connected (v4.2)</Text>
                </View>
              </View>
              <TouchableOpacity style={[styles.secondaryBtn, { paddingHorizontal: scale(10), paddingVertical: scale(4) }]}>
                <Text style={[styles.secondaryBtnText, { fontSize: scale(10) }]}>Configure</Text>
              </TouchableOpacity>
            </View>

            {/* CRM 2 */}
            <View style={[styles.settingRow, styles.borderTop, { paddingVertical: scale(12) }]}>
              <View style={styles.settingLeftContent}>
                <View style={[styles.settingIconBg, { backgroundColor: '#1E293B' }]}>
                  <Ionicons name="share-social-outline" size={scale(16)} color="#F59E0B" />
                </View>
                <View style={{ marginLeft: scale(10) }}>
                  <Text style={[styles.settingLabel, { fontSize: scale(12) }]}>HubSpot</Text>
                  <Text style={[styles.subText, { fontSize: scale(9) }]}>Not Connected</Text>
                </View>
              </View>
              <TouchableOpacity style={[styles.connectBtn, { paddingHorizontal: scale(10), paddingVertical: scale(4) }]}>
                <Text style={[styles.connectBtnText, { fontSize: scale(10) }]}>Connect</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 5. APP PREFERENCES & SECURITY */}
          <Text style={[styles.sectionHeader, { fontSize: scale(12), marginBottom: scale(8) }]}>SECURITY & APP</Text>
          <View style={[styles.card, { paddingHorizontal: scale(14) }]}>
            <TouchableOpacity style={[styles.settingRow, { paddingVertical: scale(12) }]}>
              <View style={styles.settingLeftContent}>
                <View style={[styles.settingIconBg, { backgroundColor: 'rgba(168, 85, 247, 0.1)' }]}>
                  <Feather name="shield" size={scale(16)} color="#A855F7" />
                </View>
                <View style={{ marginLeft: scale(10) }}>
                  <Text style={[styles.settingLabel, { fontSize: scale(12) }]}>Encryption & Compliance</Text>
                  <Text style={[styles.subText, { fontSize: scale(10) }]}>SOC-2 Type II Certified</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={scale(16)} color="#64748B" />
            </TouchableOpacity>

            <TouchableOpacity style={[styles.settingRow, styles.borderTop, { paddingVertical: scale(12) }]}>
              <View style={styles.settingLeftContent}>
                <View style={[styles.settingIconBg, { backgroundColor: 'rgba(239, 68, 68, 0.1)' }]}>
                  <Ionicons name="key-outline" size={scale(16)} color="#EF4444" />
                </View>
                <View style={{ marginLeft: scale(10) }}>
                  <Text style={[styles.settingLabel, { fontSize: scale(12) }]}>API Keys & Webhooks</Text>
                  <Text style={[styles.subText, { fontSize: scale(10) }]}>Manage developer tokens</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={scale(16)} color="#64748B" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#090D16',
  },
  mainWrapper: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  container: {
    backgroundColor: '#090D16',
    flexGrow: 1,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowAlign: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingLeftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  subText: {
    color: '#94A3B8',
  },
  sectionHeader: {
    color: '#64748B',
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  iconHeaderBtn: {
    backgroundColor: '#0F172A',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  card: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  avatar: {
    backgroundColor: '#00E5FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#090D16',
    fontWeight: '700',
  },
  userName: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  roleBadge: {
    backgroundColor: 'rgba(0, 229, 255, 0.1)',
    borderRadius: 4,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(0, 229, 255, 0.3)',
  },
  roleBadgeText: {
    color: '#00E5FF',
    fontWeight: '700',
  },
  editBtn: {
    backgroundColor: '#1E293B',
    borderRadius: 6,
  },
  editBtnText: {
    color: '#E2E8F0',
    fontWeight: '600',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  borderTop: {
    borderTopWidth: 1,
    borderTopColor: '#1E293B',
  },
  settingIconBg: {
    padding: 8,
    borderRadius: 8,
  },
  settingLabel: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  connectedText: {
    color: '#10B981',
    fontWeight: '600',
    marginTop: 2,
  },
  secondaryBtn: {
    backgroundColor: '#1E293B',
    borderRadius: 6,
  },
  secondaryBtnText: {
    color: '#CBD5E1',
    fontWeight: '600',
  },
  connectBtn: {
    backgroundColor: '#00E5FF',
    borderRadius: 6,
  },
  connectBtnText: {
    color: '#090D16',
    fontWeight: '700',
  },
});
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Image,
  useWindowDimensions,
  SafeAreaView,
  Platform,
} from 'react-native';
import {
  Ionicons,
  Feather,
  MaterialCommunityIcons,
  FontAwesome5,
} from '@expo/vector-icons';

export default function LiveCallScreen() {
  const { width } = useWindowDimensions();

  // Dynamic scaling helper based on standard 375px mobile screen width
  const scale = (size: number) => (width / 375) * size;

  // Tab State: 'checklist' | 'objections' | 'followUp'
  const [activeTab, setActiveTab] = useState<'checklist' | 'objections' | 'followUp'>('checklist');

  // Checklist items toggle state
  const [checklist, setChecklist] = useState([
    {
      id: 1,
      title: 'Send revised pricing sheet by Friday',
      assigned: 'Assigned: You • Fri',
      priority: 'P0',
      priorityBg: '#EF4444',
      completed: true,
    },
    {
      id: 2,
      title: 'Schedule technical demo with CTO',
      assigned: 'Assigned: Sarah • Mon',
      priority: 'P1',
      priorityBg: '#F59E0B',
      completed: true,
    },
    {
      id: 3,
      title: 'Share SOC-2 + security packet',
      assigned: 'Assigned: You • Today',
      priority: 'P1',
      priorityBg: '#F59E0B',
      completed: false,
    },
    {
      id: 4,
      title: 'Draft ROI one-pager for finance',
      assigned: 'Assigned: AI Draft • Auto',
      priority: 'AI',
      priorityBg: '#06B6D4',
      completed: false,
    },
    {
      id: 5,
      title: 'Confirm legal redlines with counsel',
      assigned: 'Assigned: Sarah • Wed',
      priority: 'P2',
      priorityBg: '#334155',
      completed: false,
    },
  ]);

  const toggleChecklist = (id: number) => {
    setChecklist((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.mainWrapper}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.container,
            {
              padding: scale(14),
              // Extra bottom padding so elements scroll fully above the floating tab bar
              paddingBottom: scale(120),
            },
          ]}
          showsVerticalScrollIndicator={false}
          bounces={true}
        >
          {/* 1. TOP HEADER STATUS */}
          <View style={[styles.headerRow, { marginBottom: scale(8) }]}>
            <View style={[styles.statusChip, { paddingHorizontal: scale(10), paddingVertical: scale(5) }]}>
              <View style={[styles.dot, { backgroundColor: '#10B981', marginRight: scale(6) }]} />
              <Text style={[styles.chipText, { fontSize: scale(11) }]}>Zoom Connected • Live</Text>
            </View>

            <View style={[styles.statusChip, { paddingHorizontal: scale(10), paddingVertical: scale(5) }]}>
              <Ionicons name="refresh-circle" size={scale(14)} color="#10B981" style={{ marginRight: scale(4) }} />
              <Text style={[styles.chipText, { fontSize: scale(11) }]}>HubSpot Synced</Text>
            </View>

            <View style={[styles.avatarCircle, { width: scale(28), height: scale(28) }]}>
              <Image
                source={{ uri: 'https://i.pravatar.cc/100?img=32' }}
                style={styles.avatarImage}
              />
            </View>
          </View>

          {/* 2. RECORDING STATUS BAR */}
          <View style={[styles.recBar, { paddingHorizontal: scale(12), paddingVertical: scale(8), marginBottom: scale(12) }]}>
            <View style={styles.rowAlign}>
              <View style={[styles.dot, { backgroundColor: '#EF4444', marginRight: scale(6) }]} />
              <View style={[styles.badgeOutline, { paddingHorizontal: scale(6), paddingVertical: scale(2) }]}>
                <Text style={[styles.badgeText, { fontSize: scale(11) }]}>● Processing Epiphanies</Text>
              </View>
            </View>
            <View style={styles.rowAlign}>
              <Text style={[styles.recTimeText, { fontSize: scale(11), marginRight: scale(6) }]}>REC 34:12</Text>
              <Ionicons name="stats-chart" size={scale(14)} color="#00E5FF" />
            </View>
          </View>

          {/* 3. DEAL & ACCOUNT CARD */}
          <View style={[styles.card, { padding: scale(14), marginBottom: scale(12) }]}>
            <View style={styles.rowBetween}>
              <View style={styles.rowAlign}>
                <View style={[styles.companyAvatar, { width: scale(38), height: scale(38), borderRadius: scale(8) }]}>
                  <Text style={[styles.avatarLetter, { fontSize: scale(16) }]}>A</Text>
                </View>
                <View style={{ marginLeft: scale(10) }}>
                  <Text style={[styles.dealTitle, { fontSize: scale(14) }]}>
                    Acme Corp — Q4 Enterprise Renewal
                  </Text>
                  <Text style={[styles.subText, { fontSize: scale(11) }]}>
                    Sarah Jenkins, VP of Ops
                  </Text>
                </View>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <View style={[styles.liveTag, { paddingHorizontal: scale(8), paddingVertical: scale(2) }]}>
                  <Text style={[styles.liveTagText, { fontSize: scale(10) }]}>LIVE</Text>
                </View>
                <Text style={[styles.subText, { fontSize: scale(10), marginTop: scale(4) }]}>34 mins</Text>
              </View>
            </View>

            {/* Deal Tags */}
            <View style={[styles.rowAlign, { marginTop: scale(10) }]}>
              <View style={[styles.tag, { paddingHorizontal: scale(8), paddingVertical: scale(4), marginRight: scale(8) }]}>
                <Ionicons name="briefcase-outline" size={scale(12)} color="#F59E0B" style={{ marginRight: scale(4) }} />
                <Text style={[styles.tagText, { fontSize: scale(10) }]}>Proposal • $45k ARR</Text>
              </View>
              <View style={[styles.tag, { paddingHorizontal: scale(8), paddingVertical: scale(4) }]}>
                <Ionicons name="time-outline" size={scale(12)} color="#00E5FF" style={{ marginRight: scale(4) }} />
                <Text style={[styles.tagText, { fontSize: scale(10) }]}>34 mins • 12 speakers</Text>
              </View>
            </View>

            {/* AI Intent Summary */}
            <View style={[styles.aiSummaryRow, { marginTop: scale(10) }]}>
              <MaterialCommunityIcons name="sparkles" size={scale(14)} color="#00E5FF" style={{ marginRight: scale(6) }} />
              <Text style={[styles.aiSummaryText, { fontSize: scale(11) }]}>
                <Text style={{ fontWeight: '700', color: '#00E5FF' }}>AI Confidence 94%</Text> — renewal intent strong, pricing is the blocker.
              </Text>
            </View>
          </View>

          {/* 4. METRICS ROW */}
          <View style={[styles.rowBetween, { marginBottom: scale(12) }]}>
            {/* Talk : Listen */}
            <View style={[styles.metricBox, { width: '31%', padding: scale(10) }]}>
              <Text style={[styles.metricLabel, { fontSize: scale(10) }]}>Talk : Listen</Text>
              <Text style={[styles.metricValue, { fontSize: scale(14), marginVertical: scale(4) }]}>
                38 <Text style={styles.metricSub}>/ 62</Text>
              </Text>
              <View style={[styles.progressBar, { height: scale(4) }]}>
                <View style={[styles.progressFill, { width: '38%' }]} />
              </View>
              <View style={[styles.statusPill, { marginTop: scale(8) }]}>
                <Text style={[styles.statusPillText, { fontSize: scale(9) }]}>● Optimal</Text>
              </View>
            </View>

            {/* Sentiment */}
            <View style={[styles.metricBox, { width: '31%', padding: scale(10) }]}>
              <Text style={[styles.metricLabel, { fontSize: scale(10) }]}>Sentiment</Text>
              <Text style={[styles.metricValue, { fontSize: scale(14), marginVertical: scale(4) }]}>
                88<Text style={styles.metricSub}>/100</Text>
              </Text>
              <View style={styles.barGraphicRow}>
                <View style={[styles.graphicBar, { height: scale(6), backgroundColor: '#334155' }]} />
                <View style={[styles.graphicBar, { height: scale(8), backgroundColor: '#334155' }]} />
                <View style={[styles.graphicBar, { height: scale(12), backgroundColor: '#10B981' }]} />
                <View style={[styles.graphicBar, { height: scale(16), backgroundColor: '#10B981' }]} />
              </View>
              <Text style={[styles.sentimentText, { fontSize: scale(9), marginTop: scale(6) }]}>
                📈 Positive
              </Text>
            </View>

            {/* Objections */}
            <View style={[styles.metricBox, { width: '31%', padding: scale(10) }]}>
              <Text style={[styles.metricLabel, { fontSize: scale(10) }]}>Objections</Text>
              <Text style={[styles.metricValue, { fontSize: scale(14), marginVertical: scale(4) }]}>
                2 <Text style={styles.metricSub}>flagged</Text>
              </Text>
              <View style={styles.rowAlign}>
                <View style={[styles.alertIconBox, { marginRight: scale(4) }]}>
                  <Ionicons name="warning-outline" size={scale(10)} color="#EF4444" />
                </View>
                <View style={[styles.alertIconBox, { marginRight: scale(4) }]}>
                  <Ionicons name="warning-outline" size={scale(10)} color="#EF4444" />
                </View>
                <View style={styles.checkIconBox}>
                  <Ionicons name="checkmark" size={scale(10)} color="#10B981" />
                </View>
              </View>
              <View style={[styles.flaggedBadge, { marginTop: scale(8) }]}>
                <Text style={[styles.flaggedBadgeText, { fontSize: scale(9) }]}>2 Flagged</Text>
              </View>
            </View>
          </View>

          {/* 5. NAVIGATION SUB-TABS */}
          <View style={[styles.subTabContainer, { padding: scale(4), marginBottom: scale(12) }]}>
            <TouchableOpacity
              style={[
                styles.subTab,
                activeTab === 'checklist' && styles.subTabActive,
                { paddingVertical: scale(8) },
              ]}
              onPress={() => setActiveTab('checklist')}
            >
              <Text style={[styles.subTabText, activeTab === 'checklist' && styles.subTabTextActive, { fontSize: scale(11) }]}>
                Checklist <Text style={styles.badgeCount}>5</Text>
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.subTab,
                activeTab === 'objections' && styles.subTabActive,
                { paddingVertical: scale(8) },
              ]}
              onPress={() => setActiveTab('objections')}
            >
              <Text style={[styles.subTabText, activeTab === 'objections' && styles.subTabTextActive, { fontSize: scale(11) }]}>
                Objections <Text style={styles.badgeCountRed}>2</Text>
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.subTab,
                activeTab === 'followUp' && styles.subTabActive,
                { paddingVertical: scale(8) },
              ]}
              onPress={() => setActiveTab('followUp')}
            >
              <Text style={[styles.subTabText, activeTab === 'followUp' && styles.subTabTextActive, { fontSize: scale(11) }]}>
                Follow-Up
              </Text>
            </TouchableOpacity>
          </View>

          {/* 6. TAB CONTENT */}

          {/* TAB 1: ACTION CHECKLIST */}
          {activeTab === 'checklist' && (
            <View style={[styles.card, { padding: scale(14) }]}>
              <View style={[styles.rowBetween, { paddingBottom: scale(10), borderBottomWidth: 1, borderBottomColor: '#1E293B' }]}>
                <View style={styles.rowAlign}>
                  <Ionicons name="list-outline" size={scale(16)} color="#F59E0B" style={{ marginRight: scale(6) }} />
                  <Text style={[styles.sectionTitle, { fontSize: scale(13) }]}>Action Checklist</Text>
                </View>
                <View style={[styles.doneBadge, { paddingHorizontal: scale(8), paddingVertical: scale(2) }]}>
                  <Text style={[styles.doneBadgeText, { fontSize: scale(10) }]}>2 of 5 done</Text>
                </View>
              </View>

              {checklist.map((item) => (
                <View style={[styles.checkItemRow, { paddingVertical: scale(10) }]} key={item.id}>
                  <TouchableOpacity onPress={() => toggleChecklist(item.id)}>
                    <Ionicons
                      name={item.completed ? 'checkmark-circle' : 'ellipse-outline'}
                      size={scale(20)}
                      color={item.completed ? '#10B981' : '#334155'}
                    />
                  </TouchableOpacity>

                  <View style={{ flex: 1, marginHorizontal: scale(10) }}>
                    <Text
                      style={[
                        styles.checkItemTitle,
                        { fontSize: scale(11) },
                        item.completed && styles.checkItemDoneText,
                      ]}
                    >
                      {item.title}
                    </Text>
                    <Text style={[styles.subText, { fontSize: scale(10) }]}>{item.assigned}</Text>
                  </View>

                  <View style={styles.rowAlign}>
                    <View style={[styles.priorityBadge, { backgroundColor: item.priorityBg, paddingHorizontal: scale(6), paddingVertical: scale(2), marginRight: scale(8) }]}>
                      <Text style={[styles.priorityText, { fontSize: scale(9) }]}>{item.priority}</Text>
                    </View>
                    <Switch
                      value={item.completed}
                      onValueChange={() => toggleChecklist(item.id)}
                      trackColor={{ false: '#1E293B', true: '#10B981' }}
                      thumbColor="#FFFFFF"
                      style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
                    />
                  </View>
                </View>
              ))}

              <TouchableOpacity style={[styles.addItemBtn, { marginTop: scale(12), paddingVertical: scale(10) }]}>
                <Ionicons name="add" size={scale(16)} color="#00E5FF" style={{ marginRight: scale(4) }} />
                <Text style={[styles.addItemBtnText, { fontSize: scale(12) }]}>Add action item</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* TAB 2: OBJECTIONS */}
          {activeTab === 'objections' && (
            <View>
              {/* Objection Card 1 */}
              <View style={[styles.card, styles.objectionBorder, { padding: scale(14), marginBottom: scale(12) }]}>
                <View style={styles.rowBetween}>
                  <View style={[styles.redBadge, { paddingHorizontal: scale(6), paddingVertical: scale(2) }]}>
                    <Text style={[styles.redBadgeText, { fontSize: scale(10) }]}>12:04</Text>
                  </View>
                  <Text style={[styles.objectionCategory, { fontSize: scale(11) }]}>Budget / Pricing Concern</Text>
                  <Ionicons name="flag-outline" size={scale(14)} color="#EF4444" />
                </View>

                <Text style={[styles.quoteText, { fontSize: scale(12), marginVertical: scale(10) }]}>
                  "$45k feels steep vs. our current stack — need finance sign-off."
                </Text>

                {/* Audio Snippet Box */}
                <View style={[styles.audioBox, { padding: scale(10), marginBottom: scale(10) }]}>
                  <View style={styles.rowAlign}>
                    <TouchableOpacity style={[styles.playBtn, { width: scale(28), height: scale(28), borderRadius: scale(14) }]}>
                      <Ionicons name="play" size={scale(14)} color="#00E5FF" />
                    </TouchableOpacity>
                    <View style={{ marginLeft: scale(10) }}>
                      <Ionicons name="stats-chart" size={scale(12)} color="#00E5FF" />
                      <Text style={[styles.subText, { fontSize: scale(10) }]}>
                        0:18 snippet • Sarah J. • 94% match
                      </Text>
                    </View>
                  </View>
                </View>

                {/* AI Counter Pitch */}
                <View style={[styles.aiPitchBox, { padding: scale(10), marginBottom: scale(10) }]}>
                  <View style={styles.rowAlign}>
                    <MaterialCommunityIcons name="sparkles" size={scale(14)} color="#00E5FF" style={{ marginRight: scale(4) }} />
                    <Text style={[styles.aiPitchHeader, { fontSize: scale(11) }]}>AI Suggested Counter-Pitch</Text>
                  </View>
                  <Text style={[styles.aiPitchBody, { fontSize: scale(10), marginTop: scale(4) }]}>
                    Reframe on ROI: Acme saves ~$88k/yr in ops time. Offer phased rollout + quarterly billing to ease finance.
                  </Text>
                </View>

                <TouchableOpacity style={[styles.primaryCyanBtn, { paddingVertical: scale(10) }]}>
                  <Ionicons name="bookmark-outline" size={scale(14)} color="#090D16" style={{ marginRight: scale(6) }} />
                  <Text style={[styles.primaryBtnText, { fontSize: scale(11) }]}>View Recommended Response</Text>
                </TouchableOpacity>
              </View>

              {/* Objection Card 2 */}
              <View style={[styles.card, { padding: scale(14) }]}>
                <View style={styles.rowBetween}>
                  <View style={[styles.tag, { paddingHorizontal: scale(6), paddingVertical: scale(2) }]}>
                    <Text style={[styles.tagText, { fontSize: scale(10) }]}>24:41</Text>
                  </View>
                  <Text style={[styles.goldCategoryText, { fontSize: scale(11) }]}>Timing / Implementation</Text>
                  <View style={styles.rowAlign}>
                    <Text style={[styles.handledText, { fontSize: scale(10), marginRight: scale(2) }]}>Handled</Text>
                    <Ionicons name="checkmark" size={scale(12)} color="#10B981" />
                  </View>
                </View>

                <Text style={[styles.quoteText, { fontSize: scale(12), marginVertical: scale(10) }]}>
                  "Can we even onboard before Q4 close? Team is maxed."
                </Text>

                {/* Audio Track */}
                <View style={[styles.audioBox, { padding: scale(10) }]}>
                  <View style={styles.rowBetween}>
                    <Ionicons name="play" size={scale(16)} color="#FFFFFF" />
                    <View style={[styles.progressBar, { flex: 1, marginHorizontal: scale(10), height: scale(3) }]}>
                      <View style={[styles.progressFill, { width: '60%', backgroundColor: '#10B981' }]} />
                    </View>
                    <Text style={[styles.subText, { fontSize: scale(10) }]}>0:12</Text>
                  </View>
                </View>
              </View>
            </View>
          )}

          {/* TAB 3: FOLLOW-UP EMAIL */}
          {activeTab === 'followUp' && (
            <View style={[styles.card, { padding: scale(14) }]}>
              <View style={[styles.rowBetween, { marginBottom: scale(10) }]}>
                <View style={styles.rowAlign}>
                  <Ionicons name="mail-outline" size={scale(16)} color="#00E5FF" style={{ marginRight: scale(6) }} />
                  <Text style={[styles.sectionTitle, { fontSize: scale(13) }]}>CRM Follow-Up Email</Text>
                </View>
                <View style={[styles.aiDraftedTag, { paddingHorizontal: scale(8), paddingVertical: scale(3) }]}>
                  <MaterialCommunityIcons name="sparkles" size={scale(12)} color="#10B981" style={{ marginRight: scale(4) }} />
                  <Text style={[styles.aiDraftedText, { fontSize: scale(10) }]}>AI Drafted</Text>
                </View>
              </View>

              {/* Draft Container */}
              <View style={[styles.emailDraftBox, { padding: scale(12), marginBottom: scale(12) }]}>
                <View style={styles.rowBetween}>
                  <Text style={[styles.subText, { fontSize: scale(10) }]}>To: sarah.j@acmecorp.com</Text>
                  <Feather name="edit-2" size={scale(12)} color="#94A3B8" />
                </View>
                <Text style={[styles.emailSubject, { fontSize: scale(11), marginVertical: scale(6) }]}>
                  Subject: Next steps — Acme renewal + revised pricing
                </Text>
                <Text style={[styles.emailBody, { fontSize: scale(10), lineHeight: scale(15) }]}>
                  Hi Sarah — great call today. As promised: revised pricing by Friday, security packet attached, and a technical demo slot for your CTO on Monday. Recap + ROI sheet inside. Excited to get this over the line before Q4.
                </Text>

                <View style={[styles.rowAlign, { flexWrap: 'wrap', marginTop: scale(10) }]}>
                  <View style={[styles.hashTag, { paddingHorizontal: scale(6), paddingVertical: scale(2), marginRight: scale(6) }]}>
                    <Text style={[styles.hashTagText, { fontSize: scale(9) }]}>#pricing</Text>
                  </View>
                  <View style={[styles.hashTag, { paddingHorizontal: scale(6), paddingVertical: scale(2), marginRight: scale(6) }]}>
                    <Text style={[styles.hashTagText, { fontSize: scale(9) }]}>#demo-Mon</Text>
                  </View>
                  <View style={[styles.hashTagGold, { paddingHorizontal: scale(6), paddingVertical: scale(2) }]}>
                    <Text style={[styles.hashTagGoldText, { fontSize: scale(9) }]}>+3 highlights</Text>
                  </View>
                </View>
              </View>

              {/* Sync Integrations */}
              <View style={[styles.rowBetween, { marginBottom: scale(12) }]}>
                <TouchableOpacity style={[styles.syncBtn, { width: '48%', paddingVertical: scale(8) }]}>
                  <FontAwesome5 name="hubspot" size={scale(12)} color="#F59E0B" style={{ marginRight: scale(6) }} />
                  <Text style={[styles.syncBtnText, { fontSize: scale(11) }]}>HubSpot ✓</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.syncBtn, { width: '48%', paddingVertical: scale(8) }]}>
                  <Ionicons name="cloud-outline" size={scale(12)} color="#00E5FF" style={{ marginRight: scale(6) }} />
                  <Text style={[styles.syncBtnText, { fontSize: scale(11) }]}>Salesforce</Text>
                </TouchableOpacity>
              </View>

              {/* Submit Action */}
              <TouchableOpacity style={[styles.primaryCyanBtn, { paddingVertical: scale(12) }]}>
                <Ionicons name="paper-plane-outline" size={scale(14)} color="#090D16" style={{ marginRight: scale(6) }} />
                <Text style={[styles.primaryBtnText, { fontSize: scale(12) }]}>Push to CRM & Send Email</Text>
              </TouchableOpacity>

              <Text style={[styles.centerSubText, { fontSize: scale(10), marginTop: scale(8) }]}>
                Logs call, 5 tasks + email to HubSpot instantly
              </Text>
            </View>
          )}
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 20,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  chipText: {
    color: '#E2E8F0',
    fontWeight: '500',
  },
  avatarCircle: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  recBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  badgeOutline: {
    borderWidth: 1,
    borderColor: '#00E5FF',
    borderRadius: 4,
  },
  badgeText: {
    color: '#00E5FF',
    fontWeight: '600',
  },
  recTimeText: {
    color: '#94A3B8',
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  companyAvatar: {
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarLetter: {
    color: '#00E5FF',
    fontWeight: '700',
  },
  dealTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  subText: {
    color: '#94A3B8',
  },
  liveTag: {
    backgroundColor: '#00E5FF',
    borderRadius: 4,
  },
  liveTagText: {
    color: '#090D16',
    fontWeight: '800',
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 6,
  },
  tagText: {
    color: '#94A3B8',
    fontWeight: '500',
  },
  aiSummaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 229, 255, 0.05)',
    padding: 8,
    borderRadius: 8,
  },
  aiSummaryText: {
    color: '#CBD5E1',
    flex: 1,
  },
  metricBox: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
    alignItems: 'center',
  },
  metricLabel: {
    color: '#94A3B8',
  },
  metricValue: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  metricSub: {
    color: '#64748B',
    fontWeight: '400',
  },
  progressBar: {
    width: '100%',
    backgroundColor: '#1E293B',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#00E5FF',
  },
  statusPill: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusPillText: {
    color: '#10B981',
    fontWeight: '600',
  },
  barGraphicRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
  },
  graphicBar: {
    width: 6,
    borderRadius: 2,
  },
  sentimentText: {
    color: '#10B981',
    fontWeight: '600',
  },
  alertIconBox: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    padding: 3,
    borderRadius: 4,
  },
  checkIconBox: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    padding: 3,
    borderRadius: 4,
  },
  flaggedBadge: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  flaggedBadgeText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  subTabContainer: {
    flexDirection: 'row',
    backgroundColor: '#0F172A',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  subTab: {
    flex: 1,
    alignItems: 'center',
    borderRadius: 8,
  },
  subTabActive: {
    backgroundColor: '#00E5FF',
  },
  subTabText: {
    color: '#94A3B8',
    fontWeight: '600',
  },
  subTabTextActive: {
    color: '#090D16',
    fontWeight: '700',
  },
  badgeCount: {
    backgroundColor: '#1E293B',
    color: '#00E5FF',
    fontWeight: '700',
  },
  badgeCountRed: {
    color: '#EF4444',
    fontWeight: '700',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  doneBadge: {
    backgroundColor: '#78350F',
    borderRadius: 6,
  },
  doneBadgeText: {
    color: '#F59E0B',
    fontWeight: '700',
  },
  checkItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  checkItemTitle: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  checkItemDoneText: {
    textDecorationLine: 'line-through',
    color: '#64748B',
  },
  priorityBadge: {
    borderRadius: 4,
  },
  priorityText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  addItemBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1E293B',
    borderRadius: 8,
    borderStyle: 'dashed',
  },
  addItemBtnText: {
    color: '#00E5FF',
    fontWeight: '600',
  },
  objectionBorder: {
    borderColor: '#7F1D1D',
  },
  redBadge: {
    backgroundColor: '#EF4444',
    borderRadius: 4,
  },
  redBadgeText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  objectionCategory: {
    color: '#EF4444',
    fontWeight: '600',
  },
  quoteText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontStyle: 'italic',
  },
  audioBox: {
    backgroundColor: '#1E293B',
    borderRadius: 8,
  },
  playBtn: {
    backgroundColor: 'rgba(0, 229, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiPitchBox: {
    backgroundColor: 'rgba(0, 229, 255, 0.05)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#00E5FF',
  },
  aiPitchHeader: {
    color: '#00E5FF',
    fontWeight: '700',
  },
  aiPitchBody: {
    color: '#CBD5E1',
  },
  primaryCyanBtn: {
    flexDirection: 'row',
    backgroundColor: '#00E5FF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#090D16',
    fontWeight: '700',
  },
  goldCategoryText: {
    color: '#F59E0B',
    fontWeight: '600',
  },
  handledText: {
    color: '#10B981',
    fontWeight: '600',
  },
  aiDraftedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderRadius: 6,
  },
  aiDraftedText: {
    color: '#10B981',
    fontWeight: '700',
  },
  emailDraftBox: {
    backgroundColor: '#1E293B',
    borderRadius: 8,
  },
  emailSubject: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  emailBody: {
    color: '#CBD5E1',
  },
  hashTag: {
    backgroundColor: 'rgba(0, 229, 255, 0.1)',
    borderRadius: 4,
  },
  hashTagText: {
    color: '#00E5FF',
    fontWeight: '600',
  },
  hashTagGold: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderRadius: 4,
  },
  hashTagGoldText: {
    color: '#F59E0B',
    fontWeight: '600',
  },
  syncBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 8,
  },
  syncBtnText: {
    color: '#E2E8F0',
    fontWeight: '600',
  },
  centerSubText: {
    color: '#64748B',
    textAlign: 'center',
  },
});
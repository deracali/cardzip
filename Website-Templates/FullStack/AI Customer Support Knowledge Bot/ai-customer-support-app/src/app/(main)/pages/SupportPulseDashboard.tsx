import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  useWindowDimensions,
  StatusBar,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, Feather, Octicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function SupportPulseDashboard() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  // Dynamic scaling helpers base 375x812 design
  const scale = (size: number) => (width / 375) * size;
  const verticalScale = (size: number) => (height / 812) * size;

  const [activeTab, setActiveTab] = useState<'resolved' | 'review' | 'human'>('review');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0E14" />

      {/* Main Scrollable Dashboard */}
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingHorizontal: scale(16), paddingBottom: verticalScale(100) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={[styles.avatar, { width: scale(42), height: scale(42) }]}>
              <Text style={[styles.avatarText, { fontSize: scale(18) }]}>S</Text>
            </View>
            <View style={styles.headerTitleContainer}>
              <Text style={[styles.appTitle, { fontSize: scale(16) }]}>SupportPulse AI</Text>
              <View style={styles.headerSubRow}>
                <View style={styles.greenDot} />
                <Text style={[styles.appSubtitle, { fontSize: scale(11) }]}>
                  Zendesk & Intercom Connected • Live
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.headerRight}>
            <View style={styles.resolvedBadge}>
              <Text style={[styles.resolvedBadgeText, { fontSize: scale(10) }]}>
                70% Auto-Resolved
              </Text>
            </View>
            <View style={styles.mkLeadBadge}>
              <Text style={[styles.mkLeadText, { fontSize: scale(10) }]}>MK Lead</Text>
            </View>
          </View>
        </View>

        {/* Top Metric Cards Grid */}
        <View style={styles.metricsGrid}>
          {/* Active Queue Card */}
          <View style={[styles.metricCard, { padding: scale(12) }]}>
            <View style={styles.metricLabelRow}>
              <View style={[styles.dotIndicator, { backgroundColor: '#818CF8' }]} />
              <Text style={[styles.metricLabel, { fontSize: scale(11) }]}>Active Queue</Text>
            </View>
            <Text style={[styles.metricValue, { fontSize: scale(22) }]}>18</Text>
            <Text style={[styles.metricSubtext, { color: '#818CF8', fontSize: scale(11) }]}>
              +3 vs hour
            </Text>
          </View>

          {/* Automated Today Card */}
          <View style={[styles.metricCard, { padding: scale(12) }]}>
            <View style={styles.metricLabelRow}>
              <View style={[styles.dotIndicator, { backgroundColor: '#10B981' }]} />
              <Text style={[styles.metricLabel, { fontSize: scale(11) }]}>Automated Today</Text>
            </View>
            <Text style={[styles.metricValue, { fontSize: scale(22) }]}>142</Text>
            <Text style={[styles.metricSubtext, { color: '#10B981', fontSize: scale(11) }]}>
              Mint pace
            </Text>
          </View>

          {/* Avg Resolution Card */}
          <View style={[styles.metricCard, { padding: scale(12) }]}>
            <View style={styles.metricLabelRow}>
              <View style={[styles.dotIndicator, { backgroundColor: '#F59E0B' }]} />
              <Text style={[styles.metricLabel, { fontSize: scale(11) }]}>Avg Resolution</Text>
            </View>
            <Text style={[styles.metricValue, { fontSize: scale(22) }]}>42s</Text>
            <Text style={[styles.metricSubtext, { color: '#F59E0B', fontSize: scale(11) }]}>
              ~11x faster
            </Text>
          </View>
        </View>

        {/* Live Audio Waveform Visualizer Bar */}
        <View style={[styles.waveformCard, { padding: scale(12) }]}>
          <View style={styles.waveformIconBadge}>
            <MaterialCommunityIcons name="sine-wave" size={scale(18)} color="#818CF8" />
          </View>
          <View style={styles.waveformBars}>
            {[40, 60, 30, 70, 80, 50, 90, 100, 40, 60, 80, 70, 90, 50, 60, 80, 100, 40].map(
              (heightPercent, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.waveBar,
                    {
                      height: `${heightPercent}%`,
                      backgroundColor:
                        idx === 7 || idx === 8
                          ? '#10B981'
                          : idx === 17
                          ? '#EC4899'
                          : '#4338CA',
                    },
                  ]}
                />
              )
            )}
          </View>
          <View style={styles.liveBadgeContainer}>
            <Text style={[styles.liveText, { fontSize: scale(12) }]}>Live</Text>
            <Text style={[styles.liveSubtext, { fontSize: scale(9) }]}>18/min</Text>
          </View>
        </View>

        {/* Filter Navigation Tabs */}
        <View style={styles.filterTabs}>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'resolved' && styles.activeTabButton]}
            onPress={() => setActiveTab('resolved')}
          >
            <Text style={[styles.tabText, { fontSize: scale(12) }]}>Auto-Resolved</Text>
            <View style={styles.tabCounterGreen}>
              <Text style={styles.tabCounterText}>142</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'review' && styles.activeTabButton]}
            onPress={() => setActiveTab('review')}
          >
            <Text style={[styles.tabText, styles.activeTabText, { fontSize: scale(12) }]}>
              Needs Review
            </Text>
            <View style={styles.tabCounterAmber}>
              <Text style={styles.tabCounterText}>5</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'human' && styles.activeTabButton]}
            onPress={() => setActiveTab('human')}
          >
            <Text style={[styles.tabText, { fontSize: scale(12) }]}>Human</Text>
          </TouchableOpacity>
        </View>

        {/* List Header Filter */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { fontSize: scale(15) }]}>Needs Review</Text>
          <TouchableOpacity style={styles.sortButton}>
            <Text style={[styles.sortText, { fontSize: scale(12) }]}>Oldest first</Text>
            <Ionicons name="chevron-down" size={scale(14)} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        {/* Ticket 1: Order Refund Status */}
        <View style={styles.ticketCard}>
          <View style={styles.ticketTopRow}>
            <View style={[styles.ticketAvatar, { backgroundColor: '#3730A3' }]}>
              <Text style={styles.ticketAvatarText}>MC</Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.ticketTitleRow}>
                <Text style={[styles.ticketTitle, { fontSize: scale(14) }]}>
                  Order #4821 Refund Status
                </Text>
                <Feather name="more-horizontal" size={scale(16)} color="#6B7280" />
              </View>
              <View style={styles.ticketMetaRow}>
                <View style={styles.platformBadge}>
                  <Text style={styles.platformBadgeText}>Zendesk</Text>
                </View>
                <Text style={styles.metaText}>• Maya Chen • ma...</Text>
                <Text style={styles.metaText}>• 2m ago</Text>
              </View>
            </View>
          </View>

          {/* User Message Box */}
          <View style={styles.userQuoteBox}>
            <Ionicons name="chatbox-outline" size={scale(14)} color="#818CF8" />
            <Text style={[styles.userQuoteText, { fontSize: scale(12) }]}>
              "Hi, I still haven't received my refund for the jacket I returned last week..."
            </Text>
          </View>

          {/* AI Resolution Area */}
          <View style={styles.aiResolutionBox}>
            <View style={styles.aiHeaderRow}>
              <View style={styles.aiBadgeLeft}>
                <Ionicons name="sparkles-sharp" size={scale(13)} color="#818CF8" />
                <Text style={styles.aiBadgeText}>AI RESOLUTION</Text>
              </View>
              <View style={styles.needsApprovalBadge}>
                <Text style={styles.needsApprovalText}>Needs approval</Text>
              </View>
            </View>

            <Text style={[styles.aiDescription, { fontSize: scale(12) }]}>
              Bot identified valid return window and auto-generated return shipping label.
            </Text>

            <View style={styles.aiTagsRow}>
              <View style={styles.matchBadgeBlue}>
                <MaterialCommunityIcons name="radar" size={scale(12)} color="#818CF8" />
                <Text style={styles.matchBadgeTextBlue}>95% Match • Standard Policy</Text>
              </View>
            </View>
            <Text style={styles.kbReferenceText}>KB • Returns v1.2</Text>
          </View>

          {/* Action Buttons */}
          <TouchableOpacity style={styles.primaryApproveButton}>
            <Ionicons name="checkmark" size={scale(16)} color="#FFFFFF" />
            <Text style={styles.primaryApproveText}>Approve AI Action</Text>
          </TouchableOpacity>

          <View style={styles.ticketFooterActions}>
            <TouchableOpacity style={styles.secondaryActionButton}>
              <Octicons name="person" size={scale(12)} color="#9CA3AF" />
              <Text style={styles.secondaryActionText}>Take Over Chat</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryActionButton}>
              <MaterialCommunityIcons name="routes" size={scale(12)} color="#9CA3AF" />
              <Text style={styles.secondaryActionText}>Re-route</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Ticket 2: Cancel Pro Plan (High Priority) */}
        <View style={[styles.ticketCard, { borderColor: '#831843' }]}>
          <View style={styles.ticketTopRow}>
            <View style={[styles.ticketAvatar, { backgroundColor: '#831843' }]}>
              <Text style={styles.ticketAvatarText}>DC</Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.ticketTitleRow}>
                <Text style={[styles.ticketTitle, { fontSize: scale(14) }]}>
                  Cancel Pro Plan — Urgent
                </Text>
                <View style={styles.pinkDot} />
                <Feather name="more-horizontal" size={scale(16)} color="#6B7280" />
              </View>
              <View style={styles.ticketMetaRow}>
                <View style={[styles.platformBadge, { backgroundColor: '#311B92' }]}>
                  <Text style={[styles.platformBadgeText, { color: '#818CF8' }]}>Intercom</Text>
                </View>
                <Text style={styles.metaText}>• Darius Cole • Vi...</Text>
                <Text style={styles.metaText}>• 6m ago</Text>
              </View>
            </View>
          </View>

          <View style={styles.userQuoteBox}>
            <MaterialCommunityIcons name="fire" size={scale(14)} color="#EC4899" />
            <Text style={[styles.userQuoteText, { fontSize: scale(12) }]}>
              "This is the THIRD time I'm asking. Cancel my Pro plan NOW or I charge back."
            </Text>
          </View>

          <View style={styles.aiResolutionBox}>
            <View style={styles.aiHeaderRow}>
              <View style={styles.aiBadgeLeft}>
                <Ionicons name="sparkles-sharp" size={scale(13)} color="#818CF8" />
                <Text style={styles.aiBadgeText}>AI RESOLUTION</Text>
              </View>
              <View style={styles.highPriorityBadge}>
                <Text style={styles.highPriorityText}>High priority</Text>
              </View>
            </View>

            <Text style={[styles.aiDescription, { fontSize: scale(12) }]}>
              VIP customer is angry after 3 contacts — bot drafted apology + retention offer, needs human now.
            </Text>

            <View style={styles.aiTagsRow}>
              <View style={styles.matchBadgePink}>
                <MaterialCommunityIcons name="fire" size={scale(12)} color="#EC4899" />
                <Text style={styles.matchBadgeTextPink}>68% Match • Escalate</Text>
              </View>
            </View>
            <Text style={styles.kbReferenceText}>KB • Returns v4.2</Text>
          </View>

          <View style={styles.ticketFooterActions}>
            <TouchableOpacity style={styles.pinkActionButton}>
              <MaterialCommunityIcons name="account-group" size={scale(14)} color="#FFFFFF" />
              <Text style={styles.pinkActionText}>Join Escalation</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.darkActionButton}>
              <Ionicons name="eye-outline" size={scale(14)} color="#FFFFFF" />
              <Text style={styles.darkActionText}>Review Transcript</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Ticket 3: Double Charge (Auto-resolved) */}
        <View style={styles.ticketCard}>
          <View style={styles.ticketTopRow}>
            <View style={[styles.ticketAvatar, { backgroundColor: '#064E3B' }]}>
              <Text style={[styles.ticketAvatarText, { color: '#10B981' }]}>LO</Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.ticketTitleRow}>
                <Text style={[styles.ticketTitle, { fontSize: scale(14) }]}>
                  Double Charge on Pro Invoice
                </Text>
                <Feather name="more-horizontal" size={scale(16)} color="#6B7280" />
              </View>
              <View style={styles.ticketMetaRow}>
                <View style={styles.platformBadge}>
                  <Text style={styles.platformBadgeText}>Zendesk</Text>
                </View>
                <Text style={styles.metaText}>• Lana Ortiz • len...</Text>
                <Text style={styles.metaText}>• 14m ago</Text>
              </View>
            </View>
          </View>

          <View style={styles.userQuoteBox}>
            <Ionicons name="checkmark-circle-outline" size={scale(14)} color="#10B981" />
            <Text style={[styles.userQuoteText, { fontSize: scale(12) }]}>
              "My Pro invoice charged me twice this month — can you fix this quickly?"
            </Text>
          </View>

          <View style={styles.aiResolutionBox}>
            <View style={styles.aiHeaderRow}>
              <View style={styles.aiBadgeLeft}>
                <Ionicons name="sparkles-sharp" size={scale(13)} color="#818CF8" />
                <Text style={styles.aiBadgeText}>AI RESOLUTION</Text>
              </View>
              <View style={styles.autoResolvedBadge}>
                <Text style={styles.autoResolvedText}>Auto-resolved</Text>
              </View>
            </View>

            <Text style={[styles.aiDescription, { fontSize: scale(12) }]}>
              Duplicate $49 charge detected — bot issued reversal and sent confirmation email.
            </Text>

            <View style={styles.aiTagsRow}>
              <View style={styles.matchBadgeGreen}>
                <Ionicons name="checkmark-circle" size={scale(12)} color="#10B981" />
                <Text style={styles.matchBadgeTextGreen}>99% Match • Auto-fixed</Text>
              </View>
            </View>
            <Text style={styles.kbReferenceText}>KB • Returns v4.2</Text>
          </View>

          <View style={styles.resolvedStatusBanner}>
            <View style={styles.resolvedStatusLeft}>
              <Ionicons name="checkmark-circle-outline" size={scale(14)} color="#10B981" />
              <Text style={styles.resolvedStatusText}>Label sent • Refund queued</Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.undoText}>Undo</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* KB Suggestion Card */}
        <View style={styles.kbSuggestionCard}>
          <View style={styles.kbIconBadge}>
            <Ionicons name="key-outline" size={scale(16)} color="#F59E0B" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.kbTitle, { fontSize: scale(13) }]}>
              Suggested: update Returns KB
            </Text>
            <Text style={[styles.kbSubtitle, { fontSize: scale(11) }]}>
              12 refund tickets this week cite unclear 30-day window wording.
            </Text>
            <View style={styles.kbActionRow}>
              <TouchableOpacity style={styles.editArticleBtn}>
                <Text style={styles.editArticleText}>Edit article</Text>
              </TouchableOpacity>
              <TouchableOpacity>
                <Text style={styles.dismissText}>Dismiss</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Floating Bottom Navigation Bar */}
    {/* Fixed Bottom Navigation Bar */}
      <View style={[styles.bottomBar, { paddingHorizontal: scale(14), paddingBottom: Math.max(insets.bottom, 16) + 8, }]}>
        {/* Search Bar Row */}
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={scale(15)} color="#6B7280" />
          <TextInput
            placeholder="Search tickets, knowledge base, or emails..."
            placeholderTextColor="#6B7280"
            style={[styles.searchInput, { fontSize: scale(11) }]}
          />
          <MaterialCommunityIcons name="tune-vertical" size={scale(15)} color="#6B7280" />
        </View>

        {/* Navigation & Status Row */}
        <View style={styles.bottomNavRow}>
          {/* Left Side: Navigation Icons Grouped Together */}
          <View style={styles.leftNavGroup}>
            <TouchableOpacity style={styles.navIconBtn}>
              <MaterialCommunityIcons name="chat-outline" size={scale(18)} color="#FFFFFF" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.navIconBtn}>
              <Ionicons name="book-outline" size={scale(18)} color="#6B7280" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.navIconBtn}>
              <Ionicons name="bar-chart-outline" size={scale(18)} color="#6B7280" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.navIconBtn}>
              <View style={{ position: 'relative' }}>
                <Ionicons name="notifications-outline" size={scale(18)} color="#6B7280" />
                <View style={styles.notificationBadge}>
                  <Text style={styles.notificationBadgeText}>3</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>

          {/* Right Side: Bot Status */}
          <View style={styles.botOnlineBadge}>
            <View style={styles.greenDotSmall} />
            <Text style={styles.botOnlineText}>Bot online</Text>
          </View>
        </View>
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
    paddingTop: 16,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    backgroundColor: '#6366F1',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  headerTitleContainer: {},
  appTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  headerSubRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
  },
  appSubtitle: {
    color: '#9CA3AF',
  },
  headerRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  resolvedBadge: {
    backgroundColor: '#064E3B',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  resolvedBadgeText: {
    color: '#34D399',
    fontWeight: '600',
  },
  mkLeadBadge: {
    backgroundColor: '#1E1B4B',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  mkLeadText: {
    color: '#818CF8',
    fontWeight: '700',
  },

  /* Metric Cards */
  metricsGrid: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#131722',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  metricLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  dotIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  metricLabel: {
    color: '#9CA3AF',
  },
  metricValue: {
    color: '#FFFFFF',
    fontWeight: '800',
    marginVertical: 2,
  },
  metricSubtext: {
    fontWeight: '600',
  },

  /* Live Waveform Audio */
  waveformCard: {
    backgroundColor: '#131722',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  waveformIconBadge: {
    backgroundColor: '#1E1B4B',
    padding: 8,
    borderRadius: 8,
  },
  waveformBars: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 24,
    gap: 3,
  },
  waveBar: {
    width: 3,
    borderRadius: 2,
  },
  liveBadgeContainer: {
    alignItems: 'flex-end',
  },
  liveText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  liveSubtext: {
    color: '#9CA3AF',
  },

  /* Filter Tabs */
  filterTabs: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  tabButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#131722',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    gap: 6,
  },
  activeTabButton: {
    borderWidth: 1,
    borderColor: '#F59E0B',
  },
  tabText: {
    color: '#9CA3AF',
  },
  activeTabText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  tabCounterGreen: {
    backgroundColor: '#064E3B',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 10,
  },
  tabCounterAmber: {
    backgroundColor: '#78350F',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 10,
  },
  tabCounterText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },

  /* Section Title */
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sortText: {
    color: '#9CA3AF',
  },

  /* Cards / Tickets */
  ticketCard: {
    backgroundColor: '#131722',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1F2937',
    marginBottom: 16,
  },
  ticketTopRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  ticketAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ticketAvatarText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  ticketTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ticketTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  pinkDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EC4899',
  },
  ticketMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  platformBadge: {
    backgroundColor: '#1E1B4B',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  platformBadgeText: {
    color: '#818CF8',
    fontSize: 10,
    fontWeight: '600',
  },
  metaText: {
    color: '#6B7280',
    fontSize: 11,
  },

  userQuoteBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#0B0E14',
    padding: 10,
    borderRadius: 10,
    gap: 8,
    marginBottom: 12,
  },
  userQuoteText: {
    color: '#D1D5DB',
    flex: 1,
    lineHeight: 16,
  },

  aiResolutionBox: {
    backgroundColor: '#0B0E14',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E1B4B',
    marginBottom: 12,
  },
  aiHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  aiBadgeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  aiBadgeText: {
    color: '#818CF8',
    fontSize: 10,
    fontWeight: '800',
  },
  needsApprovalBadge: {
    backgroundColor: '#78350F',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  needsApprovalText: {
    color: '#F59E0B',
    fontSize: 10,
    fontWeight: '600',
  },
  highPriorityBadge: {
    backgroundColor: '#831843',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  highPriorityText: {
    color: '#F43F5E',
    fontSize: 10,
    fontWeight: '600',
  },
  autoResolvedBadge: {
    backgroundColor: '#064E3B',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  autoResolvedText: {
    color: '#34D399',
    fontSize: 10,
    fontWeight: '600',
  },
  aiDescription: {
    color: '#E5E7EB',
    lineHeight: 16,
    marginBottom: 8,
  },
  aiTagsRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  matchBadgeBlue: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1B4B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  matchBadgeTextBlue: {
    color: '#818CF8',
    fontSize: 10,
    fontWeight: '600',
  },
  matchBadgePink: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#831843',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  matchBadgeTextPink: {
    color: '#EC4899',
    fontSize: 10,
    fontWeight: '600',
  },
  matchBadgeGreen: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#064E3B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  matchBadgeTextGreen: {
    color: '#34D399',
    fontSize: 10,
    fontWeight: '600',
  },
  kbReferenceText: {
    color: '#6B7280',
    fontSize: 10,
    marginTop: 4,
  },

  primaryApproveButton: {
    backgroundColor: '#6366F1',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    gap: 6,
    marginBottom: 8,
  },
  primaryApproveText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  ticketFooterActions: {
    flexDirection: 'row',
    gap: 8,
  },
  secondaryActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E293B',
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  secondaryActionText: {
    color: '#9CA3AF',
    fontSize: 11,
    fontWeight: '600',
  },
  pinkActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EC4899',
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  pinkActionText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  darkActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E293B',
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  darkActionText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },

  resolvedStatusBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#064E3B',
    padding: 10,
    borderRadius: 8,
  },
  resolvedStatusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  resolvedStatusText: {
    color: '#34D399',
    fontSize: 11,
    fontWeight: '600',
  },
  undoText: {
    color: '#A7F3D0',
    fontSize: 11,
    fontWeight: '700',
  },

  /* KB Suggestion */
  kbSuggestionCard: {
    flexDirection: 'row',
    backgroundColor: '#131722',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
    gap: 10,
  },
  kbIconBadge: {
    backgroundColor: '#78350F',
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  kbTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  kbSubtitle: {
    color: '#9CA3AF',
    marginTop: 2,
    marginBottom: 8,
  },
  kbActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  editArticleBtn: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  editArticleText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  dismissText: {
    color: '#6B7280',
    fontSize: 11,
  },

/* Fixed Bottom Bar */
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#0B0E14',
    borderTopWidth: 1,
    borderTopColor: '#1F2937',
    paddingTop: 8,
    paddingBottom: 12,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#131722',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 8,
    borderWidth: 1,
    borderColor: '#1F2937',
    marginBottom: 8,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    paddingVertical: 0,
  },
  bottomNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftNavGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12, // Keeps icons tightly positioned together on the left
  },
  navIconBtn: {
    padding: 2,
  },
  notificationBadge: {
    position: 'absolute',
    top: -2,
    right: -4,
    backgroundColor: '#EC4899',
    borderRadius: 8,
    minWidth: 13,
    height: 13,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  notificationBadgeText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '800',
  },
  botOnlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  greenDotSmall: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
  },
  botOnlineText: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '600',
  },
});
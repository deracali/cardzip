import React, { FC } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  SafeAreaView,
  StatusBar,
  Platform,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useRouter } from 'expo-router';

// Get screen dimensions for dynamic responsive scaling
const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Responsive helper function (scales size based on base design width 375)
const scale = (size: number): number => (SCREEN_WIDTH / 375) * size;

export const OnboardingChatScreen: FC = () => {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0D17" />
      <View style={styles.container}>
        
        {/* SCROLLABLE MAIN CONTENT */}
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 1. HEADER SECTION */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>A</Text>
              </View>
              <View>
                <Text style={styles.headerTitle}>Acme Corp</Text>
                <Text style={styles.headerSubtitle}>OnboardPulse AI</Text>
              </View>
            </View>
            
            <View style={styles.headerRight}>
              <View style={styles.badgeSynced}>
                <View style={[styles.dot, { backgroundColor: '#10B981' }]} />
                <Text style={styles.badgeSyncedText}>142 Docs Synced</Text>
              </View>
              <TouchableOpacity style={styles.iconCircle} activeOpacity={0.7}>
                <Text style={{ color: '#8E95A5', fontSize: scale(12) }}>◐</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 2. ONBOARDING PROGRESS BANNER */}
       <TouchableOpacity 
  style={styles.progressCard}
  onPress={() => router.push('/(main)/pages/onboardingTasksScreen' as any)}
  activeOpacity={0.8}
>
  <View style={styles.userAvatar}>
    <Text style={styles.userAvatarText}>MJ</Text>
  </View>
  <View style={styles.progressRight}>
    <View style={styles.progressHeaderRow}>
      <Text style={styles.progressTitle}>Day 3 • 60% Onboarded</Text>
      <Text style={styles.progressPercent}>60%</Text>
    </View>
    {/* Progress Bar */}
    <View style={styles.progressBarTrack}>
      <View style={[styles.progressBarFill, { width: '60%' }]} />
    </View>
    <Text style={styles.progressSubtitle}>4 tasks left in Sales Foundations</Text>
  </View>
</TouchableOpacity>

          {/* 3. CATEGORY TAGS */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tagsContainer}>
            <View style={styles.tagItem}>
              <View style={[styles.dot, { backgroundColor: '#6366F1' }]} />
              <Text style={styles.tagText}>Google Docs</Text>
            </View>
            <View style={styles.tagItem}>
              <View style={[styles.dot, { backgroundColor: '#10B981' }]} />
              <Text style={styles.tagText}>PDFs</Text>
            </View>
            <View style={styles.tagItem}>
              <View style={[styles.dot, { backgroundColor: '#EC4899' }]} />
              <Text style={styles.tagText}>Loom Transcripts</Text>
            </View>
            <View style={[styles.tagItem, styles.tagItemMore]}>
              <Text style={styles.tagTextMore}>+2</Text>
            </View>
          </ScrollView>

          {/* 4. QUICK QUESTIONS */}
          <View style={styles.quickQuestionsHeader}>
            <Text style={styles.quickQuestionsTitle}>QUICK QUESTIONS</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScrollView}>
            <TouchableOpacity style={styles.chipUnselected} activeOpacity={0.7}>
              <Text style={styles.chipIcon}>▢</Text>
              <Text style={styles.chipTextUnselected}>Request time off?</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.chipSelected} activeOpacity={0.7}>
              <Text style={styles.chipIconSelected}>⇄</Text>
              <Text style={styles.chipTextSelected}>Refund policy?</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.chipUnselected} activeOpacity={0.7}>
              <Text style={styles.chipIcon}>◇</Text>
              <Text style={styles.chipTextUnselected}>+ 4</Text>
            </TouchableOpacity>
          </ScrollView>

          {/* DATE DIVIDER */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Today</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* 5. USER CHAT BUBBLE */}
          <View style={styles.userBubbleContainer}>
            <View style={styles.userBubble}>
              <Text style={styles.userBubbleText}>What is our enterprise refund policy?</Text>
              <Text style={styles.userBubbleTime}>9:41 AM ✓✓</Text>
            </View>
          </View>

          {/* 6. AI RESPONSE CARD */}
          <View style={styles.aiMessageContainer}>
            <View style={styles.aiIconCircle}>
              <Text style={styles.aiIconText}>✦</Text>
            </View>

            <View style={styles.aiCard}>
              {/* Header */}
              <View style={styles.aiHeader}>
                <Text style={styles.aiTitle}>OnboardPulse AI</Text>
                <View style={styles.verifiedBadge}>
                  <Text style={styles.verifiedText}>✓ Verified SOP</Text>
                </View>
              </View>

              {/* Response Text */}
              <Text style={styles.aiBodyText}>
                Enterprise customers get a 30-day full refund from contract start. After day 30, refunds are pro-rated quarterly. Submit via <Text style={{ fontWeight: 'bold' }}>Finance → Refund Request</Text> with your MSA number.
              </Text>

              {/* Numbered Steps Box */}
              <View style={styles.stepsBox}>
                <View style={styles.stepRow}>
                  <Text style={styles.stepNumber}>1.</Text>
                  <Text style={styles.stepText}>Notify CSM within 5 business days</Text>
                </View>
                <View style={styles.stepRow}>
                  <Text style={styles.stepNumber}>2.</Text>
                  <Text style={styles.stepText}>Attach MSA + invoice in Float</Text>
                </View>
                <View style={styles.stepRow}>
                  <Text style={styles.stepNumber}>3.</Text>
                  <Text style={styles.stepText}>Approval in 48h — Day 3 task</Text>
                </View>
              </View>

              {/* Document Reference Box */}
              <View style={styles.docReferenceBox}>
                <View style={styles.docHeader}>
                  <View style={styles.pdfBadge}>
                    <Text style={styles.pdfBadgeText}>PDF</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.docTitle}>Enterprise_Terms_2026.pdf</Text>
                    <Text style={styles.docMeta}>Pg 14, Sec 3.2 • Refund Schedule</Text>
                  </View>
                  <Text style={styles.docArrow}>›</Text>
                </View>
                
                <View style={styles.matchRow}>
                  <View style={styles.matchBadge}>
                    <Text style={styles.matchBadgeText}>98% Match</Text>
                  </View>
                  <Text style={styles.tapToExpand}>Tap to expand</Text>
                </View>

                {/* Snippet Quote */}
                <View style={styles.quoteBox}>
                  <Text style={styles.quoteText}>
                    "...Enterprise MSA refunds shall be issued in full within thirty (30) days of effective date..."
                  </Text>
                </View>
              </View>

              {/* Loom Video Reference Card */}
              <View style={styles.loomCard}>
                <TouchableOpacity style={styles.playButton} activeOpacity={0.8}>
                  <Text style={styles.playIcon}>▶</Text>
                </TouchableOpacity>
                <View style={{ flex: 1 }}>
                  <Text style={styles.loomTag}>👥 LOOM • 04:12</Text>
                  <Text style={styles.loomTitle}>Q3 Sales SOP Update</Text>
                  <Text style={styles.loomMeta}>Transcript highlight • 92% Match</Text>
                </View>
              </View>

              {/* Card Action Buttons */}
              <View style={styles.actionButtonsRow}>
                <TouchableOpacity style={styles.actionBtn} activeOpacity={0.7}>
                  <Text style={styles.actionBtnText}>Copy</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn} activeOpacity={0.7}>
                  <Text style={styles.actionBtnTextDoc}>Open Doc</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionBtn, styles.actionBtnPrimary]} activeOpacity={0.7}>
                  <Text style={styles.actionBtnPrimaryText}>Ask Follow-up</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* 7. BOTTOM STICKY PANEL */}
        <View style={styles.bottomPanel}>
          {/* Milestone Alert */}
          <View style={styles.milestoneBox}>
            <View style={styles.orangeDot} />
            <Text style={styles.milestoneText}>
              <Text style={{ fontWeight: '700' }}>Milestone:</Text> upload your signed MSA to finish Day 3 onboarding
            </Text>
          </View>

          {/* Input Area */}
          <View style={styles.inputContainer}>
            <TouchableOpacity style={styles.addMediaButton} activeOpacity={0.7}>
              <Text style={styles.addMediaIcon}>+</Text>
            </TouchableOpacity>

            <TextInput
              style={styles.textInput}
              placeholder="Ask about company SOPs..."
              placeholderTextColor="#6B7280"
              multiline
            />

            <TouchableOpacity style={styles.micButton} activeOpacity={0.7}>
              <Text style={{ color: '#9CA3AF', fontSize: scale(14) }}>🎙</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.sendButton} activeOpacity={0.8}>
              <Text style={styles.sendButtonIcon}>✦</Text>
            </TouchableOpacity>
          </View>

          {/* Bottom Footer Info */}
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Grounded in 142 synced docs • Citations included</Text>
            <View style={styles.statusRow}>
              <View style={[styles.dot, { backgroundColor: '#10B981', width: scale(6), height: scale(6) }]} />
              <Text style={styles.statusText}>Online</Text>
            </View>
          </View>
        </View>

      </View>
    </SafeAreaView>
  );
};

export default OnboardingChatScreen;

// Dynamic Strongly-Typed StyleSheet
interface Styles {
  safeArea: ViewStyle;
  container: ViewStyle;
  scrollContent: ViewStyle;
  header: ViewStyle;
  headerLeft: ViewStyle;
  avatarCircle: ViewStyle;
  avatarText: TextStyle;
  headerTitle: TextStyle;
  headerSubtitle: TextStyle;
  headerRight: ViewStyle;
  badgeSynced: ViewStyle;
  badgeSyncedText: TextStyle;
  iconCircle: ViewStyle;
  dot: ViewStyle;
  progressCard: ViewStyle;
  userAvatar: ViewStyle;
  userAvatarText: TextStyle;
  progressRight: ViewStyle;
  progressHeaderRow: ViewStyle;
  progressTitle: TextStyle;
  progressPercent: TextStyle;
  progressBarTrack: ViewStyle;
  progressBarFill: ViewStyle;
  progressSubtitle: TextStyle;
  tagsContainer: ViewStyle;
  tagItem: ViewStyle;
  tagText: TextStyle;
  tagItemMore: ViewStyle;
  tagTextMore: TextStyle;
  quickQuestionsHeader: ViewStyle;
  quickQuestionsTitle: TextStyle;
  seeAllText: TextStyle;
  chipScrollView: ViewStyle;
  chipUnselected: ViewStyle;
  chipIcon: TextStyle;
  chipTextUnselected: TextStyle;
  chipSelected: ViewStyle;
  chipIconSelected: TextStyle;
  chipTextSelected: TextStyle;
  dividerContainer: ViewStyle;
  dividerLine: ViewStyle;
  dividerText: TextStyle;
  userBubbleContainer: ViewStyle;
  userBubble: ViewStyle;
  userBubbleText: TextStyle;
  userBubbleTime: TextStyle;
  aiMessageContainer: ViewStyle;
  aiIconCircle: ViewStyle;
  aiIconText: TextStyle;
  aiCard: ViewStyle;
  aiHeader: ViewStyle;
  aiTitle: TextStyle;
  verifiedBadge: ViewStyle;
  verifiedText: TextStyle;
  aiBodyText: TextStyle;
  stepsBox: ViewStyle;
  stepRow: ViewStyle;
  stepNumber: TextStyle;
  stepText: TextStyle;
  docReferenceBox: ViewStyle;
  docHeader: ViewStyle;
  pdfBadge: ViewStyle;
  pdfBadgeText: TextStyle;
  docTitle: TextStyle;
  docMeta: TextStyle;
  docArrow: TextStyle;
  matchRow: ViewStyle;
  matchBadge: ViewStyle;
  matchBadgeText: TextStyle;
  tapToExpand: TextStyle;
  quoteBox: ViewStyle;
  quoteText: TextStyle;
  loomCard: ViewStyle;
  playButton: ViewStyle;
  playIcon: TextStyle;
  loomTag: TextStyle;
  loomTitle: TextStyle;
  loomMeta: TextStyle;
  actionButtonsRow: ViewStyle;
  actionBtn: ViewStyle;
  actionBtnText: TextStyle;
  actionBtnTextDoc: TextStyle;
  actionBtnPrimary: ViewStyle;
  actionBtnPrimaryText: TextStyle;
  bottomPanel: ViewStyle;
  milestoneBox: ViewStyle;
  orangeDot: ViewStyle;
  milestoneText: TextStyle;
  inputContainer: ViewStyle;
  addMediaButton: ViewStyle;
  addMediaIcon: TextStyle;
  textInput: TextStyle;
  micButton: ViewStyle;
  sendButton: ViewStyle;
  sendButtonIcon: TextStyle;
  footerRow: ViewStyle;
  footerText: TextStyle;
  statusRow: ViewStyle;
  statusText: TextStyle;
}

const styles = StyleSheet.create<Styles>({
  safeArea: {
    flex: 1,
    backgroundColor: '#0B0D17',
  },
  container: {
    flex: 1,
    backgroundColor: '#0B0D17',
  },
  scrollContent: {
    paddingHorizontal: scale(14),
    paddingTop: scale(8),
    paddingBottom: scale(20),
  },

  /* Header */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scale(14),
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(19),
    backgroundColor: '#6366F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scale(10),
  },
  avatarText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: scale(16),
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: scale(15),
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#9CA3AF',
    fontSize: scale(11),
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeSynced: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#16192B',
    paddingHorizontal: scale(10),
    paddingVertical: scale(6),
    borderRadius: scale(20),
    marginRight: scale(8),
    borderWidth: 1,
    borderColor: '#232742',
  },
  badgeSyncedText: {
    color: '#9CA3AF',
    fontSize: scale(11),
    marginLeft: scale(5),
  },
  iconCircle: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: '#16192B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: scale(8),
    height: scale(8),
    borderRadius: scale(4),
  },

  /* Progress Card */
  progressCard: {
    flexDirection: 'row',
    backgroundColor: '#131629',
    borderRadius: scale(14),
    padding: scale(12),
    borderWidth: 1,
    borderColor: '#22263F',
    marginBottom: scale(12),
  },
  userAvatar: {
    width: scale(34),
    height: scale(34),
    borderRadius: scale(17),
    backgroundColor: '#292E49',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scale(10),
  },
  userAvatarText: {
    color: '#FFF',
    fontSize: scale(12),
    fontWeight: 'bold',
  },
  progressRight: {
    flex: 1,
  },
  progressHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: scale(6),
  },
  progressTitle: {
    color: '#FFFFFF',
    fontSize: scale(12),
    fontWeight: '600',
  },
  progressPercent: {
    color: '#F59E0B',
    fontSize: scale(12),
    fontWeight: '700',
  },
  progressBarTrack: {
    height: scale(5),
    backgroundColor: '#222741',
    borderRadius: scale(3),
    marginBottom: scale(6),
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#F59E0B',
    borderRadius: scale(3),
  },
  progressSubtitle: {
    color: '#828A9E',
    fontSize: scale(11),
  },

  /* Category Tags */
  tagsContainer: {
    flexDirection: 'row',
    marginBottom: scale(16),
  },
  tagItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#151829',
    paddingHorizontal: scale(10),
    paddingVertical: scale(6),
    borderRadius: scale(16),
    marginRight: scale(8),
    borderWidth: 1,
    borderColor: '#21253E',
  },
  tagText: {
    color: '#D1D5DB',
    fontSize: scale(11),
    marginLeft: scale(6),
  },
  tagItemMore: {
    paddingHorizontal: scale(10),
  },
  tagTextMore: {
    color: '#6366F1',
    fontSize: scale(11),
    fontWeight: 'bold',
  },

  /* Quick Questions */
  quickQuestionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scale(8),
  },
  quickQuestionsTitle: {
    color: '#6B7280',
    fontSize: scale(10),
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  seeAllText: {
    color: '#6366F1',
    fontSize: scale(11),
  },
  chipScrollView: {
    flexDirection: 'row',
    marginBottom: scale(16),
  },
  chipUnselected: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#151828',
    paddingHorizontal: scale(12),
    paddingVertical: scale(8),
    borderRadius: scale(12),
    marginRight: scale(8),
    borderWidth: 1,
    borderColor: '#232742',
  },
  chipIcon: {
    color: '#9CA3AF',
    marginRight: scale(6),
    fontSize: scale(12),
  },
  chipTextUnselected: {
    color: '#E5E7EB',
    fontSize: scale(12),
  },
  chipSelected: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5B5BF7',
    paddingHorizontal: scale(14),
    paddingVertical: scale(8),
    borderRadius: scale(12),
    marginRight: scale(8),
  },
  chipIconSelected: {
    color: '#FFF',
    marginRight: scale(6),
    fontSize: scale(12),
  },
  chipTextSelected: {
    color: '#FFF',
    fontSize: scale(12),
    fontWeight: '600',
  },

  /* Divider */
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: scale(10),
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#1C2035',
  },
  dividerText: {
    color: '#6B7280',
    fontSize: scale(11),
    paddingHorizontal: scale(10),
  },

  /* User Chat Bubble */
  userBubbleContainer: {
    alignItems: 'flex-end',
    marginVertical: scale(10),
  },
  userBubble: {
    backgroundColor: '#1E2548',
    padding: scale(12),
    borderRadius: scale(14),
    borderBottomRightRadius: scale(4),
    maxWidth: '85%',
    borderWidth: 1,
    borderColor: '#2E386B',
  },
  userBubbleText: {
    color: '#FFFFFF',
    fontSize: scale(13),
    fontWeight: '600',
    marginBottom: scale(4),
  },
  userBubbleTime: {
    color: '#9CA3AF',
    fontSize: scale(10),
    alignSelf: 'flex-end',
  },

  /* AI Message Card */
  aiMessageContainer: {
    flexDirection: 'row',
    marginTop: scale(10),
  },
  aiIconCircle: {
    width: scale(28),
    height: scale(28),
    borderRadius: scale(14),
    backgroundColor: '#6366F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scale(8),
  },
  aiIconText: {
    color: '#FFF',
    fontSize: scale(12),
  },
  aiCard: {
    flex: 1,
    backgroundColor: '#131629',
    borderRadius: scale(14),
    padding: scale(14),
    borderWidth: 1,
    borderColor: '#212643',
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scale(10),
  },
  aiTitle: {
    color: '#6366F1',
    fontWeight: '700',
    fontSize: scale(12),
    marginRight: scale(8),
  },
  verifiedBadge: {
    backgroundColor: '#064E3B',
    paddingHorizontal: scale(8),
    paddingVertical: scale(3),
    borderRadius: scale(10),
  },
  verifiedText: {
    color: '#10B981',
    fontSize: scale(10),
    fontWeight: '600',
  },
  aiBodyText: {
    color: '#D1D5DB',
    fontSize: scale(12.5),
    lineHeight: scale(18),
    marginBottom: scale(12),
  },

  /* Steps Box */
  stepsBox: {
    backgroundColor: '#0D111D',
    borderRadius: scale(8),
    padding: scale(10),
    marginBottom: scale(12),
    borderLeftWidth: 2,
    borderLeftColor: '#10B981',
  },
  stepRow: {
    flexDirection: 'row',
    marginBottom: scale(4),
  },
  stepNumber: {
    color: '#10B981',
    fontWeight: 'bold',
    fontSize: scale(11.5),
    marginRight: scale(6),
  },
  stepText: {
    color: '#F9FAFB',
    fontSize: scale(11.5),
    fontWeight: '600',
  },

  /* Document Reference */
  docReferenceBox: {
    backgroundColor: '#0E141D',
    borderRadius: scale(10),
    padding: scale(10),
    borderWidth: 1,
    borderColor: '#15312C',
    marginBottom: scale(12),
  },
  docHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scale(6),
  },
  pdfBadge: {
    backgroundColor: '#142925',
    paddingHorizontal: scale(6),
    paddingVertical: scale(8),
    borderRadius: scale(6),
    marginRight: scale(8),
  },
  pdfBadgeText: {
    color: '#10B981',
    fontWeight: 'bold',
    fontSize: scale(9),
  },
  docTitle: {
    color: '#E5E7EB',
    fontWeight: '700',
    fontSize: scale(12),
  },
  docMeta: {
    color: '#9CA3AF',
    fontSize: scale(10),
  },
  docArrow: {
    color: '#6B7280',
    fontSize: scale(16),
  },
  matchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scale(8),
  },
  matchBadge: {
    backgroundColor: '#064E3B',
    paddingHorizontal: scale(6),
    paddingVertical: scale(2),
    borderRadius: scale(10),
    marginRight: scale(8),
  },
  matchBadgeText: {
    color: '#34D399',
    fontSize: scale(9.5),
    fontWeight: '600',
  },
  tapToExpand: {
    color: '#6B7280',
    fontSize: scale(10),
  },
  quoteBox: {
    backgroundColor: '#0A0D15',
    padding: scale(8),
    borderRadius: scale(6),
    borderWidth: 1,
    borderColor: '#192C28',
  },
  quoteText: {
    color: '#9CA3AF',
    fontSize: scale(10.5),
    fontStyle: 'italic',
  },

  /* Loom Video Reference Card */
  loomCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#190E17',
    padding: scale(10),
    borderRadius: scale(10),
    borderWidth: 1,
    borderColor: '#42162A',
    marginBottom: scale(12),
  },
  playButton: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: '#EC4899',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(10),
  },
  playIcon: {
    color: '#FFF',
    fontSize: scale(10),
  },
  loomTag: {
    color: '#F472B6',
    fontSize: scale(9.5),
    fontWeight: 'bold',
  },
  loomTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: scale(11.5),
  },
  loomMeta: {
    color: '#9CA3AF',
    fontSize: scale(10),
  },

  /* Actions Row */
  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionBtn: {
    flex: 1,
    backgroundColor: '#1F243A',
    paddingVertical: scale(8),
    borderRadius: scale(16),
    alignItems: 'center',
    marginRight: scale(6),
  },
  actionBtnText: {
    color: '#D1D5DB',
    fontSize: scale(11),
    fontWeight: '500',
  },
  actionBtnTextDoc: {
    color: '#10B981',
    fontSize: scale(11),
    fontWeight: '500',
  },
  actionBtnPrimary: {
    backgroundColor: '#5B5BF7',
    marginRight: 0,
  },
  actionBtnPrimaryText: {
    color: '#FFFFFF',
    fontSize: scale(11),
    fontWeight: '600',
  },

  /* Bottom Panel */
  bottomPanel: {
    backgroundColor: '#0B0D17',
    paddingHorizontal: scale(14),
    paddingTop: scale(8),
    paddingBottom: Platform.OS === 'ios' ? scale(10) : scale(16),
    borderTopWidth: 1,
    borderTopColor: '#16192B',
  },
  milestoneBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#27190A',
    borderColor: '#5B3A13',
    borderWidth: 1,
    borderRadius: scale(10),
    paddingHorizontal: scale(10),
    paddingVertical: scale(8),
    marginBottom: scale(10),
  },
  orangeDot: {
    width: scale(7),
    height: scale(7),
    borderRadius: scale(3.5),
    backgroundColor: '#F59E0B',
    marginRight: scale(8),
  },
  milestoneText: {
    color: '#F3F4F6',
    fontSize: scale(10.5),
    flex: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#131728',
    borderRadius: scale(22),
    paddingHorizontal: scale(8),
    paddingVertical: scale(4),
    borderWidth: 1,
    borderColor: '#232845',
    marginBottom: scale(8),
  },
  addMediaButton: {
    width: scale(30),
    height: scale(30),
    borderRadius: scale(15),
    backgroundColor: '#1E233B',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(6),
  },
  addMediaIcon: {
    color: '#9CA3AF',
    fontSize: scale(16),
    fontWeight: '300',
  },
  textInput: {
    flex: 1,
    color: '#FFF',
    fontSize: scale(12),
    maxHeight: scale(60),
    paddingVertical: scale(6),
  },
  micButton: {
    padding: scale(6),
    marginRight: scale(4),
  },
  sendButton: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    backgroundColor: '#5B5BF7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonIcon: {
    color: '#FFF',
    fontSize: scale(14),
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(4),
  },
  footerText: {
    color: '#6B7280',
    fontSize: scale(9.5),
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    color: '#10B981',
    fontSize: scale(9.5),
    fontWeight: '600',
    marginLeft: scale(4),
  },
});
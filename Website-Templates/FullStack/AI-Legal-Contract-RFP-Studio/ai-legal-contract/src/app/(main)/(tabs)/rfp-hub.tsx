import React, { useState } from 'react';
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
  Switch,
} from 'react-native';
import {
  Plus,
  Shield,
  Award,
  Lock,
  FileText,
  CheckCircle2,
  CloudUpload,
  ChevronRight,
  Sparkles,
  Copy,
  Flag,
  RotateCw,
  Edit3,
} from 'lucide-react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function RFPStudioScreen() {
  const { width } = useWindowDimensions();
  const [activeTab, setActiveTab] = useState<'Requirements' | 'Answers'>('Requirements');
  const [isClauseAccepted, setIsClauseAccepted] = useState(true);

  // Dynamic responsive scaling helper based on standard 375px design width
  const scale = (size: number) => (width / 375) * size;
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
        {/* 1. Header Bar */}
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
                <Text style={styles.statusText}>1,240 Knowledge Specs Indexed</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.uploadBtn} activeOpacity={0.8}>
            <Plus color="#FFFFFF" size={16} strokeWidth={2.5} />
            <Text style={styles.uploadBtnText}>Upload RFP</Text>
          </TouchableOpacity>
        </View>

        {/* 2. Active Proposal Card */}
        <View style={styles.proposalCard}>
          <View style={styles.proposalHeaderRow}>
            <Text style={styles.subtext}>Active Proposal • Due in 6 days</Text>
            <View style={styles.draftedPill}>
              <Text style={styles.draftedPillText}>85% Drafted</Text>
            </View>
          </View>
          <Text style={styles.proposalTitle}>
            Enterprise Cloud Services{'\n'}RFP — Acme Corp
          </Text>

          {/* Progress Bar & Status */}
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '85%' }]} />
          </View>
          <View style={styles.proposalFooterRow}>
            <Text style={styles.subtext}>2,160 generations used</Text>
            <Text style={styles.statusLabelText}>In Review</Text>
          </View>

          {/* Toggle Tab Switcher (Requirements vs Answers) */}
          <View style={styles.tabToggleRow}>
            <TouchableOpacity
              style={[
                styles.tabToggleBtn,
                activeTab === 'Requirements' && styles.tabToggleBtnActive,
              ]}
              onPress={() => setActiveTab('Requirements')}
              activeOpacity={0.8}
            >
              <Shield color={activeTab === 'Requirements' ? '#34D399' : '#94A3B8'} size={15} />
              <Text
                style={[
                  styles.tabToggleText,
                  activeTab === 'Requirements' && styles.tabToggleTextActive,
                ]}
              >
                Requirements
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.tabToggleBtn,
                activeTab === 'Answers' && styles.tabToggleBtnActive,
              ]}
              onPress={() => setActiveTab('Answers')}
              activeOpacity={0.8}
            >
              <Sparkles color={activeTab === 'Answers' ? '#34D399' : '#94A3B8'} size={15} />
              <Text
                style={[
                  styles.tabToggleText,
                  activeTab === 'Answers' && styles.tabToggleTextActive,
                ]}
              >
                Answers
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 3. Security Credentials Badges */}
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

        {/* ================= VIEW A: REQUIREMENTS & PARSING ================= */}
        {activeTab === 'Requirements' && (
          <>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeading}>1. Requirements & Parsing</Text>
              <Text style={styles.subtext}>45 pages • Parsed</Text>
            </View>

            {/* Document Parsing Card */}
            <View style={styles.card}>
              <View style={styles.fileCardTop}>
                <View style={styles.fileIconBox}>
                  <FileText color="#FFFFFF" size={22} />
                </View>
                <View style={styles.fileInfo}>
                  <Text style={styles.fileName}>Acme_Cloud_RFP_2026.pdf</Text>
                  <Text style={styles.subtext}>45 pages • 2.4 MB • Parsed in 38s</Text>
                </View>
                <CheckCircle2 color="#34D399" size={20} />
              </View>

              {/* Tag Pills */}
              <View style={styles.tagRow}>
                <View style={styles.tagPill}>
                  <Text style={styles.tagText}>ISO 27001 Required</Text>
                </View>
                <View style={styles.tagPill}>
                  <Text style={styles.tagText}>Data Privacy SLA</Text>
                </View>
              </View>
              <View style={[styles.tagPill, { alignSelf: 'flex-start', marginTop: 6 }]}>
                <Text style={styles.tagText}>Custom Pricing Model</Text>
              </View>

              {/* Drop / Browse Box */}
              <TouchableOpacity style={styles.dropzone} activeOpacity={0.7}>
                <CloudUpload color="#64748B" size={18} />
                <Text style={styles.dropzoneText}>Drop another file or browse...</Text>
              </TouchableOpacity>
            </View>

            {/* Requirement Question Row 1 */}
            <View style={styles.card}>
              <View style={styles.reqCardHeader}>
                <Text style={styles.reqTitle}>Question 4.2: Data Encryption Standards</Text>
                <ChevronRight color="#94A3B8" size={18} />
              </View>
              <View style={styles.progressTrackSmall}>
                <View style={[styles.progressFillGreen, { width: '98%' }]} />
              </View>
              <Text style={styles.matchTextGreen}>98% Knowledge Match</Text>
            </View>

            {/* Requirement Question Row 2 */}
            <View style={styles.card}>
              <View style={styles.reqCardHeader}>
                <Text style={styles.reqTitle}>Question 5.1: Uptime SLA & Penalties</Text>
                <ChevronRight color="#94A3B8" size={18} />
              </View>
              <View style={styles.progressTrackSmall}>
                <View style={[styles.progressFillAmber, { width: '87%' }]} />
              </View>
              <Text style={styles.matchTextAmber}>87% Knowledge Match</Text>
            </View>

            {/* Requirement Question Row 3 */}
            <View style={styles.card}>
              <View style={styles.reqCardHeader}>
                <Text style={styles.reqTitle}>Question 7.3: Indemnification Limits</Text>
                <ChevronRight color="#94A3B8" size={18} />
              </View>
              <View style={styles.progressTrackSmall}>
                <View style={[styles.progressFillBlue, { width: '64%' }]} />
              </View>
              <Text style={styles.matchTextBlue}>64% Needs Draft</Text>
            </View>

            {/* Bottom Generate Full RFP Response Button */}
            <TouchableOpacity style={styles.primaryActionBtn} activeOpacity={0.8}>
              <Sparkles color="#FFFFFF" size={18} />
              <Text style={styles.primaryActionBtnText}>Generate Full RFP Response</Text>
            </TouchableOpacity>
          </>
        )}

        {/* ================= VIEW B: GENERATED ANSWERS ================= */}
        {activeTab === 'Answers' && (
          <>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeading}>2. Generated Answers</Text>
              <TouchableOpacity>
                <Text style={styles.viewAllText}>View all</Text>
              </TouchableOpacity>
            </View>

            {/* Generated Answer Card */}
            <View style={styles.card}>
              <View style={styles.reqCardHeader}>
                <Text style={styles.reqTitle}>Compliance & Security Answer</Text>
                <View style={styles.matchPillGreen}>
                  <Text style={styles.matchPillGreenText}>98% Vault Match</Text>
                </View>
              </View>

              <View style={styles.answerBox}>
                <Text style={styles.answerBoxText}>
                  All customer data is encrypted at rest (AES-256) and in transit (TLS 1.3). We
                  maintain SOC 2 Type II and ISO 27001 certification with annual pen-tests...
                </Text>
              </View>

              <View style={styles.answerActionRow}>
                <TouchableOpacity style={styles.answerBtnDark}>
                  <Copy color="#94A3B8" size={15} />
                  <Text style={styles.answerBtnDarkText}>Copy</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.answerBtnDark}>
                  <Flag color="#F59E0B" size={15} />
                  <Text style={styles.answerBtnAmberText}>Legal Review</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.answerBtnDark}>
                  <RotateCw color="#94A3B8" size={15} />
                  <Text style={styles.answerBtnDarkText}>Retry</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Indemnification & Liability Clause Editor Card */}
            <View style={styles.card}>
              <View style={styles.reqCardHeader}>
                <Text style={styles.reqTitle}>§8.2 Indemnification & Liability</Text>
                <Switch
                  trackColor={{ false: '#1E293B', true: '#059669' }}
                  thumbColor={isClauseAccepted ? '#FFFFFF' : '#94A3B8'}
                  ios_backgroundColor="#1E293B"
                  onValueChange={setIsClauseAccepted}
                  value={isClauseAccepted}
                />
              </View>

              <Text style={styles.subtextBlock}>
                Each party shall indemnify... liability capped at 12 months fees. Toggle on to
                accept standard clause.
              </Text>

              <View style={styles.clauseActionRow}>
                <TouchableOpacity style={styles.acceptClauseBtn}>
                  <Text style={styles.acceptClauseText}>Accept Clause</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.editClauseBtn}>
                  <Edit3 color="#FFFFFF" size={15} />
                  <Text style={styles.editClauseText}>Edit</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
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
    paddingVertical: 16,
    gap: 12,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
    minHeight: SCREEN_HEIGHT - 40,
  },
  tabletContent: {
    maxWidth: 600,
    paddingHorizontal: 24,
  },

  /* Header Section */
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

  /* Active Proposal Card */
  proposalCard: {
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
  },
  proposalHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  draftedPill: {
    backgroundColor: '#78350F',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  draftedPillText: {
    color: '#F59E0B',
    fontSize: 10,
    fontWeight: '700',
  },
  proposalTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 12,
  },
  progressTrack: {
    height: 6,
    backgroundColor: '#1E293B',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#059669',
    borderRadius: 3,
  },
  proposalFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  statusLabelText: {
    color: '#34D399',
    fontSize: 11,
    fontWeight: '600',
  },
  subtext: {
    color: '#94A3B8',
    fontSize: 11,
  },

  /* Tab Toggle Switcher */
  tabToggleRow: {
    flexDirection: 'row',
    backgroundColor: '#080C16',
    borderRadius: 8,
    padding: 3,
    gap: 4,
  },
  tabToggleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 6,
    gap: 6,
  },
  tabToggleBtnActive: {
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
  },
  tabToggleText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  tabToggleTextActive: {
    color: '#FFFFFF',
  },

  /* Security Badges Row */
  badgesContainer: {
    flexDirection: 'row',
    gap: 8,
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
  },
  badgeText: {
    color: '#E2E8F0',
    fontSize: 11,
    fontWeight: '600',
  },

  /* Section Title Layout */
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  sectionHeading: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  viewAllText: {
    color: '#34D399',
    fontSize: 12,
    fontWeight: '600',
  },

  /* Cards */
  card: {
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
  },
  fileCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  fileIconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#0284C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileInfo: {
    flex: 1,
  },
  fileName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  tagRow: {
    flexDirection: 'row',
    gap: 6,
  },
  tagPill: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderColor: '#334155',
    borderWidth: 1,
  },
  tagText: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '600',
  },
  dropzone: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
    borderStyle: 'dashed',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
    backgroundColor: '#080C16',
  },
  dropzoneText: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '500',
  },

  /* Requirement Question Rows */
  reqCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  reqTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  progressTrackSmall: {
    height: 5,
    backgroundColor: '#1E293B',
    borderRadius: 2.5,
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressFillGreen: {
    height: '100%',
    backgroundColor: '#059669',
  },
  progressFillAmber: {
    height: '100%',
    backgroundColor: '#D97706',
  },
  progressFillBlue: {
    height: '100%',
    backgroundColor: '#0284C7',
  },
  matchTextGreen: {
    color: '#34D399',
    fontSize: 10,
    fontWeight: '600',
  },
  matchTextAmber: {
    color: '#F59E0B',
    fontSize: 10,
    fontWeight: '600',
  },
  matchTextBlue: {
    color: '#38BDF8',
    fontSize: 10,
    fontWeight: '600',
  },

  /* Primary Button */
  primaryActionBtn: {
    backgroundColor: '#059669',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  primaryActionBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },

  /* Answers View Styles */
  matchPillGreen: {
    backgroundColor: '#064E3B',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  matchPillGreenText: {
    color: '#34D399',
    fontSize: 10,
    fontWeight: '600',
  },
  answerBox: {
    backgroundColor: '#080C16',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  answerBoxText: {
    color: '#CBD5E1',
    fontSize: 12,
    lineHeight: 18,
  },
  answerActionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  answerBtnDark: {
    flex: 1,
    backgroundColor: '#1E293B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 8,
    gap: 4,
  },
  answerBtnDarkText: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
  },
  answerBtnAmberText: {
    color: '#F59E0B',
    fontSize: 11,
    fontWeight: '600',
  },
  subtextBlock: {
    color: '#94A3B8',
    fontSize: 11,
    marginBottom: 12,
    lineHeight: 16,
  },
  clauseActionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  acceptClauseBtn: {
    flex: 1,
    backgroundColor: '#059669',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptClauseText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  editClauseBtn: {
    flex: 1,
    backgroundColor: '#1E293B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    gap: 6,
  },
  editClauseText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
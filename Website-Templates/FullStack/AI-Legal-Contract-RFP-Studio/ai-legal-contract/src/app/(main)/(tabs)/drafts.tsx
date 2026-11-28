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
} from 'react-native';
import {
  Plus,
  Box,
  FileText,
  FileType2,
  Link,
  Flag,
  Lock,
} from 'lucide-react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function MediaScreen() {
  const { width } = useWindowDimensions();
  const [activeTab, setActiveTab] = useState('Ready');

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
        {/* 1. Header Section */}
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

        {/* 2. Urgent Status Banner Card */}
        <View style={styles.statusBannerCard}>
          <View style={styles.statusBadgeNumber}>
            <Text style={styles.statusBadgeText}>3</Text>
          </View>
          <View style={styles.statusBannerTextContainer}>
            <Text style={styles.statusBannerTitle}>
              3 Proposals Ready for Final Legal Approval
            </Text>
            <Text style={styles.statusBannerSubtext}>
              2 flagged clauses need partner sign-off
            </Text>
          </View>
        </View>

        {/* 3. Filter Tabs (Ready / In Review / Flagged) */}
        <View style={styles.tabBar}>
          {['Ready', 'In Review', 'Flagged'].map((tab) => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[
                  styles.tabButton,
                  isActive ? styles.tabActive : styles.tabInactive,
                ]}
                onPress={() => setActiveTab(tab)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.tabButtonText,
                    isActive
                      ? styles.tabActiveText
                      : styles.tabInactiveText,
                  ]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 4. Document Card 1: Acme Corp */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.docIconBox}>
              <Box color="#34D399" size={20} />
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.docTitle}>Acme Corp — Cloud RFP v4</Text>
              <Text style={styles.subtext}>
                28 answers • 12 clauses • Updated 2h ago
              </Text>
            </View>
            <View style={styles.statusPillGreen}>
              <Text style={styles.pillTextGreen}>100% Ready</Text>
            </View>
          </View>

          {/* Action Export Buttons */}
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={[styles.exportBtn, styles.exportBtnActive]}
            >
              <FileText color="#FFFFFF" size={16} />
              <Text style={styles.exportBtnTextActive}>Word .docx</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.exportBtn, styles.exportBtnDark]}
            >
              <FileType2 color="#94A3B8" size={16} />
              <Text style={styles.exportBtnTextDark}>PDF</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.exportBtn, styles.exportBtnDark]}
            >
              <Link color="#94A3B8" size={16} />
              <Text style={styles.exportBtnTextDark}>Secure Link</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 5. Document Card 2: Globex */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.docIconBox}>
              <Box color="#34D399" size={20} />
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.docTitle}>Globex — MSA Redlines Final</Text>
              <Text style={styles.subtext}>
                14 clauses • 3 flagged • Updated 5h ago
              </Text>
            </View>
            <View style={styles.statusPillAmber}>
              <Text style={styles.pillTextAmber}>Needs Review</Text>
            </View>
          </View>

          {/* Action Export Buttons */}
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={[styles.exportBtn, styles.exportBtnActive]}
            >
              <FileText color="#FFFFFF" size={16} />
              <Text style={styles.exportBtnTextActive}>Word .docx</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.exportBtn, styles.exportBtnDark]}
            >
              <FileType2 color="#94A3B8" size={16} />
              <Text style={styles.exportBtnTextDark}>PDF</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.exportBtn, styles.exportBtnDark]}
            >
              <Link color="#94A3B8" size={16} />
              <Text style={styles.exportBtnTextDark}>Secure Link</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 6. Flagged Clause Review Card */}
        <View style={styles.card}>
          <View style={styles.flagHeaderRow}>
            <Flag color="#F59E0B" size={18} fill="#F59E0B" />
            <Text style={styles.flagTitle} numberOfLines={1}>
              §8.2 Liability cap flagged by Sarah Chen
            </Text>
            <Text style={styles.subtext}>1h</Text>
          </View>

          <View style={styles.flagActionRow}>
            <TouchableOpacity style={styles.openDiffBtn}>
              <Text style={styles.openDiffText}>Open Diff</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.approveBtn}>
              <Text style={styles.approveText}>Approve</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 7. Footer Compliance Note */}
        <View style={styles.complianceFooter}>
          <Lock color="#34D399" size={18} />
          <Text style={styles.complianceText}>
            Exports are watermarked, encrypted & audit-logged. SOC 2 Type II
            compliant.
          </Text>
        </View>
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
    flexGrow: 1, // Replaced forced minHeight with flexGrow to remove bottom gap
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

  /* Urgent Status Banner Card */
  statusBannerCard: {
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statusBadgeNumber: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#D97706',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusBadgeText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  statusBannerTextContainer: {
    flex: 1,
  },
  statusBannerTitle: {
    color: '#F3F4F6',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  statusBannerSubtext: {
    color: '#94A3B8',
    fontSize: 11,
  },

  /* Filter Tabs */
  tabBar: {
    flexDirection: 'row',
    gap: 8,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabActive: {
    backgroundColor: '#059669',
  },
  tabInactive: {
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
  },
  tabButtonText: {
    fontSize: 12,
    fontWeight: '600',
  },
  tabActiveText: {
    color: '#FFFFFF',
  },
  tabInactiveText: {
    color: '#94A3B8',
  },

  /* Card Base Styling */
  card: {
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  docIconBox: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: '#064E3B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    flex: 1,
  },
  docTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  subtext: {
    color: '#94A3B8',
    fontSize: 11,
  },

  /* Status Pills */
  statusPillGreen: {
    backgroundColor: '#064E3B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pillTextGreen: {
    color: '#34D399',
    fontSize: 10,
    fontWeight: '600',
  },
  statusPillAmber: {
    backgroundColor: '#451A03',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pillTextAmber: {
    color: '#F59E0B',
    fontSize: 10,
    fontWeight: '600',
  },

  /* Action Buttons Row */
  actionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  exportBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  exportBtnActive: {
    backgroundColor: '#059669',
  },
  exportBtnTextActive: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  exportBtnDark: {
    backgroundColor: '#1E293B',
  },
  exportBtnTextDark: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
  },

  /* Flagged Clause Card */
  flagHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  flagTitle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  flagActionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  openDiffBtn: {
    flex: 1,
    backgroundColor: '#1E293B',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  openDiffText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  approveBtn: {
    flex: 1,
    backgroundColor: '#059669',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  approveText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },

  /* Compliance Footer */
  complianceFooter: {
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  complianceText: {
    color: '#94A3B8',
    fontSize: 10,
    flex: 1,
    lineHeight: 14,
  },
});
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Dimensions,
  useWindowDimensions,
  StatusBar,
} from 'react-native';
import {
  Plus,
  Search,
  SlidersHorizontal,
  Scale,
  Trophy,
  ShieldCheck,
  Award,
  Calculator,
  MoreVertical,
  Check,
  Brain,
  UploadCloud,
} from 'lucide-react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface VaultFile {
  id: string;
  name: string;
  meta: string;
  category: string;
  icon: React.ReactNode;
}

export default function KnowledgeVaultScreen() {
  const { width } = useWindowDimensions();
  const [activeCategory, setActiveCategory] = useState('Past RFPs');
  const [searchQuery, setSearchQuery] = useState('');

  const isTablet = width >= 600;

  const filesList: VaultFile[] = [
    {
      id: '1',
      name: 'MSA_Template_2026.pdf',
      meta: 'Indexed Mar 12 • 42 Approved Legal Clauses',
      category: 'MSA',
      icon: <Scale color="#0284C7" size={20} />,
    },
    {
      id: '2',
      name: 'Acme_Win_Response_2025.pdf',
      meta: 'Indexed Feb 28 • 68 Winning Answers',
      category: 'Past Win',
      icon: <Trophy color="#0284C7" size={20} />,
    },
    {
      id: '3',
      name: 'SOC2_Report_Q1.pdf',
      meta: 'Indexed Apr 02 • 18 Compliance Proofs',
      category: 'Security',
      icon: <ShieldCheck color="#0284C7" size={20} />,
    },
    {
      id: '4',
      name: 'ISO27001_Cert_Pack.pdf',
      meta: 'Indexed Jan 19 • 24 Controls Mapped',
      category: 'ISO 27001',
      icon: <Award color="#0284C7" size={20} />,
    },
    {
      id: '5',
      name: 'Pricing_Playbook_v9.pdf',
      meta: 'Indexed May 30 • 31 Pricing Models',
      category: 'Pricing',
      icon: <Calculator color="#0284C7" size={20} />,
    },
  ];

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
        {/* 1. Top Header */}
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

        {/* 2. Page Title Header */}
        <View style={styles.titleSection}>
          <Text style={styles.pageTitle}>Knowledge Vault</Text>
          <Text style={styles.pageSubtext}>
            1,240 specs indexed • Last sync 12 min ago
          </Text>
        </View>

        {/* 3. Search Input */}
        <View style={styles.searchBar}>
          <Search color="#64748B" size={18} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search clauses, certs, past wins..."
            placeholderTextColor="#64748B"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity>
            <SlidersHorizontal color="#64748B" size={18} />
          </TouchableOpacity>
        </View>

        {/* 4. Filter Pills */}
        <View style={styles.filterRow}>
          {['Past RFPs', 'MSAs', 'Certifications'].map((category) => {
            const isActive = activeCategory === category;
            return (
              <TouchableOpacity
                key={category}
                style={[
                  styles.filterPill,
                  isActive ? styles.filterPillActive : styles.filterPillInactive,
                ]}
                onPress={() => setActiveCategory(category)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterPillText,
                    isActive ? styles.filterPillTextActive : styles.filterPillTextInactive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 5. Section Heading */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Indexed Files</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>

        {/* 6. Indexed Files List */}
        <View style={styles.filesListContainer}>
          {filesList.map((file) => (
            <View key={file.id} style={styles.fileCard}>
              <View style={styles.fileIconBox}>{file.icon}</View>

              <View style={styles.fileDetails}>
                <Text style={styles.fileName} numberOfLines={1}>
                  {file.name}
                </Text>
                <Text style={styles.fileMeta} numberOfLines={1}>
                  {file.meta}
                </Text>

                <View style={styles.badgeGroup}>
                  <View style={styles.categoryPill}>
                    <Text style={styles.categoryPillText}>{file.category}</Text>
                  </View>
                  <View style={styles.indexedBadge}>
                    <Check color="#34D399" size={12} strokeWidth={3} />
                    <Text style={styles.indexedBadgeText}>Indexed</Text>
                  </View>
                </View>
              </View>

              <TouchableOpacity style={styles.moreBtn}>
                <MoreVertical color="#64748B" size={18} />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* 7. Vault Health Indicator Card */}
        <View style={styles.vaultHealthCard}>
          <View style={styles.healthIconBox}>
            <Brain color="#34D399" size={22} />
          </View>
          <View style={styles.healthTextContainer}>
            <Text style={styles.healthTitle}>Vault health: Excellent</Text>
            <Text style={styles.healthSubtext}>
              96% answer coverage across open RFPs
            </Text>
          </View>
        </View>

        {/* 8. Dashed Action Area */}
        <TouchableOpacity style={styles.dashedUploadArea} activeOpacity={0.7}>
          <UploadCloud color="#34D399" size={20} />
          <Text style={styles.dashedUploadText}>
            Upload Questionnaire / Past Win
          </Text>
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
    marginBottom: 2,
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

  /* Title Section */
  titleSection: {
    marginTop: 4,
  },
  pageTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  pageSubtext: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
  },

  /* Search Bar */
  searchBar: {
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 12,
  },

  /* Filter Pills */
  filterRow: {
    flexDirection: 'row',
    gap: 8,
  },
  filterPill: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterPillActive: {
    backgroundColor: '#059669',
  },
  filterPillInactive: {
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
  },
  filterPillText: {
    fontSize: 12,
    fontWeight: '600',
  },
  filterPillTextActive: {
    color: '#FFFFFF',
  },
  filterPillTextInactive: {
    color: '#94A3B8',
  },

  /* Section Header */
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  seeAllText: {
    color: '#34D399',
    fontSize: 12,
    fontWeight: '600',
  },

  /* Files List */
  filesListContainer: {
    gap: 10,
  },
  fileCard: {
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  fileIconBox: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#082F49',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileDetails: {
    flex: 1,
  },
  fileName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  fileMeta: {
    color: '#94A3B8',
    fontSize: 10,
    marginBottom: 6,
  },
  badgeGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryPill: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  categoryPillText: {
    color: '#E2E8F0',
    fontSize: 10,
    fontWeight: '600',
  },
  indexedBadge: {
    backgroundColor: '#064E3B',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  indexedBadgeText: {
    color: '#34D399',
    fontSize: 10,
    fontWeight: '600',
  },
  moreBtn: {
    padding: 4,
  },

  /* Vault Health Card */
  vaultHealthCard: {
    backgroundColor: '#064E3B',
    borderColor: '#059669',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
  },
  healthIconBox: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: '#059669',
    alignItems: 'center',
    justifyContent: 'center',
  },
  healthTextContainer: {
    flex: 1,
  },
  healthTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  healthSubtext: {
    color: '#A7F3D0',
    fontSize: 11,
  },

  /* Dashed Upload Area */
  dashedUploadArea: {
    borderColor: '#059669',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderRadius: 12,
    backgroundColor: '#111827',
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 2,
  },
  dashedUploadText: {
    color: '#34D399',
    fontSize: 13,
    fontWeight: '700',
  },
});
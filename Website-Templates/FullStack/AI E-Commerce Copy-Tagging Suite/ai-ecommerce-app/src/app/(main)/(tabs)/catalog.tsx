import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  SafeAreaView,
  StatusBar,
  Image,
} from 'react-native';
import {
  Ionicons,
  MaterialCommunityIcons,
  Feather,
  Octicons,
} from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Responsive scaling utility
const scale = (size: number) => (SCREEN_WIDTH / 375) * size;
const isTablet = SCREEN_WIDTH > 600;

export default function CatalogMediaPage() {
  const [activeFilter, setActiveFilter] = useState('All Items');
  const [searchQuery, setSearchQuery] = useState('');

  const filterTabs = ['All Items', 'Needs SEO', 'Missing Alt-Text', 'No Meta'];

  const products = [
    {
      id: '#UDJ-9021',
      title: 'Vintage Oversized Denim...',
      stock: '142 in stock',
      image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=300',
      altStatus: 'Missing',
      altReady: false,
      seoScore: '45/100',
      seoLow: true,
    },
    {
      id: '#UTC-4418',
      title: 'Chunky Knit Cloud Cardi...',
      stock: '89 in stock',
      image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300',
      altStatus: 'Missing',
      altReady: false,
      seoScore: '38/100',
      seoLow: true,
    },
    {
      id: '#UTS-7730',
      title: 'Pleated Satin Midi Skirt',
      stock: '210 in stock',
      image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300',
      altStatus: 'Ready',
      altReady: true,
      seoScore: '82/100',
      seoLow: false,
      extraBadge: 'Ad Copy Ready',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0A090D" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          padding: scale(isTablet ? 24 : 16),
          paddingBottom: scale(60),
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Connection Bar */}
        <View style={styles.connectionCard}>
          <View style={styles.storeInfoRow}>
            <View style={styles.storeIconContainer}>
              <MaterialCommunityIcons name="storefront-outline" size={scale(18)} color="#10B981" />
            </View>
            <View style={styles.storeDetails}>
              <Text style={styles.storeTitle} numberOfLines={1}>
                Urban Thread Co. — Shop...
              </Text>
              <View style={styles.liveStatusRow}>
                <View style={styles.liveDot} />
                <Text style={styles.liveStatusText}>Live - 3,420 Active SKUs</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.syncButton} activeOpacity={0.8}>
              <Ionicons name="sync-outline" size={scale(14)} color="#FFFFFF" />
              <Text style={styles.syncButtonText}>Sync</Text>
            </TouchableOpacity>
          </View>

          {/* Sync Timestamp Subtext */}
          <View style={styles.syncSubtextRow}>
            <Ionicons name="checkmark-circle-outline" size={scale(13)} color="#10B981" />
            <Text style={styles.syncSubtext}>
              Last synced 4 min ago · 38 changes pushed
            </Text>
          </View>
        </View>

        {/* Catalog Optimization Score Card */}
        <View style={styles.optimizationCard}>
          <View style={styles.optimizationHeader}>
            <Text style={styles.cardHeaderTitle}>CATALOG OPTIMIZATION SCORE</Text>
            <View style={styles.weekGainBadge}>
              <Text style={styles.weekGainText}>+8% this week</Text>
            </View>
          </View>

          {/* Circle Gauge & Primary Breakdown */}
          <View style={styles.scoreGaugeRow}>
            {/* Custom Circular Progress Indicator */}
            <View style={styles.gaugeContainer}>
              <View style={styles.gaugeOuterCircle}>
                <View style={styles.gaugeInnerCircle}>
                  <Text style={styles.gaugeScoreText}>68%</Text>
                  <Text style={styles.gaugeSubText}>optimized</Text>
                </View>
              </View>
            </View>

            <View style={styles.scoreDetailsColumn}>
              <Text style={styles.scoreHeadline}>68% Fully</Text>
              <Text style={styles.scoreHeadline}>Optimized</Text>
              <Text style={styles.skusAttentionSubtext}>
                1,098 SKUs need attention before Q4 drop
              </Text>
            </View>
          </View>

          {/* Mini Stat Badges */}
          <View style={styles.miniStatsRow}>
            <View style={styles.miniStatCard}>
              <Text style={[styles.miniStatNumber, { color: '#EF4444' }]}>1,200</Text>
              <Text style={styles.miniStatLabel}>Missing Alt</Text>
            </View>

            <View style={styles.miniStatCard}>
              <Text style={[styles.miniStatNumber, { color: '#F59E0B' }]}>450</Text>
              <Text style={styles.miniStatLabel}>Low SEO</Text>
            </View>

            <View style={styles.miniStatCard}>
              <Text style={[styles.miniStatNumber, { color: '#CBD5E1' }]}>820</Text>
              <Text style={styles.miniStatLabel}>No Meta</Text>
            </View>
          </View>

          {/* Auto-Optimize CTA Action Button */}
          <TouchableOpacity style={styles.autoOptimizeBtn} activeOpacity={0.85}>
            <Octicons name="sparkle" size={scale(16)} color="#000000" />
            <Text style={styles.autoOptimizeBtnText}>Run Auto-Optimize Batch</Text>
          </TouchableOpacity>

          <Text style={styles.batchEstSubtext}>
            Est. 24 min - ~320 SKUs - runs in background
          </Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBarContainer}>
          <Ionicons name="search-outline" size={scale(18)} color="#64748B" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products, SKUs, tags..."
            placeholderTextColor="#64748B"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity>
            <Ionicons name="options-outline" size={scale(18)} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* Category Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScrollView}
          contentContainerStyle={styles.filterContentContainer}
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveFilter(tab)}
                style={[
                  styles.filterPill,
                  isActive ? styles.filterPillActive : styles.filterPillInactive,
                ]}
              >
                <Text
                  style={[
                    styles.filterPillText,
                    isActive ? styles.filterTextActive : styles.filterTextInactive,
                  ]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* List Section Header */}
        <View style={styles.listSectionHeader}>
          <Text style={styles.listSectionTitle}>Needs attention - 24</Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>View all</Text>
          </TouchableOpacity>
        </View>

        {/* Product Media Cards */}
        {products.map((item) => (
          <View key={item.id} style={styles.productCard}>
            <View style={styles.productMainRow}>
              <Image source={{ uri: item.image }} style={styles.productThumbnail} />
              
              <View style={styles.productInfo}>
                <View style={styles.productTitleRow}>
                  <Text style={styles.productTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.productIdText}>{item.id}</Text>
                </View>

                <View style={styles.stockRow}>
                  <View style={styles.stockDot} />
                  <Text style={styles.stockText}>{item.stock}</Text>
                </View>

                {/* Status Badges Row */}
                <View style={styles.badgesRow}>
                  <View
                    style={[
                      styles.statusBadge,
                      item.altReady ? styles.badgeSuccessBg : styles.badgeDangerBg,
                    ]}
                  >
                    <Text
                      style={[
                        styles.badgeText,
                        item.altReady ? styles.badgeSuccessText : styles.badgeDangerText,
                      ]}
                    >
                      Alt-Text: {item.altStatus}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.statusBadge,
                      item.seoLow ? styles.badgeWarningBg : styles.badgeSuccessBg,
                    ]}
                  >
                    <Text
                      style={[
                        styles.badgeText,
                        item.seoLow ? styles.badgeWarningText : styles.badgeSuccessText,
                      ]}
                    >
                      SEO Score: {item.seoScore}
                    </Text>
                  </View>

                  {item.extraBadge && (
                    <View style={[styles.statusBadge, styles.badgePurpleBg]}>
                      <Text style={[styles.badgeText, styles.badgePurpleText]}>
                        {item.extraBadge}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            </View>

            {/* Action Button inside Card */}
            <TouchableOpacity style={styles.generateBtn} activeOpacity={0.8}>
              <MaterialCommunityIcons name="creation" size={scale(16)} color="#A855F7" />
              <Text style={styles.generateBtnText}>Generate Copy & Tags</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* Toast / Snackbar Notification Bar */}
        <View style={styles.toastBanner}>
          <View style={styles.toastLeft}>
            <View style={styles.toastCheckIcon}>
              <Ionicons name="checkmark" size={scale(14)} color="#000000" />
            </View>
            <View>
              <Text style={styles.toastTitle}>12 SKUs synced to Shopify</Text>
              <Text style={styles.toastSubtext}>Alt-text + meta pushed · just now</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Text style={styles.toastUndoText}>Undo</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0A090D',
  },
  container: {
    flex: 1,
    backgroundColor: '#0A090D',
  },

  // Connection Header Card
  connectionCard: {
    backgroundColor: '#15131C',
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#201C2B',
  },
  storeInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  storeIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#102A24',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  storeDetails: {
    flex: 1,
  },
  storeTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: scale(13),
  },
  liveStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
    marginRight: 5,
  },
  liveStatusText: {
    color: '#64748B',
    fontSize: scale(10),
    fontWeight: '500',
  },
  syncButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#23202E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  syncButtonText: {
    color: '#FFFFFF',
    fontSize: scale(12),
    fontWeight: '600',
  },
  syncSubtextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 6,
  },
  syncSubtext: {
    color: '#10B981',
    fontSize: scale(10),
    fontWeight: '500',
  },

  // Catalog Optimization Card
  optimizationCard: {
    backgroundColor: '#15131C',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#201C2B',
  },
  optimizationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardHeaderTitle: {
    color: '#64748B',
    fontSize: scale(10),
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  weekGainBadge: {
    backgroundColor: '#102A24',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  weekGainText: {
    color: '#10B981',
    fontSize: scale(10),
    fontWeight: '700',
  },
  scoreGaugeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  gaugeContainer: {
    marginRight: 16,
  },
  gaugeOuterCircle: {
    width: scale(80),
    height: scale(80),
    borderRadius: scale(40),
    borderWidth: 6,
    borderColor: '#221E2E',
    borderTopColor: '#8B5CF6',
    borderRightColor: '#8B5CF6',
    borderLeftColor: '#8B5CF6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gaugeInnerCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  gaugeScoreText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: scale(16),
  },
  gaugeSubText: {
    color: '#64748B',
    fontSize: scale(8),
  },
  scoreDetailsColumn: {
    flex: 1,
  },
  scoreHeadline: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: scale(20),
    lineHeight: scale(24),
  },
  skusAttentionSubtext: {
    color: '#64748B',
    fontSize: scale(10),
    marginTop: 4,
  },
  miniStatsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  miniStatCard: {
    flex: 1,
    backgroundColor: '#1A1723',
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
  },
  miniStatNumber: {
    fontWeight: '800',
    fontSize: scale(14),
  },
  miniStatLabel: {
    color: '#64748B',
    fontSize: scale(9),
    marginTop: 2,
  },
  autoOptimizeBtn: {
    backgroundColor: '#10B981',
    borderRadius: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  autoOptimizeBtnText: {
    color: '#000000',
    fontWeight: '800',
    fontSize: scale(13),
  },
  batchEstSubtext: {
    color: '#64748B',
    fontSize: scale(10),
    textAlign: 'center',
    marginTop: 8,
  },

  // Search input
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#15131C',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: scale(42),
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#201C2B',
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    marginLeft: 8,
    fontSize: scale(12),
  },

  // Filters
  filterScrollView: {
    marginBottom: 16,
  },
  filterContentContainer: {
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
  },
  filterPillActive: {
    backgroundColor: '#8B5CF6',
  },
  filterPillInactive: {
    backgroundColor: '#15131C',
    borderWidth: 1,
    borderColor: '#201C2B',
  },
  filterPillText: {
    fontSize: scale(11),
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  filterTextInactive: {
    color: '#64748B',
  },

  // List section header
  listSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  listSectionTitle: {
    color: '#FFFFFF',
    fontSize: scale(13),
    fontWeight: '700',
  },
  viewAllText: {
    color: '#8B5CF6',
    fontSize: scale(11),
    fontWeight: '600',
  },

  // Product Item Cards
  productCard: {
    backgroundColor: '#15131C',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#201C2B',
  },
  productMainRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  productThumbnail: {
    width: scale(56),
    height: scale(56),
    borderRadius: 10,
    backgroundColor: '#221E2E',
    marginRight: 10,
  },
  productInfo: {
    flex: 1,
  },
  productTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: scale(12),
    flex: 1,
    marginRight: 4,
  },
  productIdText: {
    color: '#64748B',
    fontSize: scale(9),
    fontWeight: '500',
  },
  stockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    marginBottom: 8,
  },
  stockDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#10B981',
    marginRight: 4,
  },
  stockText: {
    color: '#64748B',
    fontSize: scale(9),
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: scale(9),
    fontWeight: '600',
  },
  badgeDangerBg: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
  },
  badgeDangerText: {
    color: '#EF4444',
  },
  badgeWarningBg: {
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
  },
  badgeWarningText: {
    color: '#F59E0B',
  },
  badgeSuccessBg: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
  },
  badgeSuccessText: {
    color: '#10B981',
  },
  badgePurpleBg: {
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
  },
  badgePurpleText: {
    color: '#A855F7',
  },
  generateBtn: {
    backgroundColor: '#1F1B2C',
    borderRadius: 10,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#2D283E',
  },
  generateBtnText: {
    color: '#A855F7',
    fontSize: scale(11),
    fontWeight: '700',
  },

  // Toast / Banner
  toastBanner: {
    backgroundColor: '#121A17',
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#102A24',
    marginTop: 8,
  },
  toastLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  toastCheckIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toastTitle: {
    color: '#FFFFFF',
    fontSize: scale(11),
    fontWeight: '700',
  },
  toastSubtext: {
    color: '#64748B',
    fontSize: scale(9),
  },
  toastUndoText: {
    color: '#10B981',
    fontSize: scale(11),
    fontWeight: '700',
  },
});
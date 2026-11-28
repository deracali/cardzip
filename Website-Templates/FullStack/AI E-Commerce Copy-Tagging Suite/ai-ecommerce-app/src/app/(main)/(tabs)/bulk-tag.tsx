import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  useWindowDimensions,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {
  Ionicons,
  MaterialCommunityIcons,
  Octicons,
  Feather,
} from '@expo/vector-icons';

export default function BulkTaggingPage() {
  const { width, height } = useWindowDimensions();

  // Responsive scaling calculations based on a standard 375px mobile viewport
  const scale = (size: number) => (width / 375) * size;
  const isTablet = width > 600;

  // Dynamic values
  const dynamicStyles = {
    containerPadding: scale(isTablet ? 24 : 16),
    headerTitleSize: Math.min(scale(22), 26),
    headerSubtitleSize: Math.min(scale(11), 13),
    cardTitleSize: Math.min(scale(14), 16),
    bodyTextSize: Math.min(scale(12), 14),
    captionTextSize: Math.min(scale(10), 12),
  };

  // State
  const [keywordText, setKeywordText] = useState('vintage wash, y2k, baggy fit');
  const [activeTool, setActiveTool] = useState<'auto-tag' | 'cleaner'>('auto-tag');
  const [selectedItems, setSelectedItems] = useState<number[]>([1, 2]);

  const toggleSelectAll = () => {
    if (selectedItems.length === 3) {
      setSelectedItems([]);
    } else {
      setSelectedItems([1, 2, 3]);
    }
  };

  const toggleSelectItem = (id: number) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter((i) => i !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0A090D" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          padding: dynamicStyles.containerPadding,
          paddingBottom: scale(40),
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerContainer}>
          <Text style={[styles.headerTitle, { fontSize: dynamicStyles.headerTitleSize }]}>
            Bulk Tagging
          </Text>
          <Text style={[styles.headerSubtitle, { fontSize: dynamicStyles.headerSubtitleSize }]}>
            Vision auto-tag · cleaner · keyword applier
          </Text>
        </View>

        {/* Vision Batch Progress Card */}
        <View style={styles.batchCard}>
          <View style={styles.batchHeader}>
            <View style={styles.batchHeaderLeft}>
              <MaterialCommunityIcons name="scan-helper" size={scale(18)} color="#A855F7" />
              <Text style={[styles.batchTitle, { fontSize: dynamicStyles.cardTitleSize }]}>
                Vision batch #42 running
              </Text>
            </View>
            <View style={styles.liveBadge}>
              <Text style={styles.liveBadgeText}>Live</Text>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '64%' }]} />
          </View>

          <View style={styles.progressStatsRow}>
            <Text style={[styles.progressCount, { fontSize: dynamicStyles.captionTextSize }]}>
              214 / 338 products tagged
            </Text>
            <Text style={[styles.progressPercent, { fontSize: dynamicStyles.captionTextSize }]}>
              64%
            </Text>
          </View>

          {/* Stats Grid */}
          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Ionicons name="images-outline" size={scale(16)} color="#A855F7" />
              <Text style={[styles.statNumber, { fontSize: dynamicStyles.cardTitleSize }]}>
                1,842
              </Text>
              <Text style={[styles.statLabel, { fontSize: dynamicStyles.captionTextSize }]}>
                Images read
              </Text>
            </View>

            <View style={styles.statBox}>
              <Octicons name="tag" size={scale(16)} color="#10B981" />
              <Text style={[styles.statNumber, { fontSize: dynamicStyles.cardTitleSize }]}>
                6,204
              </Text>
              <Text style={[styles.statLabel, { fontSize: dynamicStyles.captionTextSize }]}>
                Tags created
              </Text>
            </View>

            <View style={styles.statBox}>
              <Ionicons name="shield-checkmark-outline" size={scale(16)} color="#F59E0B" />
              <Text style={[styles.statNumber, { fontSize: dynamicStyles.cardTitleSize }]}>
                97.2%
              </Text>
              <Text style={[styles.statLabel, { fontSize: dynamicStyles.captionTextSize }]}>
                Confidence
              </Text>
            </View>
          </View>
        </View>

        {/* Feature Cards Grid */}
        <View style={styles.featuresRow}>
          {/* Vision Auto-Tag Card */}
          <TouchableOpacity
            style={[
              styles.featureCard,
              activeTool === 'auto-tag' && styles.activeFeatureCard,
            ]}
            onPress={() => setActiveTool('auto-tag')}
            activeOpacity={0.8}
          >
            <View style={[styles.featureIconContainer, styles.purpleIconBg]}>
              <MaterialCommunityIcons name="auto-fix" size={scale(18)} color="#FFFFFF" />
            </View>
            <Text style={[styles.featureTitle, { fontSize: dynamicStyles.cardTitleSize }]}>
              Vision Auto-Tag
            </Text>
            <Text style={[styles.featureSubtitle, { fontSize: dynamicStyles.captionTextSize }]}>
              Detect color, fabric, fit
            </Text>
          </TouchableOpacity>

          {/* Metadata Cleaner Card */}
          <TouchableOpacity
            style={[
              styles.featureCard,
              activeTool === 'cleaner' && styles.activeFeatureCard,
            ]}
            onPress={() => setActiveTool('cleaner')}
            activeOpacity={0.8}
          >
            <View style={[styles.featureIconContainer, styles.darkIconBg]}>
              <MaterialCommunityIcons name="eraser" size={scale(18)} color="#FFFFFF" />
            </View>
            <Text style={[styles.featureTitle, { fontSize: dynamicStyles.cardTitleSize }]}>
              Metadata Cleaner
            </Text>
            <Text style={[styles.featureSubtitle, { fontSize: dynamicStyles.captionTextSize }]}>
              Fix dupes · 312 issues
            </Text>
          </TouchableOpacity>
        </View>

        {/* Bulk Keyword Applier Section */}
        <View style={styles.applierCard}>
          <View style={styles.applierHeader}>
            <Ionicons name="images-outline" size={scale(16)} color="#A855F7" />
            <Text style={[styles.applierTitle, { fontSize: dynamicStyles.bodyTextSize }]}>
              Bulk keyword applier
            </Text>
          </View>

          {/* Input Box */}
          <View style={styles.inputWrapper}>
            <TextInput
              style={[styles.input, { fontSize: dynamicStyles.bodyTextSize }]}
              value={keywordText}
              onChangeText={setKeywordText}
              placeholder="Enter keywords separated by comma..."
              placeholderTextColor="#64748B"
            />
            {keywordText.length > 0 && (
              <TouchableOpacity onPress={() => setKeywordText('')}>
                <Ionicons name="close-circle" size={scale(16)} color="#64748B" />
              </TouchableOpacity>
            )}
          </View>

          {/* Action Row */}
          <View style={styles.applierMetaRow}>
            <Text style={[styles.applyToText, { fontSize: dynamicStyles.captionTextSize }]}>
              Apply to: {selectedItems.length * 42} selected products
            </Text>
            <Text style={[styles.noConflictsText, { fontSize: dynamicStyles.captionTextSize }]}>
              No conflicts
            </Text>
          </View>

          <TouchableOpacity style={styles.applyButton} activeOpacity={0.85}>
            <Text style={[styles.applyButtonText, { fontSize: dynamicStyles.bodyTextSize }]}>
              Apply to {selectedItems.length * 42} products
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tagging Queue Section */}
        <View style={styles.queueHeader}>
          <Text style={[styles.queueTitle, { fontSize: dynamicStyles.cardTitleSize }]}>
            Tagging queue
          </Text>
          <TouchableOpacity onPress={toggleSelectAll}>
            <Text style={[styles.selectAllText, { fontSize: dynamicStyles.bodyTextSize }]}>
              {selectedItems.length === 3 ? 'Deselect all' : 'Select all'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Queue Items */}
        {/* Item 1 */}
        <TouchableOpacity
          style={styles.queueCard}
          onPress={() => toggleSelectItem(1)}
          activeOpacity={0.9}
        >
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=200' }}
            style={styles.productThumbnail}
          />
          <View style={styles.queueDetails}>
            <Text style={[styles.productName, { fontSize: dynamicStyles.bodyTextSize }]}>
              Vintage Oversized Denim Jacket
            </Text>
            <Text style={[styles.productSku, { fontSize: dynamicStyles.captionTextSize }]}>
              #UDJ-9021
            </Text>
            <View style={styles.tagPillsRow}>
              <View style={styles.tagPill}><Text style={styles.tagPillText}>#washed-blue</Text></View>
              <View style={styles.tagPill}><Text style={styles.tagPillText}>#brass-hardware</Text></View>
            </View>
            <View style={styles.tagPillsRow}>
              <View style={styles.tagPill}><Text style={styles.tagPillText}>#baggy-fit</Text></View>
            </View>
          </View>
          <View style={styles.statusIndicatorContainer}>
            {selectedItems.includes(1) ? (
              <Ionicons name="checkmark-circle" size={scale(20)} color="#10B981" />
            ) : (
              <View style={styles.uncheckedCircle} />
            )}
          </View>
        </TouchableOpacity>

        {/* Item 2 */}
        <TouchableOpacity
          style={styles.queueCard}
          onPress={() => toggleSelectItem(2)}
          activeOpacity={0.9}
        >
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=200' }}
            style={styles.productThumbnail}
          />
          <View style={styles.queueDetails}>
            <Text style={[styles.productName, { fontSize: dynamicStyles.bodyTextSize }]}>
              Chunky Knit Cloud Cardigan
            </Text>
            <Text style={[styles.productSku, { fontSize: dynamicStyles.captionTextSize }]}>
              #UTC-4418
            </Text>
            <View style={styles.tagPillsRow}>
              <View style={styles.tagPill}><Text style={styles.tagPillText}>#cream</Text></View>
              <View style={styles.tagPill}><Text style={styles.tagPillText}>#chunky-knit</Text></View>
              <View style={styles.tagPill}><Text style={styles.tagPillText}>#relaxed</Text></View>
            </View>
          </View>
          <View style={styles.statusIndicatorContainer}>
            {selectedItems.includes(2) ? (
              <Ionicons name="checkmark-circle" size={scale(20)} color="#10B981" />
            ) : (
              <View style={styles.uncheckedCircle} />
            )}
          </View>
        </TouchableOpacity>

        {/* Item 3 */}
        <TouchableOpacity
          style={styles.queueCard}
          onPress={() => toggleSelectItem(3)}
          activeOpacity={0.9}
        >
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=200' }}
            style={styles.productThumbnail}
          />
          <View style={styles.queueDetails}>
            <Text style={[styles.productName, { fontSize: dynamicStyles.bodyTextSize }]}>
              Pleated Satin Midi Skirt
            </Text>
            <Text style={[styles.productSku, { fontSize: dynamicStyles.captionTextSize }]}>
              #UTS-7730
            </Text>
            <View style={styles.tagPillsRow}>
              <View style={styles.tagPill}><Text style={styles.tagPillText}>#satin</Text></View>
              <View style={styles.tagPill}><Text style={styles.tagPillText}>#emerald</Text></View>
              <View style={styles.tagPill}><Text style={styles.tagPillText}>#midi</Text></View>
            </View>
          </View>
          <View style={styles.statusIndicatorContainer}>
            {selectedItems.includes(3) ? (
              <View style={styles.loadingProgressSegments}>
                <View style={[styles.loadingSegment, styles.loadingActive]} />
                <View style={styles.loadingSegment} />
                <View style={styles.loadingSegment} />
              </View>
            ) : (
              <View style={styles.uncheckedCircle} />
            )}
          </View>
        </TouchableOpacity>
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
  headerContainer: {
    marginBottom: 16,
  },
  headerTitle: {
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    color: '#64748B',
    marginTop: 2,
    fontWeight: '500',
  },
  batchCard: {
    backgroundColor: '#15131C',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#201C2B',
  },
  batchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  batchHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  batchTitle: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
  liveBadge: {
    backgroundColor: '#261935',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  liveBadgeText: {
    color: '#C084FC',
    fontSize: 11,
    fontWeight: '700',
  },
  progressTrack: {
    height: 6,
    backgroundColor: '#221E2E',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 3,
  },
  progressStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  progressCount: {
    color: '#64748B',
    fontWeight: '500',
  },
  progressPercent: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#1C1926',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  statNumber: {
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 6,
  },
  statLabel: {
    color: '#64748B',
    marginTop: 2,
  },
  featuresRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  featureCard: {
    flex: 1,
    backgroundColor: '#15131C',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#201C2B',
  },
  activeFeatureCard: {
    borderColor: '#8B5CF6',
  },
  featureIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  purpleIconBg: {
    backgroundColor: '#8B5CF6',
  },
  darkIconBg: {
    backgroundColor: '#242030',
  },
  featureTitle: {
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  featureSubtitle: {
    color: '#64748B',
  },
  applierCard: {
    backgroundColor: '#15131C',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#201C2B',
  },
  applierHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  applierTitle: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
  inputWrapper: {
    backgroundColor: '#0D0C12',
    borderWidth: 1,
    borderColor: '#2A2538',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  input: {
    color: '#FFFFFF',
    flex: 1,
    marginRight: 8,
  },
  applierMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  applyToText: {
    color: '#64748B',
  },
  noConflictsText: {
    color: '#10B981',
    fontWeight: '600',
  },
  applyButton: {
    backgroundColor: '#8B5CF6',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  queueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  queueTitle: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
  selectAllText: {
    color: '#8B5CF6',
    fontWeight: '600',
  },
  queueCard: {
    backgroundColor: '#15131C',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#201C2B',
  },
  productThumbnail: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: '#201C2B',
  },
  queueDetails: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  productName: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
  productSku: {
    color: '#64748B',
    marginTop: 2,
    marginBottom: 8,
  },
  tagPillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 4,
  },
  tagPill: {
    backgroundColor: '#231B32',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagPillText: {
    color: '#C084FC',
    fontSize: 11,
    fontWeight: '500',
  },
  statusIndicatorContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 4,
  },
  uncheckedCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#332F42',
  },
  loadingProgressSegments: {
    flexDirection: 'row',
    gap: 3,
  },
  loadingSegment: {
    width: 8,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#2A2538',
  },
  loadingActive: {
    backgroundColor: '#8B5CF6',
  },
});
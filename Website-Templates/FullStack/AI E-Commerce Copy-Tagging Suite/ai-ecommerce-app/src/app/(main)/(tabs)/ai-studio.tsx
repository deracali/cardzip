import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Switch,
  TextInput,
  useWindowDimensions,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {
  Ionicons,
  MaterialCommunityIcons,
  Feather,
  FontAwesome5,
} from '@expo/vector-icons';

export default function AIStudioMediaPage() {
  const { width, height } = useWindowDimensions();

  // Responsive scaling calculations based on standard mobile width (375px)
  const scale = (size: number) => (width / 375) * size;
  const isTablet = width > 600;

  // Dynamic responsive styles
  const dynamicStyles = {
    containerPadding: scale(isTablet ? 24 : 16),
    headerFontSize: Math.min(scale(20), 24),
    titleFontSize: Math.min(scale(14), 16),
    bodyFontSize: Math.min(scale(12), 14),
    captionFontSize: Math.min(scale(10), 12),
    imageHeight: Math.min(height * 0.22, scale(160)),
  };

  // State
  const [computerVisionEnabled, setComputerVisionEnabled] = useState(true);
  const [activeTab, setActiveTab] = useState('SEO Description');
  const [selectedTone, setSelectedTone] = useState('Streetwear');
  const [keywordInput, setKeywordInput] = useState(
    'oversized denim, vintage jacket, casual streetwear'
  );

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
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="chevron-back" size={scale(18)} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.headerTitleContainer}>
            <Text style={[styles.headerTitle, { fontSize: dynamicStyles.headerFontSize }]}>
              AI Studio
            </Text>
            <Text style={[styles.headerSubtitle, { fontSize: dynamicStyles.captionFontSize }]}>
              #UDJ-9021 · Vintage Oversized Denim Jacket
            </Text>
          </View>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="time-outline" size={scale(18)} color="#A855F7" />
          </TouchableOpacity>
        </View>

        {/* Media Carousel / Angles */}
        <View style={styles.mediaRow}>
          <View style={[styles.mediaCard, { height: dynamicStyles.imageHeight }]}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=400' }}
              style={styles.mediaImage}
            />
            <View style={styles.imageBadge}>
              <Text style={styles.badgeText}>Front</Text>
            </View>
          </View>

          <View style={[styles.mediaCard, { height: dynamicStyles.imageHeight }]}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?q=80&w=400' }}
              style={styles.mediaImage}
            />
            <View style={styles.imageBadge}>
              <Text style={styles.badgeText}>Back</Text>
            </View>
          </View>

          <View style={[styles.mediaCard, { height: dynamicStyles.imageHeight }]}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=400' }}
              style={styles.mediaImage}
            />
            <View style={styles.imageBadge}>
              <Text style={styles.badgeText}>Detail</Text>
            </View>
            <TouchableOpacity style={styles.scanOverlayButton}>
              <MaterialCommunityIcons name="line-scan" size={scale(16)} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Computer Vision Toggle Card */}
        <View style={styles.cvCard}>
          <View style={styles.cvLeft}>
            <View style={styles.cvIconContainer}>
              <Ionicons name="eye-outline" size={scale(18)} color="#C084FC" />
            </View>
            <View style={styles.cvTextContainer}>
              <Text style={[styles.cvTitle, { fontSize: dynamicStyles.bodyFontSize }]}>
                Computer Vision analysis
              </Text>
              <Text style={[styles.cvSubtitle, { fontSize: dynamicStyles.captionFontSize }]}>
                3 angles scanned · 14 attributes found
              </Text>
            </View>
          </View>
          <Switch
            value={computerVisionEnabled}
            onValueChange={setComputerVisionEnabled}
            trackColor={{ false: '#262335', true: '#10B981' }}
            thumbColor="#FFFFFF"
          />
        </View>

        {/* Category Selector Tabs */}
        <View style={styles.tabsContainer}>
          {['SEO Description', 'Vision Alt-Text', 'Ad Variants'].map((tab) => {
            const isActive = activeTab === tab;
            return (
            <TouchableOpacity
  key={tab}
  style={[styles.tabButton, isActive && styles.activeTabButton]}
  onPress={() => setActiveTab(tab)}
>
  <Text style={[styles.tabText, isActive && styles.activeTabText]}>
    {tab}
  </Text>
</TouchableOpacity>
            );
          })}
        </View>

        {/* Tone of Voice Selection */}
        <Text style={[styles.sectionHeader, { fontSize: dynamicStyles.captionFontSize }]}>
          TONE OF VOICE
        </Text>
        <View style={styles.pillsRow}>
          {['Luxury', 'Minimalist', 'Energetic', 'Streetwear'].map((tone) => {
            const isSelected = selectedTone === tone;
            return (
              <TouchableOpacity
                key={tone}
                style={[styles.pill, isSelected && styles.selectedPill]}
                onPress={() => setSelectedTone(tone)}
              >
                <Text style={[styles.pillText, isSelected && styles.selectedPillText]}>
                  {tone}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Target Keywords */}
        <Text style={[styles.sectionHeader, { fontSize: dynamicStyles.captionFontSize }]}>
          TARGET KEYWORDS
        </Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.textInput, { fontSize: dynamicStyles.bodyFontSize }]}
            value={keywordInput}
            onChangeText={setKeywordInput}
            placeholderTextColor="#64748B"
          />
        </View>

        {/* Tag Badges */}
        <View style={styles.tagsRow}>
          <View style={styles.tagBadge}>
            <Text style={styles.tagText}>+ y2k denim</Text>
          </View>
          <View style={styles.tagBadge}>
            <Text style={styles.tagText}>+ baggy fit</Text>
          </View>
          <View style={styles.tagBadge}>
            <Text style={styles.tagText}>+ 90s wash</Text>
          </View>
        </View>

        {/* Generated Copy Card */}
        <View style={styles.copyCard}>
          <View style={styles.copyHeader}>
            <View style={styles.copyHeaderLeft}>
              <Ionicons name="sparkles" size={scale(16)} color="#C084FC" />
              <Text style={[styles.copyTitle, { fontSize: dynamicStyles.bodyFontSize }]}>
                Generated copy
              </Text>
            </View>
            <View style={styles.matchBadge}>
              <Text style={styles.matchText}>SEO Match 94/100</Text>
            </View>
          </View>

          <Text style={[styles.copyBody, { fontSize: dynamicStyles.bodyFontSize }]}>
            Effortless '90s attitude, rebuilt for today. Our Vintage Oversized Denim Jacket pairs a washed-blue rinse with roomy drop shoulders and vintage brass hardware — the throw-on layer your streetwear rotation is missing.
          </Text>

          <View style={styles.metaSection}>
            <Text style={[styles.metaLabel, { fontSize: dynamicStyles.captionFontSize }]}>
              META TITLE
            </Text>
            <Text style={[styles.metaValue, { fontSize: dynamicStyles.bodyFontSize }]}>
              Vintage Oversized Denim Jacket — Washed Blue | Urban Thread Co.
            </Text>
          </View>

          <View style={styles.metaSection}>
            <Text style={[styles.metaLabel, { fontSize: dynamicStyles.captionFontSize }]}>
              META DESCRIPTION
            </Text>
            <Text style={[styles.metaValue, { fontSize: dynamicStyles.bodyFontSize }]}>
              Shop the vintage oversized denim jacket in washed blue. 100% cotton, baggy streetwear fit. Free returns.
            </Text>
          </View>

          <View style={styles.cardProgressIndicators}>
            <View style={[styles.progressSegment, styles.activeProgress]} />
            <View style={styles.progressSegment} />
            <View style={styles.progressSegment} />
          </View>
        </View>

        {/* Push & Action Controls */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.pushToShopifyBtn}>
            <Feather name="upload-cloud" size={scale(16)} color="#FFFFFF" />
            <Text style={[styles.pushBtnText, { fontSize: dynamicStyles.bodyFontSize }]}>
              Push to Shopify
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionIconBtn}>
            <Ionicons name="refresh-outline" size={scale(18)} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionIconBtn}>
            <Ionicons name="copy-outline" size={scale(18)} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Vision Alt-Text Preview Section */}
        <Text style={[styles.sectionHeader, { fontSize: dynamicStyles.captionFontSize }]}>
          VISION ALT-TEXT · PREVIEW
        </Text>
        <View style={styles.previewCard}>
          <View style={styles.altTagsRow}>
            <View style={styles.altPill}><Text style={styles.altPillText}>Color: Washed Blue</Text></View>
            <View style={styles.altPill}><Text style={styles.altPillText}>Material: 100% Cotton Denim</Text></View>
          </View>
          <View style={styles.altTagsRow}>
            <View style={styles.altPill}><Text style={styles.altPillText}>Fit: Loose</Text></View>
            <View style={styles.altPill}><Text style={styles.altPillText}>Hardware: Brass</Text></View>
          </View>
          <Text style={[styles.quoteText, { fontSize: dynamicStyles.bodyFontSize }]}>
            "Front view of oversized washed blue denim jacket with vintage brass buttons."
          </Text>
        </View>

        {/* Ad Variants Section */}
        <Text style={[styles.sectionHeader, { fontSize: dynamicStyles.captionFontSize }]}>
          AD VARIANTS · PREVIEW
        </Text>

        {/* Meta Ad */}
        <View style={styles.adCard}>
          <View style={styles.adHeader}>
            <FontAwesome5 name="instagram" size={scale(16)} color="#C084FC" />
            <Text style={[styles.adTitle, { fontSize: dynamicStyles.bodyFontSize }]}>
              Meta (FB/IG)
            </Text>
          </View>
          <Text style={[styles.adBody, { fontSize: dynamicStyles.bodyFontSize }]}>
            POV: the vintage denim jacket that goes with everything. Tap to shop the wash everyone wants.
          </Text>
        </View>

        {/* Google Search Ad */}
        <View style={styles.adCard}>
          <View style={styles.adHeader}>
            <Feather name="search" size={scale(16)} color="#FACC15" />
            <Text style={[styles.adTitle, { fontSize: dynamicStyles.bodyFontSize }]}>
              Google Search
            </Text>
          </View>
          <Text style={[styles.adBody, { fontSize: dynamicStyles.bodyFontSize }]}>
            Vintage Oversized Denim Jacket | Washed Blue — Free Returns
          </Text>
        </View>

        {/* TikTok Script */}
        <View style={styles.adCard}>
          <View style={styles.adHeader}>
            <Ionicons name="musical-notes-outline" size={scale(16)} color="#34D399" />
            <Text style={[styles.adTitle, { fontSize: dynamicStyles.bodyFontSize }]}>
              TikTok Script · 0:15
            </Text>
          </View>
          <Text style={[styles.adBody, { fontSize: dynamicStyles.bodyFontSize }]}>
            Hook: "Stop scrolling — this is THE jacket."{'\n'}
            ➔ try-on ➔ wash close-up ➔ CTA.
          </Text>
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#161420',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    color: '#64748B',
    marginTop: 2,
  },
  mediaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  mediaCard: {
    flex: 1,
    marginHorizontal: 3,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#161420',
    position: 'relative',
  },
  mediaImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(10, 9, 13, 0.75)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  scanOverlayButton: {
    position: 'absolute',
    top: '35%',
    left: '30%',
    backgroundColor: 'rgba(168, 85, 247, 0.7)',
    padding: 8,
    borderRadius: 20,
  },
  cvCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#161420',
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
  },
  cvLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cvIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#231B32',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  cvTextContainer: {
    justifyContent: 'center',
  },
  cvTitle: {
    fontWeight: '600',
    color: '#FFFFFF',
  },
  cvSubtitle: {
    color: '#34D399',
    marginTop: 2,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#161420',
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTabButton: {
    backgroundColor: '#9333EA',
  },
  tabText: {
    color: '#94A3B8',
    fontWeight: '600',
    fontSize: 12,
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  sectionHeader: {
    color: '#64748B',
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 8,
    marginTop: 8,
  },
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  pill: {
    backgroundColor: '#161420',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  selectedPill: {
    backgroundColor: '#9333EA',
  },
  pillText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '500',
  },
  selectedPillText: {
    color: '#FFFFFF',
  },
  inputContainer: {
    backgroundColor: '#161420',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
  },
  textInput: {
    color: '#FFFFFF',
  },
  tagsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  tagBadge: {
    backgroundColor: '#201A33',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  tagText: {
    color: '#A855F7',
    fontSize: 11,
    fontWeight: '600',
  },
  copyCard: {
    backgroundColor: '#161420',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  copyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  copyHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  copyTitle: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
  matchBadge: {
    backgroundColor: '#064E3B',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  matchText: {
    color: '#34D399',
    fontSize: 11,
    fontWeight: '700',
  },
  copyBody: {
    color: '#CBD5E1',
    lineHeight: 20,
    marginBottom: 16,
  },
  metaSection: {
    marginBottom: 12,
  },
  metaLabel: {
    color: '#64748B',
    fontWeight: '700',
    marginBottom: 2,
  },
  metaValue: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  cardProgressIndicators: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 8,
  },
  progressSegment: {
    flex: 1,
    height: 3,
    backgroundColor: '#262335',
    borderRadius: 2,
  },
  activeProgress: {
    backgroundColor: '#A855F7',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  pushToShopifyBtn: {
    flex: 1,
    backgroundColor: '#9333EA',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 10,
  },
  pushBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  actionIconBtn: {
    width: 44,
    height: 44,
    backgroundColor: '#161420',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewCard: {
    backgroundColor: '#161420',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  altTagsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  altPill: {
    backgroundColor: '#222030',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  altPillText: {
    color: '#CBD5E1',
    fontSize: 11,
  },
  quoteText: {
    color: '#FFFFFF',
    fontStyle: 'italic',
    marginTop: 6,
    borderLeftWidth: 2,
    borderLeftColor: '#A855F7',
    paddingLeft: 8,
  },
  adCard: {
    backgroundColor: '#161420',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  adHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  adTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  adBody: {
    color: '#CBD5E1',
    lineHeight: 18,
  },
});
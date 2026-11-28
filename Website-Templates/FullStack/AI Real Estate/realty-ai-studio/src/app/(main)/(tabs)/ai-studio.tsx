import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, Feather, FontAwesome5 } from '@expo/vector-icons';

export default function SocialStudioScreen() {
  const { width, height } = useWindowDimensions();

  // Dynamic scaling functions using screen width and height
  const scaleWidth = (size: number) => (width / 375) * size;
  const scaleHeight = (size: number) => (height / 812) * size;
  const isTablet = width > 600;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header */}
      <View style={[styles.header, { paddingHorizontal: scaleWidth(16), height: scaleHeight(56) }]}>
        <View style={styles.headerLeft}>
          <View
            style={[
              styles.logoBadge,
              {
                width: scaleWidth(32),
                height: scaleWidth(32),
                borderRadius: scaleWidth(8),
              },
            ]}
          >
            <MaterialCommunityIcons name="home-city" size={scaleWidth(18)} color="#FFFFFF" />
          </View>
          <View>
            <Text style={[styles.brandTitle, { fontSize: scaleWidth(14) }]}>RealtyAI Studio</Text>
            <TouchableOpacity style={styles.workspaceSelector} activeOpacity={0.7}>
              <Text style={[styles.workspaceText, { fontSize: scaleWidth(11) }]}>My Workspace</Text>
              <Ionicons name="chevron-down" size={scaleWidth(12)} color="#64748B" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.headerRight}>
          <View style={[styles.creditsBadge, { paddingHorizontal: scaleWidth(10), paddingVertical: scaleHeight(5) }]}>
            <Ionicons name="sparkles" size={scaleWidth(12)} color="#059669" />
            <Text style={[styles.creditsText, { fontSize: scaleWidth(11) }]}>14/20 Left</Text>
          </View>
          <Image
            source={{ uri: 'https://i.pravatar.cc/100?img=12' }}
            style={[
              styles.avatar,
              { width: scaleWidth(32), height: scaleWidth(32), borderRadius: scaleWidth(16) },
            ]}
          />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: scaleWidth(16),
            paddingBottom: scaleHeight(40),
            maxWidth: isTablet ? 600 : '100%',
            alignSelf: isTablet ? 'center' : 'stretch',
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Source Link Banner */}
        <View
          style={[
            styles.linkBanner,
            {
              marginTop: scaleHeight(12),
              paddingHorizontal: scaleWidth(12),
              paddingVertical: scaleHeight(8),
              borderRadius: scaleWidth(20),
            },
          ]}
        >
          <Feather name="link" size={scaleWidth(14)} color="#0F766E" />
          <Text style={[styles.bannerText, { fontSize: scaleWidth(11) }]} numberOfLines={1}>
            Assets auto-generated from: <Text style={styles.bannerTextBold}>742 Evergreen Terrace</Text>
          </Text>
        </View>

        {/* Title Section */}
        <View style={{ marginTop: scaleHeight(16), marginBottom: scaleHeight(16) }}>
          <Text style={[styles.title, { fontSize: scaleWidth(22) }]}>Social Studio</Text>
          <Text style={[styles.subtitle, { fontSize: scaleWidth(13), marginTop: scaleHeight(4) }]}>
            Publish-ready content for every platform
          </Text>
        </View>

        {/* Card 1: Instagram Carousel Container */}
        <View style={[styles.card, { padding: scaleWidth(16), borderRadius: scaleWidth(16) }]}>
          <View style={styles.cardHeader}>
            <View style={styles.platformTitleRow}>
              <View style={[styles.instagramGradientBadge, { width: scaleWidth(28), height: scaleWidth(28) }]}>
                <Ionicons name="logo-instagram" size={scaleWidth(18)} color="#FFFFFF" />
              </View>
              <Text style={[styles.platformName, { fontSize: scaleWidth(14) }]}>
                Instagram Carousel & Story
              </Text>
            </View>
            <View style={[styles.statusBadge, { paddingHorizontal: scaleWidth(8), paddingVertical: scaleHeight(2) }]}>
              <Text style={[styles.statusText, { fontSize: scaleWidth(10) }]}>Ready</Text>
            </View>
          </View>

          <View style={[styles.mediaContainer, { marginTop: scaleHeight(14), height: scaleHeight(210) }]}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
              }}
              style={styles.mediaImage}
              resizeMode="cover"
            />
            <View style={[styles.imageOverlay, { padding: scaleWidth(14) }]}>
              <Text style={[styles.overlayBadgeText, { fontSize: scaleWidth(16) }]}>JUST LISTED</Text>
              <Text style={[styles.overlayAddressText, { fontSize: scaleWidth(11) }]}>
                742 Evergreen Terrace · $850K
              </Text>
            </View>

            <View style={[styles.carouselPagination, { bottom: scaleHeight(10) }]}>
              <View style={[styles.dot, styles.activeDot]} />
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
          </View>

          <View
            style={[
              styles.captionContainer,
              {
                marginTop: scaleHeight(12),
                padding: scaleWidth(12),
                borderRadius: scaleWidth(12),
              },
            ]}
          >
            <Text style={[styles.captionBody, { fontSize: scaleWidth(11), lineHeight: scaleHeight(17) }]}>
              ✨ Dream home alert! 742 Evergreen Terrace just hit the market at $850K. 4 beds · 3.5 baths · mountain views · solar included 🏡
            </Text>
            <Text
              style={[
                styles.hashtags,
                { fontSize: scaleWidth(10), marginTop: scaleHeight(8), lineHeight: scaleHeight(15) },
              ]}
            >
              #JustListed #LuxuryRealEstate #SpringfieldHomes #DreamHome #RealEstate
            </Text>
          </View>

          <View style={[styles.actionRow, { marginTop: scaleHeight(14) }]}>
            <TouchableOpacity
              style={[styles.outlineButton, { height: scaleHeight(38), paddingHorizontal: scaleWidth(12) }]}
              activeOpacity={0.7}
            >
              <Ionicons name="copy-outline" size={scaleWidth(14)} color="#1E293B" />
              <Text style={[styles.outlineButtonText, { fontSize: scaleWidth(11) }]}>Copy Caption</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.outlineButton, { height: scaleHeight(38), paddingHorizontal: scaleWidth(12) }]}
              activeOpacity={0.7}
            >
              <Feather name="download" size={scaleWidth(14)} color="#1E293B" />
              <Text style={[styles.outlineButtonText, { fontSize: scaleWidth(11) }]}>Save Image</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.shareIconButton,
                {
                  width: scaleHeight(38),
                  height: scaleHeight(38),
                  borderRadius: scaleHeight(19),
                },
              ]}
              activeOpacity={0.85}
            >
              <Feather name="share-2" size={scaleWidth(15)} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Card 2: TikTok / Reels Script Container */}
        <View
          style={[
            styles.darkCard,
            {
              padding: scaleWidth(16),
              borderRadius: scaleWidth(16),
              marginTop: scaleHeight(16),
            },
          ]}
        >
          {/* Header */}
          <View style={styles.cardHeader}>
            <View style={styles.platformTitleRow}>
              <View style={[styles.darkIconBadge, { width: scaleWidth(28), height: scaleWidth(28) }]}>
                <Ionicons name="videocam" size={scaleWidth(16)} color="#FFFFFF" />
              </View>
              <Text style={[styles.darkPlatformName, { fontSize: scaleWidth(14) }]}>
                TikTok / Reels Script
              </Text>
            </View>
            <View style={[styles.darkTimeBadge, { paddingHorizontal: scaleWidth(8), paddingVertical: scaleHeight(3) }]}>
              <Text style={[styles.darkTimeText, { fontSize: scaleWidth(10) }]}>30 sec</Text>
            </View>
          </View>

          {/* Script Timeline Items */}
          <View style={{ marginTop: scaleHeight(16) }}>
            {/* Timeline Item 1: Hook */}
            <View style={styles.timelineRow}>
              <View style={styles.timelineLeftColumn}>
                <View style={[styles.timelineDot, { backgroundColor: '#10B981' }]} />
                <Text style={[styles.timelineTimestamp, { fontSize: scaleWidth(9) }]}>0–10s</Text>
              </View>
              <View style={styles.timelineRightColumn}>
                <Text style={[styles.timelineCategory, { color: '#10B981', fontSize: scaleWidth(11) }]}>
                  HOOK
                </Text>
                <Text style={[styles.scriptQuoteText, { fontSize: scaleWidth(11) }]}>
                  "This mountain-view home just dropped at $850K and it's already getting attention..."
                </Text>
              </View>
            </View>

            {/* Timeline Item 2: Tour */}
            <View style={[styles.timelineRow, { marginTop: scaleHeight(12) }]}>
              <View style={styles.timelineLeftColumn}>
                <View style={[styles.timelineDot, { backgroundColor: '#3B82F6' }]} />
                <Text style={[styles.timelineTimestamp, { fontSize: scaleWidth(9) }]}>10–20s</Text>
              </View>
              <View style={styles.timelineRightColumn}>
                <Text style={[styles.timelineCategory, { color: '#3B82F6', fontSize: scaleWidth(11) }]}>
                  TOUR
                </Text>
                <Text style={[styles.scriptQuoteText, { fontSize: scaleWidth(11) }]}>
                  "Step inside: quartz kitchen, soaring ceilings, white oak floors, and a backyard made for entertaining."
                </Text>
              </View>
            </View>

            {/* Timeline Item 3: Call to Action */}
            <View style={[styles.timelineRow, { marginTop: scaleHeight(12) }]}>
              <View style={styles.timelineLeftColumn}>
                <View style={[styles.timelineDot, { backgroundColor: '#F59E0B' }]} />
                <Text style={[styles.timelineTimestamp, { fontSize: scaleWidth(9) }]}>20–30s</Text>
              </View>
              <View style={styles.timelineRightColumn}>
                <Text style={[styles.timelineCategory, { color: '#F59E0B', fontSize: scaleWidth(11) }]}>
                  CALL TO ACTION
                </Text>
                <Text style={[styles.scriptQuoteText, { fontSize: scaleWidth(11) }]}>
                  "DM me or tap the link to book your private tour before it's gone. 🏡"
                </Text>
              </View>
            </View>
          </View>

          {/* Dark Card Action Buttons */}
          <View style={[styles.actionRow, { marginTop: scaleHeight(16) }]}>
            <TouchableOpacity
              style={[
                styles.darkOutlineButton,
                { height: scaleHeight(38), borderRadius: scaleWidth(8) },
              ]}
              activeOpacity={0.7}
            >
              <Ionicons name="copy-outline" size={scaleWidth(14)} color="#FFFFFF" />
              <Text style={[styles.darkOutlineButtonText, { fontSize: scaleWidth(11) }]}>Copy Script</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.darkPrimaryButton,
                { height: scaleHeight(38), borderRadius: scaleWidth(8) },
              ]}
              activeOpacity={0.85}
            >
              <Ionicons name="play" size={scaleWidth(14)} color="#FFFFFF" />
              <Text style={[styles.darkPrimaryButtonText, { fontSize: scaleWidth(11) }]}>Teleprompter</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Card 3: Open House Flyer Container */}
        <View
          style={[
            styles.card,
            {
              padding: scaleWidth(16),
              borderRadius: scaleWidth(16),
              marginTop: scaleHeight(16),
            },
          ]}
        >
          {/* Header */}
          <View style={styles.cardHeader}>
            <View style={styles.platformTitleRow}>
              <View style={[styles.flyerIconBadge, { width: scaleWidth(28), height: scaleWidth(28) }]}>
                <Ionicons name="document-text" size={scaleWidth(16)} color="#0F172A" />
              </View>
              <Text style={[styles.platformName, { fontSize: scaleWidth(14) }]}>
                Open House Flyer
              </Text>
            </View>
            <View style={[styles.pdfBadge, { paddingHorizontal: scaleWidth(8), paddingVertical: scaleHeight(2) }]}>
              <Text style={[styles.pdfBadgeText, { fontSize: scaleWidth(10) }]}>PDF Ready</Text>
            </View>
          </View>

          {/* Aerial Banner Image Preview */}
          <View style={[styles.flyerImageContainer, { marginTop: scaleHeight(14), height: scaleHeight(160) }]}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80',
              }}
              style={styles.mediaImage}
              resizeMode="cover"
            />
            <View style={styles.openHouseBadgeOverlay}>
              <Text style={[styles.openHouseOverlayText, { fontSize: scaleWidth(13) }]}>OPEN HOUSE</Text>
            </View>
          </View>

          {/* Action Row */}
          <View style={[styles.actionRow, { marginTop: scaleHeight(14) }]}>
            <TouchableOpacity
              style={[styles.outlineButton, { height: scaleHeight(38) }]}
              activeOpacity={0.7}
            >
              <Feather name="download" size={scaleWidth(14)} color="#0F172A" />
              <Text style={[styles.outlineButtonText, { fontSize: scaleWidth(11) }]}>Download PDF</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.greenButton, { height: scaleHeight(38) }]}
              activeOpacity={0.85}
            >
              <Feather name="share-2" size={scaleWidth(14)} color="#FFFFFF" />
              <Text style={[styles.greenButtonText, { fontSize: scaleWidth(11) }]}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

   
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBadge: {
    backgroundColor: '#0D9488',
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandTitle: {
    fontWeight: '700',
    color: '#0F172A',
  },
  workspaceSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  workspaceText: {
    color: '#64748B',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  creditsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#D1FAE5',
    borderRadius: 14,
  },
  creditsText: {
    fontWeight: '600',
    color: '#047857',
  },
  avatar: {
    backgroundColor: '#CBD5E1',
  },
  scrollContent: {
    paddingTop: 8,
  },
  linkBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#CCFBF1',
    borderWidth: 1,
    borderColor: '#99F6E4',
  },
  bannerText: {
    color: '#0F766E',
    flex: 1,
  },
  bannerTextBold: {
    fontWeight: '700',
  },
  title: {
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: '#64748B',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  platformTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  instagramGradientBadge: {
    borderRadius: 8,
    backgroundColor: '#E1306C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  platformName: {
    fontWeight: '700',
    color: '#0F172A',
  },
  statusBadge: {
    backgroundColor: '#DCFCE7',
    borderRadius: 6,
  },
  statusText: {
    color: '#166534',
    fontWeight: '600',
  },
  mediaContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#0F172A',
  },
  mediaImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 12,
    left: 0,
    right: 0,
  },
  overlayBadgeText: {
    color: '#FFFFFF',
    fontWeight: '900',
    letterSpacing: 1,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  overlayAddressText: {
    color: '#F8FAFC',
    fontWeight: '500',
    marginTop: 2,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  carouselPagination: {
    position: 'absolute',
    right: 12,
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  activeDot: {
    backgroundColor: '#FFFFFF',
    width: 8,
  },
  captionContainer: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  captionBody: {
    color: '#334155',
  },
  hashtags: {
    color: '#0D9488',
    fontWeight: '500',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  outlineButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  outlineButtonText: {
    fontWeight: '600',
    color: '#1E293B',
  },
  shareIconButton: {
    backgroundColor: '#F43F5E',
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* Dark Script Card Styles */
  darkCard: {
    backgroundColor: '#18181B',
  },
  darkIconBadge: {
    borderRadius: 8,
    backgroundColor: '#27272A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  darkPlatformName: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
  darkTimeBadge: {
    backgroundColor: '#27272A',
    borderRadius: 6,
  },
  darkTimeText: {
    color: '#A1A1AA',
    fontWeight: '600',
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  timelineLeftColumn: {
    alignItems: 'center',
    width: 32,
  },
  timelineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  timelineTimestamp: {
    color: '#A1A1AA',
    marginTop: 4,
    fontWeight: '500',
  },
  timelineRightColumn: {
    flex: 1,
  },
  timelineCategory: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  scriptQuoteText: {
    color: '#E4E4E7',
    marginTop: 2,
    fontWeight: '400',
    lineHeight: 18,
  },
  darkOutlineButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#3F3F46',
    backgroundColor: 'transparent',
  },
  darkOutlineButtonText: {
    fontWeight: '600',
    color: '#FFFFFF',
  },
  darkPrimaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#059669',
  },
  darkPrimaryButtonText: {
    fontWeight: '600',
    color: '#FFFFFF',
  },

  /* Open House Flyer Card Styles */
  flyerIconBadge: {
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pdfBadge: {
    backgroundColor: '#D1FAE5',
    borderRadius: 6,
  },
  pdfBadgeText: {
    color: '#059669',
    fontWeight: '600',
  },
  flyerImageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  openHouseBadgeOverlay: {
    position: 'absolute',
    backgroundColor: '#0D9488',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 6,
  },
  openHouseOverlayText: {
    color: '#FFFFFF',
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  greenButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 8,
    backgroundColor: '#0D9488',
  },
  greenButtonText: {
    fontWeight: '600',
    color: '#FFFFFF',
  },

  /* Bottom Navigation Styles */
  bottomTabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  tabLabel: {
    color: '#64748B',
    fontWeight: '500',
  },
  tabLabelActive: {
    color: '#0D9488',
    fontWeight: '700',
  },
});
import React, { useState } from 'react';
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
  FlatList,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, Feather, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';


// Mock Media Items
const MEDIA_ITEMS = [
  {
    id: '1',
    title: 'Living Room View',
    category: 'Photos',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
    tag: 'Main',
  },
  {
    id: '2',
    title: 'Kitchen & Island',
    category: 'Photos',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80',
    tag: 'Interior',
  },
  {
    id: '3',
    title: 'Property Walkthrough',
    category: 'Videos',
    type: 'video',
    url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80',
    duration: '2:15',
  },
  {
    id: '4',
    title: 'Primary Suite',
    category: 'Photos',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&auto=format&fit=crop&q=80',
    tag: 'Bedroom',
  },
  {
    id: '5',
    title: '3D Floor Plan',
    category: 'Floor Plans',
    type: 'document',
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=80',
    tag: 'PDF',
  },
  {
    id: '6',
    title: 'Aerial View',
    category: 'Drone',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&auto=format&fit=crop&q=80',
    tag: 'Exterior',
  },
];

const CATEGORIES = ['All Assets', 'Photos', 'Videos', 'Drone', 'Floor Plans'];

export default function MediaScreen() {
  const { width, height } = useWindowDimensions();
  const [selectedCategory, setSelectedCategory] = useState('All Assets');
    const router = useRouter();
  // Dynamic scaling functions based on viewport dimensions
  const scaleWidth = (size: number) => (width / 375) * size;
  const scaleHeight = (size: number) => (height / 812) * size;

  // Responsive grid layout calculation
  const numColumns = width > 768 ? 3 : width > 480 ? 2 : 2;
  const cardSpacing = scaleWidth(12);
  const maxContentWidth = width > 900 ? 850 : width;
  const containerPadding = scaleWidth(16);
  const cardWidth = (maxContentWidth - containerPadding * 2 - cardSpacing * (numColumns - 1)) / numColumns;

  // Filter items based on active tab
  const filteredMedia = selectedCategory === 'All Assets' 
    ? MEDIA_ITEMS 
    : MEDIA_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header Bar */}
      <View style={[styles.header, { paddingHorizontal: scaleWidth(16), height: scaleHeight(56) }]}>
        <View style={styles.headerLeft}>
          <View style={[styles.logoBadge, { width: scaleWidth(32), height: scaleWidth(32), borderRadius: scaleWidth(8) }]}>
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
            style={[styles.avatar, { width: scaleWidth(32), height: scaleWidth(32), borderRadius: scaleWidth(16) }]}
          />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: containerPadding,
            paddingBottom: scaleHeight(40),
            maxWidth: maxContentWidth,
            alignSelf: 'center',
            width: '100%',
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Banner Link */}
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
            Media assets for: <Text style={styles.bannerTextBold}>742 Evergreen Terrace</Text>
          </Text>
        </View>

        {/* Title Section & Quick Action Button */}
        <View style={[styles.titleContainer, { marginTop: scaleHeight(16), marginBottom: scaleHeight(16) }]}>
          <View>
            <Text style={[styles.title, { fontSize: scaleWidth(22) }]}>Media Gallery</Text>
            <Text style={[styles.subtitle, { fontSize: scaleWidth(13), marginTop: scaleHeight(4) }]}>
              {MEDIA_ITEMS.length} Assets ready to share
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.uploadButton,
              { height: scaleHeight(36), paddingHorizontal: scaleWidth(12), borderRadius: scaleWidth(8) },
            ]}
            activeOpacity={0.85}
            onPress={() => router.push('/home')}
          >
            <Feather name="upload-cloud" size={scaleWidth(14)} color="#FFFFFF" />
            <Text style={[styles.uploadButtonText, { fontSize: scaleWidth(11) }]}>Upload</Text>
          </TouchableOpacity>
        </View>

        {/* Categories Bar */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.categoryScroll, { marginBottom: scaleHeight(16) }]}
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={[
                  styles.categoryChip,
                  {
                    paddingHorizontal: scaleWidth(14),
                    paddingVertical: scaleHeight(6),
                    borderRadius: scaleWidth(20),
                  },
                  isActive ? styles.activeCategoryChip : styles.inactiveCategoryChip,
                ]}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    { fontSize: scaleWidth(11) },
                    isActive ? styles.activeCategoryText : styles.inactiveCategoryText,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Responsive Media Asset Grid */}
  <View style={styles.gridContainer}>
  {filteredMedia.map((item) => (
    <View
      key={item.id}
      style={[
        styles.mediaCard,
        {
          width: cardWidth,
          marginBottom: cardSpacing,
          borderRadius: scaleWidth(12),
        },
      ]}
    >
      {/* 1. Wrap the Image Preview in a TouchableOpacity to trigger navigation */}
     <TouchableOpacity
  activeOpacity={0.9}
  onPress={() =>
    router.push({
      pathname: '/(main)/[id]',
      params: { id: item.id },
    })
  }
  style={[styles.cardImageWrapper, { height: scaleHeight(130) }]}
>
        <Image source={{ uri: item.url }} style={styles.cardImage} resizeMode="cover" />

        {/* Overlays: Tag or Video Icon */}
        {item.type === 'video' ? (
          <View style={styles.playButtonOverlay}>
            <Ionicons name="play" size={scaleWidth(18)} color="#FFFFFF" />
          </View>
        ) : (
          <View style={[styles.tagBadge, { paddingHorizontal: scaleWidth(6), paddingVertical: scaleHeight(2) }]}>
            <Text style={[styles.tagText, { fontSize: scaleWidth(9) }]}>{item.tag}</Text>
          </View>
        )}

        {item.duration && (
          <View style={[styles.durationBadge, { paddingHorizontal: scaleWidth(6), paddingVertical: scaleHeight(2) }]}>
            <Text style={[styles.durationText, { fontSize: scaleWidth(9) }]}>{item.duration}</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* Card Meta & Actions */}
      <View style={[styles.cardContent, { padding: scaleWidth(10) }]}>
        {/* 2. Optional: Allow tapping the title text to navigate as well */}
      <TouchableOpacity 
  activeOpacity={0.7} 
  onPress={() => router.push(`/(main)/${item.id}` as any)}
>
  <Text style={[styles.cardTitle, { fontSize: scaleWidth(12) }]} numberOfLines={1}>
    {item.title}
  </Text>
</TouchableOpacity>

        {/* Action buttons remain independent and won't trigger page navigation */}
        <View style={[styles.cardActionRow, { marginTop: scaleHeight(8) }]}>
          <TouchableOpacity
            style={[styles.cardIconButton, { width: scaleWidth(28), height: scaleWidth(28), borderRadius: scaleWidth(6) }]}
            activeOpacity={0.7}
          >
            <Feather name="download" size={scaleWidth(12)} color="#475569" />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.cardIconButton, { width: scaleWidth(28), height: scaleWidth(28), borderRadius: scaleWidth(6) }]}
            activeOpacity={0.7}
          >
            <Feather name="share-2" size={scaleWidth(12)} color="#475569" />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.cardIconButton, { width: scaleWidth(28), height: scaleWidth(28), borderRadius: scaleWidth(6) }]}
            activeOpacity={0.7}
          >
            <Ionicons name="ellipsis-horizontal" size={scaleWidth(12)} color="#475569" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  ))}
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
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: '#64748B',
  },
  uploadButton: {
    backgroundColor: '#0D9488',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  uploadButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  categoryScroll: {
    gap: 8,
  },
  categoryChip: {
    borderWidth: 1,
  },
  activeCategoryChip: {
    backgroundColor: '#0D9488',
    borderColor: '#0D9488',
  },
  inactiveCategoryChip: {
    backgroundColor: '#FFFFFF',
    borderColor: '#CBD5E1',
  },
  categoryChipText: {
    fontWeight: '600',
  },
  activeCategoryText: {
    color: '#FFFFFF',
  },
  inactiveCategoryText: {
    color: '#475569',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  mediaCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  cardImageWrapper: {
    width: '100%',
    backgroundColor: '#1E293B',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  tagBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    borderRadius: 4,
  },
  tagText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 4,
  },
  durationText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  playButtonOverlay: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(13, 148, 136, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 2,
  },
  cardContent: {
    backgroundColor: '#FFFFFF',
  },
  cardTitle: {
    fontWeight: '700',
    color: '#0F172A',
  },
  cardActionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 6,
  },
  cardIconButton: {
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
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
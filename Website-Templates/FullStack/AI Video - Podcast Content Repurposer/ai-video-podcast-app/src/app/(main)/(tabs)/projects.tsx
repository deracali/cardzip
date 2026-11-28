import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  useWindowDimensions,
  Platform,
  StatusBar,
  Image,
} from 'react-native';
import {
  Ionicons,
  Feather,
  MaterialCommunityIcons,
} from '@expo/vector-icons';
import { useRouter } from 'expo-router';


// Sample projects data
const PROJECTS_DATA = [
  {
    id: '1',
    title: 'Scaling SaaS to $10M ARR',
    source: 'YouTube Video',
    duration: '1h 14m',
    assetsCount: 9,
    status: 'Completed',
    date: '2 hours ago',
    thumbnail: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600',
    type: 'Podcast',
  },
  {
    id: '2',
    title: 'AI Product Design Playbook',
    source: 'MP3 Audio',
    duration: '42m',
    assetsCount: 6,
    status: 'Processing',
    progress: 74,
    date: 'Yesterday',
    thumbnail: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400',
    type: 'Audio',
  },
  {
    id: '3',
    title: 'Product-Led Growth Webinar',
    source: 'YouTube Video',
    duration: '58m',
    assetsCount: 12,
    status: 'Completed',
    date: '3 days ago',
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    type: 'Webinar',
  },
  {
    id: '4',
    title: 'Founder Secrets & Fundraising',
    source: 'MP4 Upload',
    duration: '35m',
    assetsCount: 5,
    status: 'Completed',
    date: 'Sep 5, 2026',
    thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    type: 'Video',
  },
];

export default function ProjectsScreen() {
   const router = useRouter();
  const { width } = useWindowDimensions();

  // Dynamic scaling helper
  const scale = (size: number) => (width / 375) * size;

  // States
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filterTabs = ['All', 'Completed', 'Processing', 'Drafts'];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: scale(40) }}
      showsVerticalScrollIndicator={false}
    >
      {/* ---------------- 1. HEADER SECTION ---------------- */}
      <View style={[styles.header, { paddingHorizontal: scale(16) }]}>
        <View>
          <Text style={[styles.pageTitle, { fontSize: scale(20) }]}>Projects</Text>
          <Text style={[styles.pageSubtitle, { fontSize: scale(11), marginTop: scale(2) }]}>
            Manage and organize your repurposed content
          </Text>
        </View>
<TouchableOpacity 
  style={[styles.newProjectBtn, { paddingHorizontal: scale(12), paddingVertical: scale(8), borderRadius: scale(10) }]}
  onPress={() => router.push('/(main)/pages/CreateProjectScreen')}
>
  <Feather name="plus" size={scale(16)} color="#000" />
  <Text style={{ color: '#000', fontSize: scale(11), fontWeight: 'bold', marginLeft: scale(4) }}>
    New Project
  </Text>
</TouchableOpacity>
      </View>

      {/* ---------------- 2. STORAGE & USAGE BAR ---------------- */}
      <View style={[styles.card, { marginHorizontal: scale(16), marginTop: scale(16), padding: scale(12), borderRadius: scale(12) }]}>
        <View style={styles.rowBetween}>
          <View style={styles.rowCenter}>
            <MaterialCommunityIcons name="harddisk" size={scale(16)} color="#F59E0B" />
            <Text style={{ color: '#FFF', fontSize: scale(11), fontWeight: '600', marginLeft: scale(6) }}>
              Storage Usage
            </Text>
          </View>
          <Text style={{ color: '#9CA3AF', fontSize: scale(10) }}>14.2 GB / 25 GB used</Text>
        </View>
        <View style={[styles.progressBarBg, { height: scale(4), marginTop: scale(8) }]}>
          <View style={[styles.progressBarFill, { width: '56.8%' }]} />
        </View>
      </View>

      {/* ---------------- 3. SEARCH & FILTERS ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(16) }}>
        <View style={styles.rowCenter}>
          <View style={[styles.searchBox, { flex: 1, height: scale(38), borderRadius: scale(10), paddingHorizontal: scale(10) }]}>
            <Ionicons name="search" size={scale(16)} color="#6B7280" />
            <TextInput
              placeholder="Search projects..."
              placeholderTextColor="#6B7280"
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={[styles.searchInput, { fontSize: scale(12), marginLeft: scale(8) }]}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={scale(16)} color="#6B7280" />
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity style={[styles.filterIconBtn, { width: scale(38), height: scale(38), borderRadius: scale(10), marginLeft: scale(8) }]}>
            <Feather name="sliders" size={scale(16)} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ marginTop: scale(12) }}
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveFilter(tab)}
                style={[
                  styles.filterChip,
                  isActive ? styles.filterChipActive : styles.filterChipInactive,
                  { paddingHorizontal: scale(14), paddingVertical: scale(6), borderRadius: scale(20), marginRight: scale(8) },
                ]}
              >
                <Text style={{ color: isActive ? '#000' : '#9CA3AF', fontSize: scale(11), fontWeight: '600' }}>
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* ---------------- 4. PROJECTS LIST ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(16) }}>
        {PROJECTS_DATA.map((project) => (
          <TouchableOpacity
            key={project.id}
            activeOpacity={0.8}
            style={[styles.projectCard, { padding: scale(12), borderRadius: scale(14), marginBottom: scale(12) }]}
          >
            <View style={styles.rowCenter}>
              {/* Thumbnail */}
              <View style={[styles.thumbContainer, { width: scale(80), height: scale(80), borderRadius: scale(10) }]}>
                <Image
                  source={{ uri: project.thumbnail }}
                  style={[styles.thumbnail, { borderRadius: scale(10) }]}
                />
                <View style={[styles.typeBadge, { paddingHorizontal: scale(4), paddingVertical: scale(2), borderRadius: scale(4) }]}>
                  <Text style={{ color: '#FFF', fontSize: scale(8), fontWeight: 'bold' }}>{project.type}</Text>
                </View>
              </View>

              {/* Details */}
              <View style={{ flex: 1, marginLeft: scale(12) }}>
                <View style={styles.rowBetween}>
                  <Text numberOfLines={1} style={[styles.projectTitle, { flex: 1, fontSize: scale(13) }]}>
                    {project.title}
                  </Text>
                  <TouchableOpacity>
                    <Feather name="more-vertical" size={scale(16)} color="#6B7280" />
                  </TouchableOpacity>
                </View>

                <View style={[styles.rowCenter, { marginTop: scale(4) }]}>
                  <Feather name="video" size={scale(11)} color="#6B7280" />
                  <Text style={{ color: '#6B7280', fontSize: scale(10), marginLeft: scale(4) }}>
                    {project.source}  •  {project.duration}
                  </Text>
                </View>

                {/* Status or Progress */}
                {project.status === 'Processing' ? (
                  <View style={{ marginTop: scale(8) }}>
                    <View style={styles.rowBetween}>
                      <Text style={{ color: '#F59E0B', fontSize: scale(10), fontWeight: '600' }}>Processing...</Text>
                      <Text style={{ color: '#F59E0B', fontSize: scale(10), fontWeight: 'bold' }}>{project.progress}%</Text>
                    </View>
                    <View style={[styles.progressBarBg, { height: scale(3), marginTop: scale(4) }]}>
                    <View style={[styles.progressBarFill, { width: `${project.progress ?? 0}%` }]} />
                    </View>
                  </View>
                ) : (
                  <View style={[styles.rowBetween, { marginTop: scale(10) }]}>
                    <View style={[styles.assetBadge, { paddingHorizontal: scale(6), paddingVertical: scale(2), borderRadius: scale(6) }]}>
                      <Ionicons name="sparkles" size={scale(10)} color="#F59E0B" />
                      <Text style={{ color: '#FFF', fontSize: scale(9), fontWeight: 'bold', marginLeft: scale(3) }}>
                        {project.assetsCount} Assets
                      </Text>
                    </View>
                    <Text style={{ color: '#6B7280', fontSize: scale(9) }}>{project.date}</Text>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

// ---------------- STYLES ----------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090A0C',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Header Styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 50,
  },
  pageTitle: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  pageSubtitle: {
    color: '#6B7280',
  },
  newProjectBtn: {
    backgroundColor: '#F59E0B',
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Card & Storage
  card: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
  },
  progressBarBg: {
    backgroundColor: '#1A1D24',
    borderRadius: 2,
    width: '100%',
    overflow: 'hidden',
  },
  progressBarFill: {
    backgroundColor: '#F59E0B',
    height: '100%',
  },

  // Search & Filters
  searchBox: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    color: '#FFF',
  },
  filterIconBtn: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterChip: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterChipActive: {
    backgroundColor: '#F59E0B',
  },
  filterChipInactive: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
  },

  // Project List Items
  projectCard: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
  },
  thumbContainer: {
    position: 'relative',
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  typeBadge: {
    position: 'absolute',
    top: 4,
    left: 4,
    backgroundColor: 'rgba(0,0,0,0.65)',
  },
  projectTitle: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  assetBadge: {
    backgroundColor: '#1A1D24',
    flexDirection: 'row',
    alignItems: 'center',
  },
});
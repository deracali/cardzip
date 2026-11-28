import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  StatusBar,
  ImageBackground,
  TouchableOpacity,
  TextInput,
  useWindowDimensions,
  Platform,
  Image,
} from 'react-native';
import {
  Ionicons,
  Feather,
  MaterialCommunityIcons,
  FontAwesome5,
  SimpleLineIcons,
} from '@expo/vector-icons';


export default function RemixDashboard() {
  const { width } = useWindowDimensions();

  // Responsive scaling helper function (based on standard 375px screen width)
  const scale = (size: number) => (width / 375) * size;

  // Selected asset tab state
  const [activeAssetTab, setActiveAssetTab] = useState('Short Clips');
  const [activeThreadPlatform, setActiveThreadPlatform] = useState('X Thread');
  const [activeBlogStyle, setActiveBlogStyle] = useState('Engaging');
  const [activeSubtitleStyle, setActiveSubtitleStyle] = useState('HORMOZI');

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: scale(40) }}
      showsVerticalScrollIndicator={false}
    >
      {/* ---------------- 1. HEADER SECTION ---------------- */}
      <View style={[styles.header, { paddingHorizontal: scale(16), paddingTop: scale(16) }]}>
        <View style={styles.headerLeft}>
          <View style={[styles.logoBadge, { width: scale(38), height: scale(38), borderRadius: scale(10) }]}>
            <Text style={[styles.logoText, { fontSize: scale(20) }]}>R</Text>
          </View>
          <View style={{ marginLeft: scale(10) }}>
            <Text style={[styles.headerTitle, { fontSize: scale(16) }]}>RemixAI</Text>
            <Text style={[styles.headerSubtitle, { fontSize: scale(11) }]}>Content Repurposer</Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity style={[styles.iconBtn, { width: scale(36), height: scale(36), borderRadius: scale(18) }]}>
            <Ionicons name="search" size={scale(18)} color="#E5E7EB" />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.iconBtn, { width: scale(36), height: scale(36), borderRadius: scale(18), marginLeft: scale(8) }]}>
            <Ionicons name="notifications-outline" size={scale(18)} color="#E5E7EB" />
            <View style={[styles.badgeNotification, { width: scale(14), height: scale(14), borderRadius: scale(7) }]}>
              <Text style={{ color: '#000', fontSize: scale(9), fontWeight: 'bold' }}>2</Text>
            </View>
          </TouchableOpacity>

        <View style={[styles.profileContainer, { marginLeft: scale(8) }]}>
  <Image
    source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' }}
    style={[styles.avatar, { width: scale(36), height: scale(36), borderRadius: scale(18) }]}
  />
  <View style={[styles.proBadge, { paddingHorizontal: scale(4), paddingVertical: scale(1), borderRadius: scale(4), marginTop: scale(3) }]}>
    <Text style={{ color: '#000', fontSize: scale(8), fontWeight: 'bold' }}>⚡ PRO</Text>
  </View>
</View>
        </View>
      </View>

      {/* ---------------- 2. ACTIVE SOURCE CARD ---------------- */}
      <View style={[styles.card, { marginHorizontal: scale(16), marginTop: scale(16), padding: scale(14), borderRadius: scale(16) }]}>
        <View style={styles.rowBetween}>
          <View style={styles.rowCenter}>
            <View style={[styles.greenDot, { width: scale(8), height: scale(8), borderRadius: scale(4) }]} />
            <Text style={[styles.sectionTag, { fontSize: scale(11), marginLeft: scale(6) }]}>ACTIVE SOURCE</Text>
          </View>
          <TouchableOpacity style={styles.rowCenter}>
            <Text style={[styles.orangeLink, { fontSize: scale(12) }]}>Replace</Text>
            <Feather name="chevron-right" size={scale(14)} color="#F59E0B" />
          </TouchableOpacity>
        </View>

        {/* Video Preview Frame */}
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600' }}
          style={[styles.videoBanner, { height: scale(150), borderRadius: scale(12), marginTop: scale(12) }]}
          imageStyle={{ borderRadius: scale(12) }}
        >
          <View style={styles.videoOverlay}>
            <View style={styles.rowBetween}>
              <View style={[styles.ytTag, { paddingHorizontal: scale(8), paddingVertical: scale(4), borderRadius: scale(6) }]}>
                <Ionicons name="logo-youtube" size={scale(12)} color="#FFF" />
                <Text style={{ color: '#FFF', fontSize: scale(10), fontWeight: 'bold', marginLeft: scale(4) }}>YouTube</Text>
              </View>
              <View style={[styles.timeBadge, { paddingHorizontal: scale(6), paddingVertical: scale(3), borderRadius: scale(4) }]}>
                <Ionicons name="time-outline" size={scale(11)} color="#FFF" />
                <Text style={{ color: '#FFF', fontSize: scale(10), marginLeft: scale(3) }}>1h 14m</Text>
              </View>
            </View>

            <View style={styles.centerPlay}>
              <View style={[styles.playBtn, { width: scale(44), height: scale(44), borderRadius: scale(22) }]}>
                <Ionicons name="play" size={scale(20)} color="#000" style={{ marginLeft: scale(3) }} />
              </View>
            </View>

            <View>
              <Text style={[styles.videoTitle, { fontSize: scale(13) }]}>Ep. 42: Scaling SaaS to $10M ARR</Text>
              <View style={[styles.progressBarBg, { height: scale(4), marginTop: scale(6) }]}>
                <View style={[styles.progressBarFill, { width: '88%' }]} />
              </View>
              <Text style={[styles.progressText, { fontSize: scale(9), marginTop: scale(2) }]}>88% analyzed</Text>
            </View>
          </View>
        </ImageBackground>

        {/* Input & Format Selector */}
        <View style={[styles.rowCenter, { marginTop: scale(12) }]}>
          <View style={[styles.urlInput, { flex: 1, height: scale(36), borderRadius: scale(10), paddingHorizontal: scale(10) }]}>
            <Feather name="link" size={scale(12)} color="#6B7280" />
            <Text numberOfLines={1} style={[styles.urlText, { fontSize: scale(11), marginLeft: scale(6) }]}>
              youtube.com/watch?v=saas42...
            </Text>
          </View>

          <TouchableOpacity style={[styles.formatChip, styles.formatActive, { height: scale(36), paddingHorizontal: scale(10), borderRadius: scale(10), marginLeft: scale(8) }]}>
            <MaterialCommunityIcons name="podcast" size={scale(14)} color="#F59E0B" />
            <Text style={[styles.formatChipText, { color: '#F59E0B', fontSize: scale(11), marginLeft: scale(4) }]}>MP3</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.formatChip, { height: scale(36), paddingHorizontal: scale(10), borderRadius: scale(10), marginLeft: scale(6) }]}>
            <Ionicons name="videocam-outline" size={scale(14)} color="#9CA3AF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* ---------------- 3. GENERATED ASSETS TABS ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(20) }}>
        <View style={styles.rowBetween}>
          <Text style={[styles.sectionTitle, { fontSize: scale(15) }]}>Generated Assets</Text>
          <TouchableOpacity>
            <Text style={[styles.orangeLink, { fontSize: scale(12) }]}>View all</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.rowBetween, { marginTop: scale(10) }]}>
          {[
            { id: 'Short Clips', count: '4', icon: 'film-outline' },
            { id: 'Blog Post', count: '1', icon: 'document-text-outline' },
            { id: 'Newsletter', count: '1', icon: 'mail-outline' },
            { id: 'Social Threads', count: '3', icon: 'chatbubbles-outline' },
          ].map((item) => {
            const isActive = activeAssetTab === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => setActiveAssetTab(item.id)}
                style={[
                  styles.assetTabCard,
                  isActive ? styles.assetTabActive : styles.assetTabInactive,
                  { width: '23.5%', paddingVertical: scale(10), borderRadius: scale(10) },
                ]}
              >
                <View style={styles.rowCenter}>
                  <Ionicons name={item.icon as any} size={scale(12)} color={isActive ? '#000' : '#9CA3AF'} />
                  <Text style={[styles.assetCount, { fontSize: scale(11), color: isActive ? '#000' : '#FFF', marginLeft: scale(3) }]}>
                    {item.count}
                  </Text>
                </View>
                <Text numberOfLines={1} style={[styles.assetLabel, { fontSize: scale(10), color: isActive ? '#000' : '#9CA3AF', marginTop: scale(4) }]}>
                  {item.id}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* ---------------- 4. SHORT CLIPS HORIZONTAL / GRID LIST ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(20) }}>
        <View style={styles.rowBetween}>
          <View style={styles.rowCenter}>
            <Text style={[styles.sectionTitle, { fontSize: scale(15) }]}>Short Clips</Text>
            <View style={[styles.aiBadge, { paddingHorizontal: scale(6), paddingVertical: scale(2), borderRadius: scale(10), marginLeft: scale(8) }]}>
              <MaterialCommunityIcons name="rhombus-split" size={scale(10)} color="#F59E0B" />
              <Text style={{ color: '#F59E0B', fontSize: scale(9), fontWeight: 'bold', marginLeft: scale(3) }}>AI ranked</Text>
            </View>
          </View>
          <View style={styles.rowCenter}>
            <MaterialCommunityIcons name="swap-horizontal" size={scale(14)} color="#9CA3AF" />
            <Text style={{ color: '#9CA3AF', fontSize: scale(11), marginLeft: scale(4) }}>Swipe</Text>
          </View>
        </View>

        <View style={[styles.rowBetween, { marginTop: scale(12) }]}>
          {/* Clip Card 1 */}
          <View style={[styles.clipCard, { width: '48.5%', borderRadius: scale(14) }]}>
            <ImageBackground
              source={{ uri: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400' }}
              style={[styles.clipBg, { height: scale(190) }]}
              imageStyle={{ borderRadius: scale(14) }}
            >
              <View style={styles.clipOverlay}>
                <View style={styles.rowBetween}>
                  <View style={[styles.scoreBadge, { paddingHorizontal: scale(6), paddingVertical: scale(2), borderRadius: scale(6) }]}>
                    <MaterialCommunityIcons name="rhombus-split" size={scale(10)} color="#F59E0B" />
                    <Text style={{ color: '#FFF', fontSize: scale(10), fontWeight: 'bold', marginLeft: scale(3) }}>98/100</Text>
                  </View>
                  <View style={[styles.timeTag, { paddingHorizontal: scale(6), paddingVertical: scale(2), borderRadius: scale(6) }]}>
                    <Ionicons name="time-outline" size={scale(10)} color="#FFF" />
                    <Text style={{ color: '#FFF', fontSize: scale(9), marginLeft: scale(2) }}>0:45</Text>
                  </View>
                </View>

                <View style={{ marginTop: scale(40) }}>
                  <View style={[styles.highlightTextBg, { paddingHorizontal: scale(6), paddingVertical: scale(2) }]}>
                    <Text style={[styles.clipTextHighlight, { fontSize: scale(11) }]}>The secret to</Text>
                  </View>
                  <View style={[styles.highlightTextYellow, { paddingHorizontal: scale(6), paddingVertical: scale(2), alignSelf: 'flex-start', marginTop: scale(2) }]}>
                    <Text style={[styles.clipTextYellow, { fontSize: scale(11) }]}>viral growth is...</Text>
                  </View>
                </View>

                <View style={styles.rowBetween}>
                  <View style={styles.rowCenter}>
                    <View style={[styles.greenDot, { width: scale(6), height: scale(6), borderRadius: scale(3) }]} />
                    <Text style={{ color: '#FFF', fontSize: scale(9), fontWeight: 'bold', marginLeft: scale(4) }}>Ready</Text>
                  </View>
                  <TouchableOpacity style={[styles.smallPlayBtn, { width: scale(28), height: scale(28), borderRadius: scale(14) }]}>
                    <Ionicons name="play" size={scale(12)} color="#FFF" style={{ marginLeft: scale(2) }} />
                  </TouchableOpacity>
                </View>
              </View>
            </ImageBackground>

            <View style={{ padding: scale(8) }}>
              <Text numberOfLines={1} style={[styles.clipTitle, { fontSize: scale(11) }]}>The $10M mindset s...</Text>
              <Text style={[styles.clipDuration, { fontSize: scale(10), marginTop: scale(2) }]}>04:12 - 04:58</Text>

              <View style={[styles.rowBetween, { marginTop: scale(8) }]}>
                <TouchableOpacity style={[styles.clipMetaChip, { paddingHorizontal: scale(6), paddingVertical: scale(3), borderRadius: scale(6) }]}>
                  <MaterialCommunityIcons name="subtitles-outline" size={scale(10)} color="#FFF" />
                  <Text style={{ color: '#FFF', fontSize: scale(9), marginLeft: scale(3) }}>Captions</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.clipMetaChip, { paddingHorizontal: scale(6), paddingVertical: scale(3), borderRadius: scale(6) }]}>
                  <Feather name="download" size={scale(10)} color="#FFF" />
                  <Text style={{ color: '#FFF', fontSize: scale(9), marginLeft: scale(3) }}>1080p</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.amberSquare, { width: scale(22), height: scale(22), borderRadius: scale(6) }]}>
                  <Ionicons name="musical-notes" size={scale(11)} color="#000" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Clip Card 2 */}
          <View style={[styles.clipCard, { width: '48.5%', borderRadius: scale(14) }]}>
            <ImageBackground
              source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400' }}
              style={[styles.clipBg, { height: scale(190) }]}
              imageStyle={{ borderRadius: scale(14) }}
            >
              <View style={styles.clipOverlay}>
                <View style={styles.rowBetween}>
                  <View style={[styles.scoreBadge, { paddingHorizontal: scale(6), paddingVertical: scale(2), borderRadius: scale(6) }]}>
                    <MaterialCommunityIcons name="rhombus-split" size={scale(10)} color="#F59E0B" />
                    <Text style={{ color: '#FFF', fontSize: scale(10), fontWeight: 'bold', marginLeft: scale(3) }}>91/100</Text>
                  </View>
                  <View style={[styles.timeTag, { paddingHorizontal: scale(6), paddingVertical: scale(2), borderRadius: scale(6) }]}>
                    <Ionicons name="time-outline" size={scale(10)} color="#FFF" />
                    <Text style={{ color: '#FFF', fontSize: scale(9), marginLeft: scale(2) }}>0:38</Text>
                  </View>
                </View>

                <View style={{ marginTop: scale(40) }}>
                  <View style={[styles.highlightTextBg, { paddingHorizontal: scale(6), paddingVertical: scale(2) }]}>
                    <Text style={[styles.clipTextHighlight, { fontSize: scale(11) }]}>Churn is silent</Text>
                  </View>
                  <View style={[styles.highlightTextYellow, { paddingHorizontal: scale(6), paddingVertical: scale(2), alignSelf: 'flex-start', marginTop: scale(2) }]}>
                    <Text style={[styles.clipTextYellow, { fontSize: scale(11) }]}>revenue killer</Text>
                  </View>
                </View>

                <View style={styles.rowBetween}>
                  <View style={styles.rowCenter}>
                    <View style={[styles.greenDot, { width: scale(6), height: scale(6), borderRadius: scale(3) }]} />
                    <Text style={{ color: '#FFF', fontSize: scale(9), fontWeight: 'bold', marginLeft: scale(4) }}>Ready</Text>
                  </View>
                  <TouchableOpacity style={[styles.smallPlayBtn, { width: scale(28), height: scale(28), borderRadius: scale(14) }]}>
                    <Ionicons name="play" size={scale(12)} color="#FFF" style={{ marginLeft: scale(2) }} />
                  </TouchableOpacity>
                </View>
              </View>
            </ImageBackground>

            <View style={{ padding: scale(8) }}>
              <Text numberOfLines={1} style={[styles.clipTitle, { fontSize: scale(11) }]}>Why churn kills SaaS</Text>
              <Text style={[styles.clipDuration, { fontSize: scale(10), marginTop: scale(2) }]}>18:03 - 18:41</Text>

              <View style={[styles.rowBetween, { marginTop: scale(8) }]}>
                <TouchableOpacity style={[styles.clipMetaChip, { paddingHorizontal: scale(6), paddingVertical: scale(3), borderRadius: scale(6) }]}>
                 <MaterialCommunityIcons name="subtitles-outline" size={scale(10)} color="#FFF" />
                  <Text style={{ color: '#FFF', fontSize: scale(9), marginLeft: scale(3) }}>Captions</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.clipMetaChip, { paddingHorizontal: scale(6), paddingVertical: scale(3), borderRadius: scale(6) }]}>
                  <Feather name="download" size={scale(10)} color="#FFF" />
                  <Text style={{ color: '#FFF', fontSize: scale(9), marginLeft: scale(3) }}>1080p</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.amberSquare, { width: scale(22), height: scale(22), borderRadius: scale(6) }]}>
                  <Ionicons name="musical-notes" size={scale(11)} color="#000" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* ---------------- 5. RENDERING STATUS BANNER ---------------- */}
      <View style={[styles.renderBanner, { marginHorizontal: scale(16), marginTop: scale(16), padding: scale(12), borderRadius: scale(12) }]}>
        <View style={styles.rowBetween}>
          <View style={styles.rowCenter}>
            <MaterialCommunityIcons name="auto-fix" size={scale(16)} color="#F59E0B" />
            <Text style={{ color: '#FFF', fontSize: scale(12), fontWeight: '600', marginLeft: scale(8) }}>
              Rendering 2 more clips...
            </Text>
          </View>
          <Text style={{ color: '#F59E0B', fontSize: scale(12), fontWeight: 'bold' }}>82%</Text>
        </View>
        <View style={[styles.progressBarBg, { height: scale(4), marginTop: scale(8) }]}>
          <View style={[styles.progressBarFill, { width: '82%' }]} />
        </View>
      </View>

      {/* ---------------- 6. BLOG & NEWSLETTER SECTION ---------------- */}
      <View style={[styles.card, { marginHorizontal: scale(16), marginTop: scale(16), padding: scale(14), borderRadius: scale(16) }]}>
        <View style={styles.rowBetween}>
          <View style={styles.rowCenter}>
            <View style={[styles.iconBox, { width: scale(28), height: scale(28), borderRadius: scale(8) }]}>
              <Ionicons name="document-text" size={scale(14)} color="#F59E0B" />
            </View>
            <View style={{ marginLeft: scale(8) }}>
              <Text style={[styles.cardHeaderTitle, { fontSize: scale(13) }]}>Blog & Newsletter</Text>
              <Text style={{ color: '#6B7280', fontSize: scale(10) }}>SEO-optimized draft ready</Text>
            </View>
          </View>
          <View style={[styles.greenBadge, { paddingHorizontal: scale(8), paddingVertical: scale(3), borderRadius: scale(12) }]}>
            <Feather name="check" size={scale(10)} color="#10B981" />
            <Text style={{ color: '#10B981', fontSize: scale(10), fontWeight: '600', marginLeft: scale(3) }}>94% match</Text>
          </View>
        </View>

        {/* Content Preview Box */}
        <View style={[styles.innerContentBox, { marginTop: scale(12), padding: scale(12), borderRadius: scale(12) }]}>
          <Text style={{ color: '#FFF', fontSize: scale(13), fontWeight: 'bold' }}>5 Key Lessons from Scaling SaaS</Text>
          <View style={[styles.rowCenter, { marginTop: scale(4) }]}>
            <Text style={{ color: '#9CA3AF', fontSize: scale(10) }}>4 min read  •  1,240 words  • </Text>
            <Text style={{ color: '#10B981', fontSize: scale(10), fontWeight: '600' }}> Plagiarism-free</Text>
          </View>
          <Text numberOfLines={2} style={{ color: '#9CA3AF', fontSize: scale(11), marginTop: scale(6), lineHeight: scale(16) }}>
            From founder-led sales to repeatable pipeline — how Ep. 42 breaks down the exact playbook...
          </Text>

          {/* Tone Selector Buttons */}
          <View style={[styles.rowBetween, { marginTop: scale(12) }]}>
            {['Engaging', 'Professional', 'Bold'].map((tone) => {
              const active = activeBlogStyle === tone;
              return (
                <TouchableOpacity
                  key={tone}
                  onPress={() => setActiveBlogStyle(tone)}
                  style={[
                    styles.toneBtn,
                    active ? styles.toneBtnActive : styles.toneBtnInactive,
                    { width: '31%', paddingVertical: scale(6), borderRadius: scale(8) },
                  ]}
                >
                  <Text style={{ color: active ? '#000' : '#9CA3AF', fontSize: scale(10), fontWeight: '600', textAlign: 'center' }}>
                    {tone}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Action Buttons */}
        <View style={[styles.rowBetween, { marginTop: scale(12) }]}>
          <TouchableOpacity style={[styles.actionBtnDark, { flex: 1, paddingVertical: scale(10), borderRadius: scale(10), marginRight: scale(6) }]}>
            <Ionicons name="copy-outline" size={scale(14)} color="#FFF" />
            <Text style={{ color: '#FFF', fontSize: scale(11), fontWeight: '600', marginLeft: scale(6) }}>Copy Markdown</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionBtnWhite, { flex: 1, paddingVertical: scale(10), borderRadius: scale(10), marginLeft: scale(6) }]}>
            <Ionicons name="globe-outline" size={scale(14)} color="#000" />
            <Text style={{ color: '#000', fontSize: scale(11), fontWeight: 'bold', marginLeft: scale(6) }}>WordPress</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ---------------- 7. SOCIAL THREADS SECTION ---------------- */}
      <View style={[styles.card, { marginHorizontal: scale(16), marginTop: scale(16), padding: scale(14), borderRadius: scale(16) }]}>
        <View style={styles.rowBetween}>
          <View style={styles.rowCenter}>
            <View style={[styles.iconBox, { width: scale(28), height: scale(28), borderRadius: scale(8) }]}>
              <Ionicons name="at" size={scale(16)} color="#F59E0B" />
            </View>
            <View style={{ marginLeft: scale(8) }}>
              <Text style={[styles.cardHeaderTitle, { fontSize: scale(13) }]}>Social Threads</Text>
              <Text style={{ color: '#6B7280', fontSize: scale(10) }}>3 variants generated</Text>
            </View>
          </View>
          <Feather name="chevron-up" size={scale(18)} color="#9CA3AF" />
        </View>

        {/* Platform Toggle */}
        <View style={[styles.toggleContainer, { marginTop: scale(12), padding: scale(3), borderRadius: scale(10) }]}>
          {['X Thread', 'LinkedIn'].map((platform) => {
            const active = activeThreadPlatform === platform;
            return (
              <TouchableOpacity
                key={platform}
                onPress={() => setActiveThreadPlatform(platform)}
                style={[
                  styles.toggleBtn,
                  active ? styles.toggleBtnActive : null,
                  { flex: 1, paddingVertical: scale(6), borderRadius: scale(8) },
                ]}
              >
                <Ionicons
                  name={platform === 'X Thread' ? 'logo-twitter' : 'logo-linkedin'}
                  size={scale(12)}
                  color={active ? '#000' : '#9CA3AF'}
                />
                <Text style={{ color: active ? '#000' : '#9CA3AF', fontSize: scale(11), fontWeight: '600', marginLeft: scale(4) }}>
                  {platform}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Tweet Box */}
        <View style={[styles.innerContentBox, { marginTop: scale(12), padding: scale(12), borderRadius: scale(12) }]}>
          <View style={styles.rowBetween}>
            <Text style={{ color: '#FFF', fontSize: scale(11), fontWeight: 'bold' }}>Tweet 1 of 6</Text>
            <Text style={{ color: '#6B7280', fontSize: scale(10) }}>212 / 280</Text>
          </View>

          <Text style={{ color: '#E5E7EB', fontSize: scale(12), marginTop: scale(8), lineHeight: scale(17) }}>
            Most SaaS founders get scaling wrong. Here is the $10M ARR playbook nobody talks about 🧵👇
          </Text>

          <View style={[styles.rowCenter, { marginTop: scale(10) }]}>
            <View style={[styles.amberBadge, { paddingHorizontal: scale(8), paddingVertical: scale(3), borderRadius: scale(12) }]}>
              <Ionicons name="flame" size={scale(10)} color="#F59E0B" />
              <Text style={{ color: '#F59E0B', fontSize: scale(9), fontWeight: 'bold', marginLeft: scale(3) }}>Hook: 95/100</Text>
            </View>

            <View style={[styles.grayBadge, { paddingHorizontal: scale(8), paddingVertical: scale(3), borderRadius: scale(12), marginLeft: scale(6) }]}>
              <Ionicons name="eye-outline" size={scale(10)} color="#9CA3AF" />
              <Text style={{ color: '#9CA3AF', fontSize: scale(9), marginLeft: scale(3) }}>Est. 48K reach</Text>
            </View>
          </View>
        </View>

        {/* Thread Action Buttons */}
        <View style={[styles.rowBetween, { marginTop: scale(12) }]}>
          <TouchableOpacity style={[styles.actionBtnDark, { flex: 1, paddingVertical: scale(10), borderRadius: scale(10), marginRight: scale(6) }]}>
            <MaterialCommunityIcons name="subtitles-outline" size={scale(10)} color="#FFF" />
            <Text style={{ color: '#FFF', fontSize: scale(11), fontWeight: '600', marginLeft: scale(6) }}>Buffer</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionBtnOrange, { flex: 1, paddingVertical: scale(10), borderRadius: scale(10), marginLeft: scale(6) }]}>
            <Ionicons name="paper-plane" size={scale(14)} color="#000" />
            <Text style={{ color: '#000', fontSize: scale(11), fontWeight: 'bold', marginLeft: scale(6) }}>Publish Thread</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ---------------- 8. SUBTITLE STYLE SELECTOR ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(20) }}>
        <View style={styles.rowBetween}>
          <Text style={[styles.sectionTitle, { fontSize: scale(14) }]}>Subtitle style</Text>
          <TouchableOpacity>
            <Text style={[styles.orangeLink, { fontSize: scale(12) }]}>Preview styles</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.rowBetween, { marginTop: scale(10) }]}>
          {[
            { id: 'HORMOZI', desc: 'Bold caps', tag: null },
            { id: 'Minimalist', desc: 'Clean lower', tag: null },
            { id: 'Highlight', desc: 'Karaoke pop', tag: 'NEW' },
          ].map((item) => {
            const active = activeSubtitleStyle === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => setActiveSubtitleStyle(item.id)}
                style={[
                  styles.styleCard,
                  active ? styles.styleCardActive : styles.styleCardInactive,
                  { width: '31%', paddingVertical: scale(10), borderRadius: scale(12) },
                ]}
              >
                {item.tag && (
                  <View style={[styles.newTag, { paddingHorizontal: scale(4), paddingVertical: scale(1), borderRadius: scale(4) }]}>
                    <Text style={{ color: '#000', fontSize: scale(7), fontWeight: 'bold' }}>{item.tag}</Text>
                  </View>
                )}
                <Text style={{ color: active ? '#000' : '#FFF', fontSize: scale(11), fontWeight: 'bold', textAlign: 'center' }}>
                  {item.id}
                </Text>
                <Text style={{ color: active ? '#374151' : '#6B7280', fontSize: scale(9), textAlign: 'center', marginTop: scale(2) }}>
                  {item.desc}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* ---------------- 9. BOTTOM MAIN CTA BUTTON ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(20) }}>
        <TouchableOpacity style={[styles.mainCtaBtn, { paddingVertical: scale(14), borderRadius: scale(12) }]}>
          <MaterialCommunityIcons name="auto-fix" size={scale(18)} color="#000" />
          <Text style={{ color: '#000', fontSize: scale(14), fontWeight: 'bold', marginLeft: scale(8) }}>
            Generate All Assets
          </Text>
          <View style={[styles.ctaBadge, { width: scale(20), height: scale(20), borderRadius: scale(10), marginLeft: scale(8) }]}>
            <Text style={{ color: '#FFF', fontSize: scale(10), fontWeight: 'bold' }}>9</Text>
          </View>
        </TouchableOpacity>

        <View style={[styles.rowCenter, { justifyContent: 'center', marginTop: scale(8) }]}>
          <Ionicons name="hardware-chip-outline" size={scale(12)} color="#6B7280" />
          <Text style={{ color: '#6B7280', fontSize: scale(10), marginLeft: scale(4) }}>
            CPU queue: ~2 min for 9 assets  •  Auto-save on
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

// ---------------- STYLES ----------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090A0C', // Dark theme main background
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBadge: {
    backgroundColor: '#F59E0B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    color: '#000',
    fontWeight: '900',
  },
  headerTitle: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#6B7280',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    backgroundColor: '#16181D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeNotification: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#F59E0B',
    justifyContent: 'center',
    alignItems: 'center',
  },
profileContainer: {
  alignItems: 'center', // Centers the PRO badge directly under the avatar
  justifyContent: 'center',
},
avatar: {
  borderWidth: 1,
  borderColor: '#374151',
},
proBadge: {
  backgroundColor: '#F59E0B',
  // Removed position: 'absolute', bottom, and right properties
},

  // Cards
  card: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
  },
  greenDot: {
    backgroundColor: '#10B981',
  },
  sectionTag: {
    color: '#9CA3AF',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  orangeLink: {
    color: '#F59E0B',
    fontWeight: '600',
  },

  // Video Banner
  videoBanner: {
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  videoOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    justifyContent: 'space-between',
  },
  ytTag: {
    backgroundColor: '#E11D48',
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeBadge: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  centerPlay: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  playBtn: {
    backgroundColor: '#F59E0B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoTitle: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  progressBarBg: {
    backgroundColor: '#374151',
    borderRadius: 2,
    width: '100%',
    overflow: 'hidden',
  },
  progressBarFill: {
    backgroundColor: '#F59E0B',
    height: '100%',
  },
  progressText: {
    color: '#9CA3AF',
  },

  // Formats / Inputs
  urlInput: {
    backgroundColor: '#1A1D24',
    flexDirection: 'row',
    alignItems: 'center',
  },
  urlText: {
    color: '#9CA3AF',
  },
  formatChip: {
    backgroundColor: '#1A1D24',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  formatActive: {
    borderColor: '#F59E0B',
    borderWidth: 1,
  },
  formatChipText: {
    fontWeight: '600',
  },

  // Asset Tabs
  sectionTitle: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  assetTabCard: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  assetTabActive: {
    backgroundColor: '#F59E0B',
  },
  assetTabInactive: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
  },
  assetCount: {
    fontWeight: 'bold',
  },
  assetLabel: {
    fontWeight: '500',
  },

  // Short Clips Grid
  aiBadge: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.3)',
  },
  clipCard: {
    backgroundColor: '#121418',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1F242D',
  },
  clipBg: {
    overflow: 'hidden',
  },
  clipOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    padding: 8,
    justifyContent: 'space-between',
  },
  scoreBadge: {
    backgroundColor: 'rgba(0,0,0,0.7)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeTag: {
    backgroundColor: 'rgba(0,0,0,0.7)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  highlightTextBg: {
    backgroundColor: '#000',
    alignSelf: 'flex-start',
  },
  clipTextHighlight: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  highlightTextYellow: {
    backgroundColor: '#F59E0B',
  },
  clipTextYellow: {
    color: '#000',
    fontWeight: 'bold',
  },
  smallPlayBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clipTitle: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  clipDuration: {
    color: '#6B7280',
  },
  clipMetaChip: {
    backgroundColor: '#1A1D24',
    flexDirection: 'row',
    alignItems: 'center',
  },
  amberSquare: {
    backgroundColor: '#F59E0B',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Render Status
  renderBanner: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
  },

  // Content Cards
  iconBox: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardHeaderTitle: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  greenBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  innerContentBox: {
    backgroundColor: '#181A20',
  },
  toneBtn: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  toneBtnActive: {
    backgroundColor: '#F59E0B',
  },
  toneBtnInactive: {
    backgroundColor: '#20242D',
  },
  actionBtnDark: {
    backgroundColor: '#20242D',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnWhite: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnOrange: {
    backgroundColor: '#F59E0B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Toggle Bar
  toggleContainer: {
    backgroundColor: '#181A20',
    flexDirection: 'row',
  },
  toggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleBtnActive: {
    backgroundColor: '#F59E0B',
  },
  amberBadge: {
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  grayBadge: {
    backgroundColor: '#20242D',
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Style cards
  styleCard: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  styleCardActive: {
    backgroundColor: '#F59E0B',
  },
  styleCardInactive: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
  },
  newTag: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#10B981',
  },

  // Main CTA
  mainCtaBtn: {
    backgroundColor: '#F59E0B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaBadge: {
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
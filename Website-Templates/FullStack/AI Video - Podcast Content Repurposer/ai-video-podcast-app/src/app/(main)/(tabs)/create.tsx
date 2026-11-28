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
} from 'react-native';
import { router } from 'expo-router';
import {
  Ionicons,
  Feather,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

export default function CreateScreen() {
  const { width } = useWindowDimensions();

  // Dynamic scaling helper
  const scale = (size: number) => (width / 375) * size;

  // Form States
  const [mediaUrl, setMediaUrl] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('clips');
  const [clipLength, setClipLength] = useState('30s');
  const [autoCaptions, setAutoCaptions] = useState(true);

  // Template Options
  const templates = [
    {
      id: 'clips',
      title: 'Viral Short Clips',
      desc: 'Auto-cut key moments into 9:16 vertical videos',
      icon: 'film-outline',
      badge: 'Popular',
    },
    {
      id: 'thread',
      title: 'X / LinkedIn Thread',
      desc: 'Convert key ideas into high-engagement text posts',
      icon: 'chatbubbles-outline',
    },
    {
      id: 'article',
      title: 'SEO Blog Article',
      desc: 'Generate structured long-form drafts with summaries',
      icon: 'document-text-outline',
    },
    {
      id: 'audio',
      title: 'Audio Highlights',
      desc: 'Extract clean voice snippets and key podcast takeaways',
      icon: 'mic-outline',
    },
  ];

  const clipDurations = ['15s', '30s', '60s', 'Auto'];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: scale(40) }}
      showsVerticalScrollIndicator={false}
    >
      {/* ---------------- 1. HEADER SECTION ---------------- */}
      <View style={[styles.header, { paddingHorizontal: scale(16) }]}>
        <View>
          <Text style={[styles.pageTitle, { fontSize: scale(20) }]}>Create Studio</Text>
          <Text style={[styles.pageSubtitle, { fontSize: scale(11), marginTop: scale(2) }]}>
            Turn long-form video or audio into viral content
          </Text>
        </View>

        <View style={[styles.creditBadge, { paddingHorizontal: scale(8), paddingVertical: scale(4), borderRadius: scale(8) }]}>
          <Ionicons name="sparkles" size={scale(12)} color="#F59E0B" />
          <Text style={{ color: '#FFF', fontSize: scale(10), fontWeight: 'bold', marginLeft: scale(4) }}>
            18 Credits
          </Text>
        </View>
      </View>

      {/* ---------------- 2. MEDIA INPUT SECTION ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(20) }}>
        <Text style={[styles.sectionTitle, { fontSize: scale(12) }]}>1. SOURCE CONTENT</Text>

        <View style={[styles.inputBox, { marginTop: scale(8), height: scale(46), borderRadius: scale(12), paddingHorizontal: scale(12) }]}>
          <Ionicons name="link-outline" size={scale(18)} color="#F59E0B" />
          <TextInput
            placeholder="Paste YouTube, Vimeo, MP3, or Podcast link..."
            placeholderTextColor="#6B7280"
            value={mediaUrl}
            onChangeText={setMediaUrl}
            style={[styles.textInput, { fontSize: scale(12), marginLeft: scale(8) }]}
          />
          {mediaUrl.length > 0 && (
            <TouchableOpacity onPress={() => setMediaUrl('')}>
              <Ionicons name="close-circle" size={scale(16)} color="#6B7280" />
            </TouchableOpacity>
          )}
        </View>

        {/* Upload File Alternative */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.uploadDropzone, { marginTop: scale(10), paddingVertical: scale(14), borderRadius: scale(12) }]}
        >
          <Feather name="upload-cloud" size={scale(18)} color="#9CA3AF" />
          <Text style={{ color: '#9CA3AF', fontSize: scale(11), fontWeight: '600', marginLeft: scale(8) }}>
            Or drag & drop local file (MP4, MP3)
          </Text>
        </TouchableOpacity>
      </View>

      {/* ---------------- 3. REPURPOSE TEMPLATE SELECTOR ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(24) }}>
        <Text style={[styles.sectionTitle, { fontSize: scale(12) }]}>2. SELECT AI OUTPUT TEMPLATE</Text>

        <View style={{ marginTop: scale(10) }}>
          {templates.map((tpl) => {
            const isSelected = selectedTemplate === tpl.id;
            return (
              <TouchableOpacity
                key={tpl.id}
                onPress={() => setSelectedTemplate(tpl.id)}
                activeOpacity={0.85}
                style={[
                  styles.templateCard,
                  isSelected ? styles.templateSelected : styles.templateUnselected,
                  { padding: scale(12), borderRadius: scale(14), marginBottom: scale(10) },
                ]}
              >
                <View style={styles.rowBetween}>
                  <View style={styles.rowCenter}>
                    <View style={[styles.iconBox, isSelected ? styles.iconActive : styles.iconInactive, { width: scale(36), height: scale(36), borderRadius: scale(10) }]}>
                      <Ionicons name={tpl.icon as any} size={scale(18)} color={isSelected ? '#000' : '#F59E0B'} />
                    </View>
                    <View style={{ marginLeft: scale(12), flex: 1 }}>
                      <View style={styles.rowCenter}>
                        <Text style={{ color: '#FFF', fontSize: scale(13), fontWeight: 'bold' }}>{tpl.title}</Text>
                        {tpl.badge && (
                          <View style={[styles.popularBadge, { paddingHorizontal: scale(5), paddingVertical: scale(1), borderRadius: scale(4), marginLeft: scale(6) }]}>
                            <Text style={{ color: '#000', fontSize: scale(8), fontWeight: 'bold' }}>{tpl.badge}</Text>
                          </View>
                        )}
                      </View>
                      <Text style={{ color: '#6B7280', fontSize: scale(10), marginTop: scale(2) }}>{tpl.desc}</Text>
                    </View>
                  </View>

                  <View style={[styles.radioCircle, isSelected ? styles.radioActive : styles.radioInactive, { width: scale(18), height: scale(18), borderRadius: scale(9) }]}>
                    {isSelected && <View style={[styles.radioInner, { width: scale(8), height: scale(8), borderRadius: scale(4) }]} />}
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* ---------------- 4. DYNAMIC PREFERENCES ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(16) }}>
        <Text style={[styles.sectionTitle, { fontSize: scale(12) }]}>3. GENERATION SETTINGS</Text>

        <View style={[styles.settingsCard, { marginTop: scale(8), padding: scale(12), borderRadius: scale(14) }]}>
          {/* Target Clip Duration */}
          <View style={styles.rowBetween}>
            <Text style={{ color: '#FFF', fontSize: scale(11), fontWeight: '600' }}>Clip Target Length</Text>
            <View style={styles.rowCenter}>
              {clipDurations.map((dur) => {
                const active = clipLength === dur;
                return (
                  <TouchableOpacity
                    key={dur}
                    onPress={() => setClipLength(dur)}
                    style={[
                      styles.durChip,
                      active ? styles.durChipActive : null,
                      { paddingHorizontal: scale(8), paddingVertical: scale(4), borderRadius: scale(6), marginLeft: scale(4) },
                    ]}
                  >
                    <Text style={{ color: active ? '#000' : '#9CA3AF', fontSize: scale(10), fontWeight: 'bold' }}>
                      {dur}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={styles.divider} />

          {/* Auto Captions Toggle */}
          <TouchableOpacity
            onPress={() => setAutoCaptions(!autoCaptions)}
            style={styles.rowBetween}
          >
            <View style={styles.rowCenter}>
              <MaterialCommunityIcons name="subtitles" size={scale(16)} color="#F59E0B" />
              <Text style={{ color: '#FFF', fontSize: scale(11), fontWeight: '600', marginLeft: scale(8) }}>
                Auto-generate Captions & Titles
              </Text>
            </View>
            <View style={[styles.checkbox, autoCaptions ? styles.checkboxActive : styles.checkboxInactive, { width: scale(18), height: scale(18), borderRadius: scale(5) }]}>
              {autoCaptions && <Feather name="check" size={scale(12)} color="#000" />}
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* ---------------- 5. GENERATE BUTTON ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(28) }}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.generateBtn, { paddingVertical: scale(14), borderRadius: scale(12) }]}
          onPress={() => {
            router.push('/home');
          }}
        >
          <MaterialCommunityIcons name="lightning-bolt" size={scale(18)} color="#000" />
          <Text style={{ color: '#000', fontSize: scale(13), fontWeight: 'bold', marginLeft: scale(6) }}>
            Generate Assets
          </Text>
        </TouchableOpacity>

        <Text style={{ color: '#6B7280', fontSize: scale(10), textAlign: 'center', marginTop: scale(10) }}>
          Estimated generation time: ~1.5 minutes
        </Text>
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

  // Header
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
  creditBadge: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Section Typography
  sectionTitle: {
    color: '#6B7280',
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

  // Inputs
  inputBox: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
    flexDirection: 'row',
    alignItems: 'center',
  },
  textInput: {
    flex: 1,
    color: '#FFF',
  },
  uploadDropzone: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
    borderStyle: 'dashed',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Template Cards
  templateCard: {
    borderWidth: 1,
  },
  templateSelected: {
    backgroundColor: '#181A20',
    borderColor: '#F59E0B',
  },
  templateUnselected: {
    backgroundColor: '#121418',
    borderColor: '#1F242D',
  },
  iconBox: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconActive: {
    backgroundColor: '#F59E0B',
  },
  iconInactive: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
  },
  popularBadge: {
    backgroundColor: '#F59E0B',
  },
  radioCircle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioActive: {
    borderWidth: 2,
    borderColor: '#F59E0B',
  },
  radioInactive: {
    borderWidth: 1,
    borderColor: '#374151',
  },
  radioInner: {
    backgroundColor: '#F59E0B',
  },

  // Preferences
  settingsCard: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
  },
  durChip: {
    backgroundColor: '#1A1D24',
  },
  durChipActive: {
    backgroundColor: '#F59E0B',
  },
  divider: {
    height: 1,
    backgroundColor: '#1F242D',
    marginVertical: 12,
  },
  checkbox: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxActive: {
    backgroundColor: '#F59E0B',
  },
  checkboxInactive: {
    borderWidth: 1,
    borderColor: '#374151',
  },

  // Primary Generate CTA
  generateBtn: {
    backgroundColor: '#F59E0B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
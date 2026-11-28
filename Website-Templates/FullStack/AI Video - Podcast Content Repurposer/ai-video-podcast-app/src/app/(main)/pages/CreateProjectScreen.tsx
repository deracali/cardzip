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

export default function CreateProjectScreen() {
  const { width } = useWindowDimensions();

  // Dynamic scaling helper
  const scale = (size: number) => (width / 375) * size;

  // Form states
  const [sourceType, setSourceType] = useState<'url' | 'file'>('url');
  const [urlInput, setUrlInput] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [selectedOutputs, setSelectedOutputs] = useState<string[]>([
    'Short Clips',
    'Blog Post',
    'Social Threads',
  ]);

  // Output options toggle
  const outputOptions = [
    { id: 'Short Clips', icon: 'film-outline', desc: 'AI highlights & viral clips' },
    { id: 'Blog Post', icon: 'document-text-outline', desc: 'SEO draft & summaries' },
    { id: 'Social Threads', icon: 'chatbubbles-outline', desc: 'X & LinkedIn posts' },
    { id: 'Newsletter', icon: 'mail-outline', desc: 'Ready-to-send email copy' },
  ];

  const toggleOutput = (id: string) => {
    if (selectedOutputs.includes(id)) {
      setSelectedOutputs(selectedOutputs.filter((item) => item !== id));
    } else {
      setSelectedOutputs([...selectedOutputs, id]);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: scale(40) }}
      showsVerticalScrollIndicator={false}
    >
      {/* ---------------- 1. HEADER SECTION ---------------- */}
      <View style={[styles.header, { paddingHorizontal: scale(16) }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={[styles.backBtn, { width: scale(36), height: scale(36), borderRadius: scale(10) }]}
        >
          <Feather name="arrow-left" size={scale(18)} color="#FFF" />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { fontSize: scale(16) }]}>New Project</Text>

        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: '#6B7280', fontSize: scale(12), fontWeight: '600' }}>Cancel</Text>
        </TouchableOpacity>
      </View>

      {/* ---------------- 2. SOURCE TYPE SELECTOR ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(20) }}>
        <Text style={[styles.sectionTitle, { fontSize: scale(13) }]}>Import Content Source</Text>

        <View style={[styles.tabToggle, { marginTop: scale(8), padding: scale(4), borderRadius: scale(12) }]}>
          <TouchableOpacity
            onPress={() => setSourceType('url')}
            style={[
              styles.tabBtn,
              sourceType === 'url' ? styles.tabBtnActive : null,
              { paddingVertical: scale(8), borderRadius: scale(8) },
            ]}
          >
            <Feather name="link" size={scale(14)} color={sourceType === 'url' ? '#000' : '#9CA3AF'} />
            <Text style={{ color: sourceType === 'url' ? '#000' : '#9CA3AF', fontSize: scale(11), fontWeight: 'bold', marginLeft: scale(6) }}>
              URL / Link
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setSourceType('file')}
            style={[
              styles.tabBtn,
              sourceType === 'file' ? styles.tabBtnActive : null,
              { paddingVertical: scale(8), borderRadius: scale(8) },
            ]}
          >
            <Feather name="upload-cloud" size={scale(14)} color={sourceType === 'file' ? '#000' : '#9CA3AF'} />
            <Text style={{ color: sourceType === 'file' ? '#000' : '#9CA3AF', fontSize: scale(11), fontWeight: 'bold', marginLeft: scale(6) }}>
              Upload File
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ---------------- 3. INPUT AREA (URL vs UPLOAD) ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(16) }}>
        {sourceType === 'url' ? (
          <View>
            <View style={[styles.inputBox, { height: scale(46), borderRadius: scale(12), paddingHorizontal: scale(12) }]}>
              <Ionicons name="logo-youtube" size={scale(18)} color="#E11D48" />
              <TextInput
                placeholder="Paste YouTube, Vimeo, or MP3 link..."
                placeholderTextColor="#6B7280"
                value={urlInput}
                onChangeText={setUrlInput}
                style={[styles.textInput, { fontSize: scale(12), marginLeft: scale(8) }]}
              />
            </View>

            {/* Quick URL Tags */}
            <View style={[styles.rowCenter, { marginTop: scale(10) }]}>
              <Text style={{ color: '#6B7280', fontSize: scale(10) }}>Supported:</Text>
              {['YouTube', 'Podcast RSS', 'Vimeo', 'Direct MP3/MP4'].map((platform) => (
                <View key={platform} style={[styles.platformBadge, { paddingHorizontal: scale(6), paddingVertical: scale(2), borderRadius: scale(4), marginLeft: scale(6) }]}>
                  <Text style={{ color: '#9CA3AF', fontSize: scale(9) }}>{platform}</Text>
                </View>
              ))}
            </View>
          </View>
        ) : (
          <TouchableOpacity activeOpacity={0.8} style={[styles.uploadBox, { paddingVertical: scale(28), borderRadius: scale(14) }]}>
            <View style={[styles.iconCircle, { width: scale(48), height: scale(48), borderRadius: scale(24) }]}>
              <Feather name="upload-cloud" size={scale(22)} color="#F59E0B" />
            </View>
            <Text style={{ color: '#FFF', fontSize: scale(13), fontWeight: 'bold', marginTop: scale(10) }}>
              Tap to upload audio or video
            </Text>
            <Text style={{ color: '#6B7280', fontSize: scale(10), marginTop: scale(4) }}>
              MP4, MOV, MP3, WAV up to 2GB
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* ---------------- 4. OUTPUT ASSETS GOALS ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(24) }}>
        <Text style={[styles.sectionTitle, { fontSize: scale(13) }]}>Select Repurpose Outputs</Text>
        <Text style={{ color: '#6B7280', fontSize: scale(10), marginTop: scale(2) }}>
          Choose what RemixAI should generate from this source
        </Text>

        <View style={{ marginTop: scale(12) }}>
          {outputOptions.map((item) => {
            const isSelected = selectedOutputs.includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => toggleOutput(item.id)}
                style={[
                  styles.optionCard,
                  isSelected ? styles.optionSelected : styles.optionUnselected,
                  { padding: scale(12), borderRadius: scale(12), marginBottom: scale(8) },
                ]}
              >
                <View style={styles.rowBetween}>
                  <View style={styles.rowCenter}>
                    <View style={[styles.optionIconBox, isSelected ? styles.iconActive : styles.iconInactive, { width: scale(32), height: scale(32), borderRadius: scale(8) }]}>
                      <Ionicons name={item.icon as any} size={scale(16)} color={isSelected ? '#000' : '#F59E0B'} />
                    </View>
                    <View style={{ marginLeft: scale(10) }}>
                      <Text style={{ color: '#FFF', fontSize: scale(12), fontWeight: 'bold' }}>{item.id}</Text>
                      <Text style={{ color: '#6B7280', fontSize: scale(10) }}>{item.desc}</Text>
                    </View>
                  </View>

                  <View style={[styles.checkbox, isSelected ? styles.checkboxActive : styles.checkboxInactive, { width: scale(20), height: scale(20), borderRadius: scale(6) }]}>
                    {isSelected && <Feather name="check" size={scale(12)} color="#000" />}
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* ---------------- 5. LANGUAGE SETTINGS ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(16) }}>
        <Text style={[styles.sectionTitle, { fontSize: scale(13) }]}>Source Language</Text>

        <View style={[styles.inputBox, { height: scale(42), borderRadius: scale(10), paddingHorizontal: scale(12), marginTop: scale(8) }]}>
          <Feather name="globe" size={scale(14)} color="#9CA3AF" />
          <Text style={{ flex: 1, color: '#FFF', fontSize: scale(12), marginLeft: scale(8) }}>{selectedLanguage}</Text>
          <Feather name="chevron-down" size={scale(16)} color="#6B7280" />
        </View>
      </View>

      {/* ---------------- 6. START PROCESS CTA ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(28) }}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.primaryBtn, { paddingVertical: scale(14), borderRadius: scale(12) }]}
          onPress={() => {
            // Navigate back to project list or processing dashboard
            router.push('/home');
          }}
        >
          <MaterialCommunityIcons name="auto-fix" size={scale(18)} color="#000" />
          <Text style={{ color: '#000', fontSize: scale(13), fontWeight: 'bold', marginLeft: scale(8) }}>
            Start Repurposing Project
          </Text>
        </TouchableOpacity>

        <View style={[styles.rowCenter, { justifyContent: 'center', marginTop: scale(10) }]}>
          <Ionicons name="sparkles-outline" size={scale(12)} color="#6B7280" />
          <Text style={{ color: '#6B7280', fontSize: scale(10), marginLeft: scale(4) }}>
            Takes ~2 minutes • Consumes 1 project credit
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
  backBtn: {
    backgroundColor: '#121418',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1F242D',
  },
  headerTitle: {
    color: '#FFF',
    fontWeight: 'bold',
  },

  // Section Typography
  sectionTitle: {
    color: '#FFF',
    fontWeight: 'bold',
  },

  // Tabs
  tabToggle: {
    backgroundColor: '#121418',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#1F242D',
  },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBtnActive: {
    backgroundColor: '#F59E0B',
  },

  // Inputs & Upload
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
  platformBadge: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
  },
  uploadBox: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Option Cards
  optionCard: {
    borderWidth: 1,
  },
  optionSelected: {
    backgroundColor: '#181A20',
    borderColor: '#F59E0B',
  },
  optionUnselected: {
    backgroundColor: '#121418',
    borderColor: '#1F242D',
  },
  optionIconBox: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconActive: {
    backgroundColor: '#F59E0B',
  },
  iconInactive: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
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

  // Primary Action
  primaryBtn: {
    backgroundColor: '#F59E0B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
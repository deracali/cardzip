import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  SafeAreaView,
} from 'react-native';
import {
  Ionicons,
  Feather,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

export default function RecordScreen() {
  const { width } = useWindowDimensions();

  // Responsive scaling helper based on standard 375px mobile screen width
  const scale = (size: number) => (width / 375) * size;

  // Recording State Management
  const [isRecording, setIsRecording] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [seconds, setSeconds] = useState(248); // 04:08 active duration

  // Format seconds into MM:SS
  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.mainWrapper}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.container,
            {
              padding: scale(14),
              paddingBottom: scale(120), // Bottom space for floating tab bar
            },
          ]}
          showsVerticalScrollIndicator={false}
        >
          {/* 1. HEADER & LIVE CALL STATUS */}
          <View style={[styles.rowBetween, { marginBottom: scale(14)} ]}>
            <View>
              <Text style={[styles.headerTitle, { fontSize: scale(18)} ]}>Live Recording</Text>
              <Text style={[styles.subText, { fontSize: scale(11)} ]}>Acme Corp — Quarterly Demo</Text>
            </View>

            {/* Recording Badge */}
            <View style={[styles.recordingBadge, { paddingHorizontal: scale(10), paddingVertical: scale(4) }]}>
              <View style={[styles.redDot, isRecording && styles.pulsingDot]} />
              <Text style={[styles.recordingText, { fontSize: scale(10)} ]}>
                {isRecording ? 'LIVE AI' : 'PAUSED'}
              </Text>
            </View>
          </View>

          {/* 2. CALL TIMER & WAVEFORM VISUALIZER */}
          <View style={[styles.card, { padding: scale(16), alignItems: 'center', marginBottom: scale(14)} ]}>
            <Text style={[styles.timerText, { fontSize: scale(32)} ]}>{formatTime(seconds)}</Text>
            <Text style={[styles.subText, { fontSize: scale(10), marginBottom: scale(16)} ]}>
              Stereo Audio • 24kHz HD Stream
            </Text>

            {/* Audio Waveform Bars */}
            <View style={[styles.waveformContainer, { height: scale(40)} ]}>
              {[40, 65, 30, 85, 95, 60, 40, 75, 100, 80, 50, 90, 35, 70, 85, 45, 60].map((heightPct, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.waveBar,
                    {
                      height: `${isRecording ? heightPct : 15}%`,
                      width: scale(4),
                      marginHorizontal: scale(2),
                      backgroundColor: idx % 3 === 0 ? '#00E5FF' : idx % 2 === 0 ? '#10B981' : '#1E293B',
                    },
                  ]}
                />
              ))}
            </View>
          </View>

          {/* 3. LIVE TRANSCRIPT STREAM */}
          <View style={[styles.card, { padding: scale(14), marginBottom: scale(14)} ]}>
            <View style={[styles.rowBetween, { marginBottom: scale(10)} ]}>
              <View style={styles.rowAlign}>
                <Feather name="mic" size={scale(14)} color="#00E5FF" style={{ marginRight: scale(6) }} />
                <Text style={[styles.cardTitle, { fontSize: scale(13)} ]}>Live Transcript Stream</Text>
              </View>
              <Text style={[styles.subText, { fontSize: scale(10)} ]}>Whisper v3 Active</Text>
            </View>

            {/* Speaker 1 (Prospect) */}
            <View style={[styles.speechBubble, { marginBottom: scale(10)} ]}>
              <View style={styles.rowBetween}>
                <Text style={[styles.speakerProspect, { fontSize: scale(10)} ]}>Sarah (Acme Corp)</Text>
                <Text style={[styles.subText, { fontSize: scale(9)} ]}>04:02</Text>
              </View>
              <Text style={[styles.speechText, { fontSize: scale(11), marginTop: scale(4)} ]}>
                "We really like the automation features, but our cybersecurity team is concerned about data encryption standards."
              </Text>
            </View>

            {/* Speaker 2 (User) */}
            <View style={[styles.speechBubbleUser, { marginBottom: scale(10)} ]}>
              <View style={styles.rowBetween}>
                <Text style={[styles.speakerUser, { fontSize: scale(10)} ]}>You</Text>
                <Text style={[styles.subText, { fontSize: scale(9)} ]}>04:06</Text>
              </View>
              <Text style={[styles.speechText, { fontSize: scale(11), marginTop: scale(4)} ]}>
                "I understand completely. We are SOC-2 Type II certified and offer end-to-end AES-256 bit encryption."
              </Text>
            </View>
          </View>

          {/* 4. REAL-TIME AI COPILOT SUGGESTION */}
          <View style={[styles.card, styles.aiCardBorder, { padding: scale(14), marginBottom: scale(14)} ]}>
            <View style={styles.rowAlign}>
              <MaterialCommunityIcons name="sparkles" size={scale(16)} color="#00E5FF" style={{ marginRight: scale(6) }} />
              <Text style={[styles.aiCardTitle, { fontSize: scale(13)} ]}>AI Assist Prompt</Text>
            </View>

            <Text style={[styles.aiPromptText, { fontSize: scale(11), marginVertical: scale(8), lineHeight: scale(16)} ]}>
              Prospect triggered <Text style={{ color: '#EF4444', fontWeight: '700' }}>Security Objection</Text>. Mention our zero-data retention policy for extra reassurance.
            </Text>

            <TouchableOpacity style={[styles.actionBtn, { paddingVertical: scale(8)} ]}>
              <Text style={[styles.actionBtnText, { fontSize: scale(11)} ]}>Insert Security Battlecard</Text>
              <Ionicons name="flash-outline" size={scale(14)} color="#090D16" />
            </TouchableOpacity>
          </View>

          {/* 5. CALL CONTROLS DOCK */}
          <View style={[styles.controlsRow, { marginTop: scale(4)} ]}>
            {/* Mute Button */}
            <TouchableOpacity
              style={[
                styles.controlCircleBtn,
                isMuted && styles.controlBtnActive,
                { width: scale(52), height: scale(52), borderRadius: scale(26) },
              ]}
              onPress={() => setIsMuted(!isMuted)}
            >
              <Feather name={isMuted ? 'mic-off' : 'mic'} size={scale(20)} color={isMuted ? '#EF4444' : '#FFFFFF'} />
            </TouchableOpacity>

            {/* Pause/Resume Button */}
            <TouchableOpacity
              style={[
                styles.controlCircleBtn,
                { width: scale(52), height: scale(52), borderRadius: scale(26) },
              ]}
              onPress={() => setIsRecording(!isRecording)}
            >
              <Ionicons name={isRecording ? 'pause' : 'play'} size={scale(20)} color="#00E5FF" />
            </TouchableOpacity>

            {/* AI Assistant Button */}
            <TouchableOpacity
              style={[
                styles.controlCircleBtn,
                { width: scale(52), height: scale(52), borderRadius: scale(26) },
              ]}
            >
              <MaterialCommunityIcons name="creation" size={scale(20)} color="#A855F7" />
            </TouchableOpacity>

            {/* End Call Button */}
            <TouchableOpacity
              style={[
                styles.endCallBtn,
                { width: scale(52), height: scale(52), borderRadius: scale(26) },
              ]}
            >
              <Ionicons name="call" size={scale(20)} color="#FFFFFF" style={{ transform: [{ rotate: '135deg' }] }} />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#090D16',
  },
  mainWrapper: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  container: {
    backgroundColor: '#090D16',
    flexGrow: 1,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowAlign: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  subText: {
    color: '#94A3B8',
  },
  recordingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.4)',
  },
  redDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EF4444',
    marginRight: 6,
  },
  pulsingDot: {
    backgroundColor: '#EF4444',
  },
  recordingText: {
    color: '#EF4444',
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  timerText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  waveformContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  waveBar: {
    borderRadius: 2,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  speechBubble: {
    backgroundColor: '#1E293B',
    padding: 10,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#F59E0B',
  },
  speechBubbleUser: {
    backgroundColor: '#1E293B',
    padding: 10,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#00E5FF',
  },
  speakerProspect: {
    color: '#F59E0B',
    fontWeight: '700',
  },
  speakerUser: {
    color: '#00E5FF',
    fontWeight: '700',
  },
  speechText: {
    color: '#E2E8F0',
  },
  aiCardBorder: {
    borderColor: '#00E5FF',
    backgroundColor: 'rgba(0, 229, 255, 0.03)',
  },
  aiCardTitle: {
    color: '#00E5FF',
    fontWeight: '700',
  },
  aiPromptText: {
    color: '#CBD5E1',
  },
  actionBtn: {
    flexDirection: 'row',
    backgroundColor: '#00E5FF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  actionBtnText: {
    color: '#090D16',
    fontWeight: '700',
    marginRight: 4,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  controlCircleBtn: {
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlBtnActive: {
    borderColor: '#EF4444',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  endCallBtn: {
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
import React, { useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Animated,
  PanResponder,
  useWindowDimensions,
  TouchableOpacity,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

export default function ChatTriageDetailScreen() {
  const { width, height } = useWindowDimensions();
  const [takenOver, setTakenOver] = useState(false);

  // Responsive scaling factors (based on standard mobile 375x812 design canvas)
  const scaleW = (size: number) => (width / 375) * size;
  const scaleH = (size: number) => (height / 812) * size;

  // Responsive dynamic values
  const fontSizeHeader = Math.max(16, Math.min(scaleW(18), 22));
  const fontSizeBody = Math.max(12, Math.min(scaleW(13), 16));
  const fontSizeBadge = Math.max(9, Math.min(scaleW(10), 12));
  const avatarSize = scaleW(40);
  const sliderHeight = scaleH(52);
  const thumbSize = scaleH(40);

  // --- Slide To Action Gesture Logic ---
  const sliderWidth = width - scaleW(32) - scaleW(12); // Container padding - inner margin
  const maxSlide = sliderWidth - thumbSize;
  const pan = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dx >= 0 && gestureState.dx <= maxSlide) {
          pan.setValue(gestureState.dx);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx > maxSlide * 0.75) {
          // Slide succeeded
          Animated.timing(pan, {
            toValue: maxSlide,
            duration: 150,
            useNativeDriver: false,
          }).start(() => setTakenOver(true));
        } else {
          // Reset slider back
          Animated.spring(pan, {
            toValue: 0,
            useNativeDriver: false,
            bounciness: 6,
          }).start();
        }
      },
    })
  ).current;

  const resetSlider = () => {
    setTakenOver(false);
    Animated.timing(pan, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#060913" />

      {/* 1. Header Bar */}
      <View style={[styles.header, { paddingHorizontal: scaleW(16), paddingVertical: scaleH(12) }]}>
        <View style={styles.patientInfoRow}>
          {/* Avatar */}
          <View
            style={[
              styles.avatar,
              { width: avatarSize, height: avatarSize, borderRadius: avatarSize / 2 },
            ]}
          >
            <Text style={[styles.avatarText, { fontSize: Math.max(12, scaleW(14)) }]}>AC</Text>
          </View>

          {/* Patient Info */}
          <View style={{ marginLeft: scaleW(12), flex: 1 }}>
            <Text style={[styles.patientName, { fontSize: fontSizeHeader }]}>
              Alexander Chen
            </Text>
            <Text style={[styles.patientSubtitle, { fontSize: fontSizeBadge, marginTop: scaleH(2) }]}>
              Invisalign Inquiry · Pre-Screening
            </Text>
          </View>

          {/* Header Action / Bluetooth Icon */}
          <View style={styles.bluetoothIconContainer}>
            <Ionicons name="bluetooth" size={scaleW(18)} color="#00E5BE" />
          </View>
        </View>
      </View>

      {/* 2. Scrollable Chat Content */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: scaleW(16),
          paddingTop: scaleH(16),
          paddingBottom: scaleH(20),
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Message 1: Glow AI Assistant */}
        <View
          style={[
            styles.aiBubble,
            { padding: scaleW(14), borderRadius: scaleW(12), marginBottom: scaleH(16) },
          ]}
        >
          <View style={styles.aiBadgeRow}>
            <FontAwesome5 name="magic" size={scaleW(10)} color="#EAA122" />
            <Text style={[styles.aiBadgeText, { fontSize: fontSizeBadge, marginLeft: scaleW(6) }]}>
              GLOW AI ASSISTANT
            </Text>
          </View>
          <Text style={[styles.messageText, { fontSize: fontSizeBody, marginTop: scaleH(8) }]}>
            Hello Alexander! I see you are inquiring about Invisalign. To build your optimal treatment plan, could you confirm your pre-existing conditions or any drug allergies?
          </Text>
        </View>

        {/* Message 2: Patient Response */}
        <View
          style={[
            styles.patientBubble,
            { padding: scaleW(14), borderRadius: scaleW(12), marginBottom: scaleH(16) },
          ]}
        >
          <Text style={[styles.patientRoleText, { fontSize: fontSizeBadge }]}>PATIENT</Text>
          <Text style={[styles.messageText, { fontSize: fontSizeBody, marginTop: scaleH(6) }]}>
            Hi, I am actually diabetic but have no allergies to medication.
          </Text>
        </View>

        {/* Clinical Flags Card */}
        <View
          style={[
            styles.cardContainer,
            { padding: scaleW(12), borderRadius: scaleW(12), marginBottom: scaleH(16) },
          ]}
        >
          <Text style={[styles.sectionTitleText, { fontSize: fontSizeBadge }]}>
            AI EXTRACTED CLINICAL FLAGS
          </Text>
          <View style={[styles.tagsRow, { marginTop: scaleH(10) }]}>
            {/* Tag 1: Green */}
            <View style={[styles.tag, styles.tagGreen]}>
              <Text style={[styles.tagGreenText, { fontSize: fontSizeBadge }]}>
                No Allergies
              </Text>
            </View>

            {/* Tag 2: Muted Slate */}
            <View style={[styles.tag, styles.tagGray]}>
              <Text style={[styles.tagGrayText, { fontSize: fontSizeBadge }]}>
                Blood Thinner (-)
              </Text>
            </View>

            {/* Tag 3: Amber */}
            <View style={[styles.tag, styles.tagAmber]}>
              <Text style={[styles.tagAmberText, { fontSize: fontSizeBadge }]}>
                Diabetic (Active)
              </Text>
            </View>
          </View>
        </View>

        {/* Message 3: Glow AI Assistant */}
        <View
          style={[
            styles.aiBubble,
            { padding: scaleW(14), borderRadius: scaleW(12), marginBottom: scaleH(16) },
          ]}
        >
          <View style={styles.aiBadgeRow}>
            <FontAwesome5 name="magic" size={scaleW(10)} color="#EAA122" />
            <Text style={[styles.aiBadgeText, { fontSize: fontSizeBadge, marginLeft: scaleW(6) }]}>
              GLOW AI ASSISTANT
            </Text>
          </View>
          <Text style={[styles.messageText, { fontSize: fontSizeBody, marginTop: scaleH(8) }]}>
            Perfect. I have recorded that clinical profile. Could you kindly upload a scan of your insurance card so I can verify orthodontic coverage instantly?
          </Text>
        </View>

        {/* Insurance OCR Status Card */}
        <View
          style={[
            styles.aiBubble,
            { padding: scaleW(12), borderRadius: scaleW(12), marginBottom: scaleH(20) },
          ]}
        >
          <View style={styles.cardHeaderRow}>
            <Text style={[styles.aiBadgeText, { fontSize: fontSizeBadge }]}>
              INSURANCE OCR EXTRACTION SUCCESSFUL
            </Text>
            <Ionicons name="checkmark-circle-outline" size={scaleW(16)} color="#00E5BE" />
          </View>

          {/* Insurance Provider Row */}
          <View
            style={[
              styles.insuranceCard,
              { padding: scaleW(10), borderRadius: scaleW(8), marginTop: scaleH(10) },
            ]}
          >
            <View style={styles.aetnaBadge}>
              <Text style={[styles.aetnaBadgeText, { fontSize: fontSizeBadge - 1 }]}>AETNA</Text>
            </View>
            <View style={{ marginLeft: scaleW(10), flex: 1 }}>
              <Text style={[styles.insuranceTitle, { fontSize: fontSizeBody }]}>
                Aetna Dental PPO
              </Text>
              <Text style={[styles.insuranceSub, { fontSize: fontSizeBadge, marginTop: scaleH(2) }]}>
                Member ID: MET-99281-D · Ortho Co-pay: 20%
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* 3. Slide to Take Over Bottom Control */}
      <View style={[styles.bottomSliderWrapper, { paddingHorizontal: scaleW(16), paddingBottom: scaleH(16) }]}>
        {!takenOver ? (
          <View style={[styles.sliderTrack, { height: sliderHeight, borderRadius: sliderHeight / 2 }]}>
            {/* Sliding Thumb */}
            <Animated.View
              style={[
                styles.sliderThumb,
                {
                  width: thumbSize,
                  height: thumbSize,
                  borderRadius: thumbSize / 2,
                  transform: [{ translateX: pan }],
                },
              ]}
              {...panResponder.panHandlers}
            >
              <Ionicons name="arrow-forward" size={scaleW(18)} color="#060913" />
            </Animated.View>

            {/* Background Label */}
            <Text style={[styles.sliderText, { fontSize: fontSizeBody }]}>
              Slide to Take Over from AI
            </Text>
          </View>
        ) : (
          /* Active State when user takes over */
          <TouchableOpacity
            onPress={resetSlider}
            activeOpacity={0.8}
            style={[styles.takenOverBtn, { height: sliderHeight, borderRadius: sliderHeight / 2 }]}
          >
            <Text style={[styles.takenOverBtnText, { fontSize: fontSizeBody }]}>
              ✓ You are in Control (Tap to Hand Back to AI)
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#060913',
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: '#121A2D',
  },
  patientInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  avatarText: {
    color: '#94A3B8',
    fontWeight: '700',
  },
  patientName: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  patientSubtitle: {
    color: '#00E5BE',
    fontWeight: '500',
  },
  bluetoothIconContainer: {
    padding: 6,
  },
  // AI Bubble
  aiBubble: {
    backgroundColor: '#091321',
    borderWidth: 1,
    borderColor: '#00E5BE33',
  },
  aiBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aiBadgeText: {
    color: '#00E5BE',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  messageText: {
    color: '#D1D5DB',
    lineHeight: 20,
    fontWeight: '400',
  },
  // Patient Bubble
  patientBubble: {
    backgroundColor: '#131C2E',
    alignSelf: 'flex-end',
    width: '85%',
  },
  patientRoleText: {
    color: '#64748B',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  // Clinical Cards & Flags
  cardContainer: {
    backgroundColor: '#0E1726',
    borderWidth: 1,
    borderColor: '#19253A',
  },
  sectionTitleText: {
    color: '#64748B',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  tagGreen: {
    backgroundColor: '#00E5BE1A',
    borderWidth: 1,
    borderColor: '#00E5BE55',
  },
  tagGreenText: {
    color: '#00E5BE',
    fontWeight: '600',
  },
  tagGray: {
    backgroundColor: '#1E293B',
  },
  tagGrayText: {
    color: '#94A3B8',
    fontWeight: '600',
  },
  tagAmber: {
    backgroundColor: '#EAA12222',
    borderWidth: 1,
    borderColor: '#EAA12255',
  },
  tagAmberText: {
    color: '#EAA122',
    fontWeight: '600',
  },
  // Insurance Section
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  insuranceCard: {
    backgroundColor: '#060B14',
    flexDirection: 'row',
    alignItems: 'center',
  },
  aetnaBadge: {
    backgroundColor: '#033B3C',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  aetnaBadgeText: {
    color: '#00E5BE',
    fontWeight: '800',
  },
  insuranceTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  insuranceSub: {
    color: '#64748B',
  },
  // Slide To Take Over Slider
  bottomSliderWrapper: {
    backgroundColor: '#060913',
  },
  sliderTrack: {
    backgroundColor: '#0A1220',
    justifyContent: 'center',
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: '#131F33',
    position: 'relative',
  },
  sliderThumb: {
    backgroundColor: '#00E5BE',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  sliderText: {
    position: 'absolute',
    alignSelf: 'center',
    color: '#64748B',
    fontWeight: '600',
  },
  takenOverBtn: {
    backgroundColor: '#00E5BE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  takenOverBtnText: {
    color: '#060913',
    fontWeight: '700',
  },
});
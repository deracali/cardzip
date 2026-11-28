import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
  LayoutChangeEvent,
} from 'react-native';
import {
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Responsive dynamic scaling helpers
const scaleWidth = (size: number) => (SCREEN_WIDTH / 375) * size;
const scaleHeight = (size: number) => (SCREEN_HEIGHT / 812) * size;
const moderateScale = (size: number, factor = 0.5) =>
  size + (scaleWidth(size) - size) * factor;

interface MessageItem {
  id: string;
  initial: string;
  name: string;
  time: string;
  message: string;
  status: 'NEEDS ATTENTION' | 'AI HANDLING';
  selected?: boolean;
}

const INBOX_DATA: MessageItem[] = [
  {
    id: '1',
    initial: 'C',
    name: 'Chidi Benson',
    time: '1m ago',
    message: 'Water gushing from bathroom ceiling...',
    status: 'NEEDS ATTENTION',
  },
  {
    id: '2',
    initial: 'A',
    name: 'Amara Okafor',
    time: '3m ago',
    message: 'Thank you, Tuesday at 2pm works perfectly f...',
    status: 'AI HANDLING',
    selected: true,
  },
];

export default function AIInboxScreen() {
  const [activeTab, setActiveTab] = useState('All');
  const [isTakenOver, setIsTakenOver] = useState(false);
  const [trackWidth, setTrackWidth] = useState(0);

  const filterTabs = ['All', 'SMS', 'WhatsApp', 'Google'];

  // Dimensions & limits
  const thumbSize = scaleWidth(36);
  const padding = scaleWidth(4);
  const maxTranslateX = Math.max(0, trackWidth - thumbSize - padding * 2);

  // Gesture shared value
  const translateX = useSharedValue(0);

  const handleTakeOverComplete = () => {
    setIsTakenOver(true);
  };

  const handleResetTakeOver = () => {
    setIsTakenOver(false);
    translateX.value = withSpring(0, { damping: 15, stiffness: 150 });
  };

  // Pan Gesture Setup
  const panGesture = Gesture.Pan()
    .enabled(!isTakenOver)
    .onUpdate((event) => {
      let nextX = event.translationX;
      if (nextX < 0) nextX = 0;
      if (nextX > maxTranslateX) nextX = maxTranslateX;
      translateX.value = nextX;
    })
    .onEnd(() => {
      // Threshold: 70% of max width triggers completion
      if (translateX.value > maxTranslateX * 0.7) {
        translateX.value = withTiming(maxTranslateX, { duration: 150 }, () => {
          runOnJS(handleTakeOverComplete)();
        });
      } else {
        translateX.value = withSpring(0, { damping: 15, stiffness: 150 });
      }
    });

  // Animated styles
  const thumbAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const textAnimatedStyle = useAnimatedStyle(() => {
    const opacity = maxTranslateX > 0 ? 1 - translateX.value / (maxTranslateX * 0.6) : 1;
    return {
      opacity: Math.max(0, opacity),
    };
  });

  const progressFillAnimatedStyle = useAnimatedStyle(() => ({
    width: translateX.value + thumbSize + padding,
  }));

  const handleLayout = (e: LayoutChangeEvent) => {
    setTrackWidth(e.nativeEvent.layout.width);
  };

  return (
    <GestureHandlerRootView style={styles.rootContainer}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#0A0A0C" />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Title */}
          <Text style={styles.headerTitle}>AI Inbox</Text>

          {/* Filter Chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterContainer}
          >
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <TouchableOpacity
                  key={tab}
                  style={[
                    styles.filterChip,
                    isActive ? styles.filterChipActive : styles.filterChipInactive,
                  ]}
                  onPress={() => setActiveTab(tab)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      isActive ? styles.filterChipTextActive : styles.filterChipTextInactive,
                    ]}
                  >
                    {tab}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Inbox Items List */}
          <View style={styles.listContainer}>
            {INBOX_DATA.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.inboxCard,
                  item.selected && styles.inboxCardSelected,
                ]}
                activeOpacity={0.85}
              >
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{item.initial}</Text>
                </View>

                <View style={styles.cardContent}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.clientName}>{item.name}</Text>
                    <Text style={styles.timeText}>{item.time}</Text>
                  </View>

                  <Text style={styles.messageSnippet} numberOfLines={1}>
                    {item.message}
                  </Text>

                  <View style={styles.cardFooter}>
                    {item.status === 'NEEDS ATTENTION' ? (
                      <View style={styles.attentionBadge}>
                        <Text style={styles.attentionText}>NEEDS ATTENTION</Text>
                      </View>
                    ) : (
                      <View style={styles.aiHandlingBadge}>
                        <Text style={styles.aiHandlingText}>
                          {isTakenOver && item.id === '2' ? 'HUMAN OVERRIDE' : 'AI HANDLING'}
                        </Text>
                      </View>
                    )}

                    {item.status === 'NEEDS ATTENTION' && (
                      <View style={styles.alertIconCircle}>
                        <Text style={styles.alertIconText}>!</Text>
                      </View>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Conversation View Section */}
          <View style={styles.conversationCard}>
            {/* Header */}
            <View style={styles.conversationHeader}>
              <Text style={styles.conversationTitle}>Conversation with Amara</Text>
              <View style={styles.engagedBadge}>
                <View
                  style={[
                    styles.engagedDot,
                    isTakenOver && { backgroundColor: '#FF9F0A' },
                  ]}
                />
                <Text
                  style={[
                    styles.engagedText,
                    isTakenOver && { color: '#FF9F0A' },
                  ]}
                >
                  {isTakenOver ? 'HUMAN AGENT ACTIVE' : 'AI BOT ENGAGED'}
                </Text>
              </View>
            </View>

            {/* User Message Bubble */}
            <View style={styles.incomingBubble}>
              <Text style={styles.incomingText}>
                I need someone to look at our central air unit. It keeps tripping the breaker.
              </Text>
            </View>

            {/* AI Response Bubble */}
            <View style={styles.outgoingContainer}>
              <View style={styles.outgoingBubble}>
                <View style={styles.aiTagRow}>
                  <MaterialCommunityIcons
                    name="lightning-bolt"
                    size={scaleWidth(12)}
                    color="#FF9F0A"
                  />
                  <Text style={styles.aiTagText}>Apex Speed Agent</Text>
                </View>
                <Text style={styles.outgoingText}>
                  I can dispatch a senior HVAC tech to your location. Would Tuesday at 2:00 PM work for an inspection?
                </Text>
              </View>
            </View>

            {/* Appointment Badge */}
            <View style={styles.appointmentBadgeContainer}>
              <View style={styles.appointmentBadge}>
                <Text style={styles.appointmentText}>
                  📅 AI booked appointment: Tue 2:00 PM
                </Text>
              </View>
            </View>

            {/* Interactive Take Over Slider */}
            {isTakenOver ? (
              <TouchableOpacity
                style={styles.completedButton}
                onPress={handleResetTakeOver}
                activeOpacity={0.8}
              >
                <Ionicons name="checkmark-circle" size={scaleWidth(20)} color="#10B981" />
                <Text style={styles.completedText}>You Have Control (Tap to reset AI)</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.slideTrack} onLayout={handleLayout}>
                <Animated.View style={[styles.progressFill, progressFillAnimatedStyle]} />

                <Animated.Text style={[styles.slideText, textAnimatedStyle]}>
                  Slide to Take Over from AI
                </Animated.Text>

                <GestureDetector gesture={panGesture}>
                  <Animated.View style={[styles.slideIconCircle, thumbAnimatedStyle]}>
                    <Ionicons name="chevron-forward-sharp" size={scaleWidth(18)} color="#000" />
                  </Animated.View>
                </GestureDetector>
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: '#0A0A0C',
  },
  container: {
    flex: 1,
    backgroundColor: '#0A0A0C',
  },
  scrollContent: {
    paddingHorizontal: scaleWidth(16),
    paddingTop: scaleHeight(12),
    paddingBottom: scaleHeight(30),
  },
  headerTitle: {
    fontSize: moderateScale(22),
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: scaleHeight(14),
  },
  filterContainer: {
    flexDirection: 'row',
    gap: scaleWidth(8),
    marginBottom: scaleHeight(16),
  },
  filterChip: {
    paddingHorizontal: scaleWidth(14),
    paddingVertical: scaleHeight(6),
    borderRadius: scaleWidth(16),
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterChipActive: {
    backgroundColor: '#FF9F0A',
  },
  filterChipInactive: {
    backgroundColor: '#1E1E24',
  },
  filterChipText: {
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
  filterChipTextActive: {
    color: '#000000',
  },
  filterChipTextInactive: {
    color: '#9CA3AF',
  },
  listContainer: {
    gap: scaleHeight(10),
    marginBottom: scaleHeight(16),
  },
  inboxCard: {
    backgroundColor: '#16161B',
    borderRadius: scaleWidth(12),
    padding: scaleWidth(12),
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#22222A',
  },
  inboxCardSelected: {
    borderColor: '#FF9F0A',
  },
  avatar: {
    width: scaleWidth(36),
    height: scaleWidth(36),
    borderRadius: scaleWidth(18),
    backgroundColor: '#26262E',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scaleWidth(10),
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: moderateScale(14),
  },
  cardContent: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scaleHeight(2),
  },
  clientName: {
    color: '#FFFFFF',
    fontSize: moderateScale(14),
    fontWeight: '700',
  },
  timeText: {
    color: '#6B7280',
    fontSize: moderateScale(10.5),
  },
  messageSnippet: {
    color: '#9CA3AF',
    fontSize: moderateScale(11.5),
    marginBottom: scaleHeight(6),
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  attentionBadge: {
    backgroundColor: 'rgba(180, 83, 9, 0.25)',
    paddingHorizontal: scaleWidth(6),
    paddingVertical: scaleHeight(2),
    borderRadius: scaleWidth(4),
  },
  attentionText: {
    color: '#F59E0B',
    fontSize: moderateScale(9),
    fontWeight: '700',
  },
  aiHandlingBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: scaleWidth(6),
    paddingVertical: scaleHeight(2),
    borderRadius: scaleWidth(4),
  },
  aiHandlingText: {
    color: '#10B981',
    fontSize: moderateScale(9),
    fontWeight: '700',
  },
  alertIconCircle: {
    width: scaleWidth(16),
    height: scaleWidth(16),
    borderRadius: scaleWidth(8),
    backgroundColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertIconText: {
    color: '#000000',
    fontSize: moderateScale(10),
    fontWeight: '900',
  },
  conversationCard: {
    backgroundColor: '#16161B',
    borderRadius: scaleWidth(14),
    padding: scaleWidth(14),
    borderWidth: 1,
    borderColor: '#22222A',
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scaleHeight(16),
  },
  conversationTitle: {
    color: '#FFFFFF',
    fontSize: moderateScale(13),
    fontWeight: '700',
  },
  engagedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  engagedDot: {
    width: scaleWidth(6),
    height: scaleWidth(6),
    borderRadius: scaleWidth(3),
    backgroundColor: '#10B981',
    marginRight: scaleWidth(4),
  },
  engagedText: {
    color: '#10B981',
    fontSize: moderateScale(10),
    fontWeight: '700',
  },
  incomingBubble: {
    backgroundColor: '#25252E',
    borderRadius: scaleWidth(12),
    borderBottomLeftRadius: scaleWidth(2),
    padding: scaleWidth(12),
    maxWidth: '82%',
    alignSelf: 'flex-start',
    marginBottom: scaleHeight(14),
  },
  incomingText: {
    color: '#D1D5DB',
    fontSize: moderateScale(12),
    lineHeight: scaleHeight(17),
  },
  outgoingContainer: {
    alignItems: 'flex-end',
    marginBottom: scaleHeight(14),
  },
  outgoingBubble: {
    backgroundColor: '#231D12',
    borderColor: '#6B4A12',
    borderWidth: 1,
    borderRadius: scaleWidth(12),
    borderBottomRightRadius: scaleWidth(2),
    padding: scaleWidth(12),
    maxWidth: '82%',
  },
  aiTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(4),
  },
  aiTagText: {
    color: '#F59E0B',
    fontSize: moderateScale(10),
    fontWeight: '700',
    marginLeft: scaleWidth(3),
  },
  outgoingText: {
    color: '#E5E7EB',
    fontSize: moderateScale(12),
    lineHeight: scaleHeight(17),
  },
  appointmentBadgeContainer: {
    alignItems: 'center',
    marginBottom: scaleHeight(16),
  },
  appointmentBadge: {
    backgroundColor: '#0F2A21',
    paddingHorizontal: scaleWidth(12),
    paddingVertical: scaleHeight(6),
    borderRadius: scaleWidth(20),
    borderWidth: 1,
    borderColor: '#10B981',
  },
  appointmentText: {
    color: '#10B981',
    fontSize: moderateScale(11),
    fontWeight: '600',
  },
  slideTrack: {
    backgroundColor: '#25252E',
    borderRadius: scaleWidth(24),
    height: scaleHeight(44),
    justifyContent: 'center',
    paddingHorizontal: scaleWidth(4),
    position: 'relative',
    overflow: 'hidden',
  },
  progressFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 159, 10, 0.25)',
    borderRadius: scaleWidth(24),
  },
  slideIconCircle: {
    width: scaleWidth(36),
    height: scaleWidth(36),
    borderRadius: scaleWidth(18),
    backgroundColor: '#FF9F0A',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    left: scaleWidth(4),
    zIndex: 2,
  },
  slideText: {
    color: '#9CA3AF',
    fontSize: moderateScale(12),
    fontWeight: '600',
    textAlign: 'center',
    width: '100%',
    position: 'absolute',
    zIndex: 1,
  },
  completedButton: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderWidth: 1,
    borderColor: '#10B981',
    borderRadius: scaleWidth(24),
    height: scaleHeight(44),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: scaleWidth(8),
  },
  completedText: {
    color: '#10B981',
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
});
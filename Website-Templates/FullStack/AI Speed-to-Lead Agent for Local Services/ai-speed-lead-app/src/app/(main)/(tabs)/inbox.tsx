import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
  LayoutChangeEvent,
} from 'react-native';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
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
import { getLeads, updateLead } from '../../../services/workspaceStore';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Responsive dynamic scaling helpers
const scaleWidth = (size: number) => (SCREEN_WIDTH / 375) * size;
const scaleHeight = (size: number) => (SCREEN_HEIGHT / 812) * size;
const moderateScale = (size: number, factor = 0.5) =>
  size + (scaleWidth(size) - size) * factor;

interface InboxLead {
  id: string;
  name: string;
  phone: string;
  service: string;
  summary: string;
  channel: string;
  status: string;
  createdAt: string;
  appointmentAt?: string;
  humanTakeover?: boolean;
  humanMessages?: { id: string; text: string; createdAt: string }[];
}

export default function AIInboxScreen() {
  const router = useRouter();
  const { leadId: requestedLeadId } = useLocalSearchParams<{ leadId?: string }>();
  const [activeTab, setActiveTab] = useState('All');
  const [isTakenOver, setIsTakenOver] = useState(false);
  const [replyDraft, setReplyDraft] = useState('');
  const [sendingReply, setSendingReply] = useState(false);
  const [trackWidth, setTrackWidth] = useState(0);
  const [leads, setLeads] = useState<InboxLead[]>([]);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const filterTabs = ['All', 'SMS', 'WhatsApp', 'Google'];
  const filteredLeads = leads.filter((lead) =>
    activeTab === 'All' || lead.channel.toLowerCase() === activeTab.toLowerCase()
  );
  const selectedLead = filteredLeads.find((lead) => lead.id === selectedLeadId) || filteredLeads[0];
  const loadLeads = useCallback(async () => {
    try {
      const saved: InboxLead[] = await getLeads();
      setLeads(saved);
      const visible = activeTab === 'All'
        ? saved
        : saved.filter((lead) => lead.channel.toLowerCase() === activeTab.toLowerCase());
      const requestedLead = requestedLeadId
        ? visible.find((lead) => lead.id === requestedLeadId)
        : undefined;
      const nextLead = requestedLead || visible[0];
      setSelectedLeadId(nextLead?.id || null);
      setIsTakenOver(Boolean(nextLead?.humanTakeover));
      setError('');
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Could not load the inbox.');
    } finally {
      setLoading(false);
    }
  }, [activeTab, requestedLeadId]);
  useFocusEffect(useCallback(() => { void loadLeads(); }, [loadLeads]));

  // Dimensions & limits
  const thumbSize = scaleWidth(36);
  const padding = scaleWidth(4);
  const maxTranslateX = Math.max(0, trackWidth - thumbSize - padding * 2);

  // Gesture shared value
  const translateX = useSharedValue(0);

  const handleTakeOverComplete = async () => {
    if (!selectedLead) return;
    try {
      const updated = await updateLead(selectedLead.id, { status: 'contacted', humanTakeover: true });
      setLeads(updated);
      setIsTakenOver(true);
    } catch (updateError) {
      translateX.value = withSpring(0, { damping: 15, stiffness: 150 });
      Alert.alert('Could not take over conversation', updateError instanceof Error ? updateError.message : 'Try again.');
    }
  };

  const handleResetTakeOver = async () => {
    if (!selectedLead) return;
    try {
      const updated = await updateLead(selectedLead.id, { humanTakeover: false });
      setLeads(updated);
      setIsTakenOver(false);
      translateX.value = withSpring(0, { damping: 15, stiffness: 150 });
    } catch (updateError) {
      Alert.alert('Could not return conversation', updateError instanceof Error ? updateError.message : 'Try again.');
    }
  };

  const sendHumanReply = async () => {
    const text = replyDraft.trim();
    if (!selectedLead || !text || sendingReply) return;
    setSendingReply(true);
    try {
      const humanMessages = [
        ...(selectedLead.humanMessages || []),
        { id: `human-${Date.now()}`, text, createdAt: new Date().toISOString() },
      ];
      const updated = await updateLead(selectedLead.id, {
        humanTakeover: true,
        status: 'contacted',
        humanMessages,
      });
      setLeads(updated);
      setIsTakenOver(true);
      setReplyDraft('');
    } catch (sendError) {
      Alert.alert('Could not send reply', sendError instanceof Error ? sendError.message : 'Try again.');
    } finally {
      setSendingReply(false);
    }
  };

  // Pan Gesture Setup
  const panGesture = Gesture.Pan()
    .enabled(!isTakenOver && Boolean(selectedLead))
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
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>AI Inbox</Text>
            <TouchableOpacity style={styles.aiAssistantButton} onPress={() => router.push('/assistant')}>
              <Ionicons name="sparkles" size={14} color="#111" />
              <Text style={styles.aiAssistantText}>AI Assistant</Text>
            </TouchableOpacity>
          </View>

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
                  onPress={() => {
                    setActiveTab(tab);
                    const nextLead = tab === 'All'
                      ? leads[0]
                      : leads.find((lead) => lead.channel.toLowerCase() === tab.toLowerCase());
                    setSelectedLeadId(nextLead?.id || null);
                    setIsTakenOver(Boolean(nextLead?.humanTakeover));
                    setReplyDraft('');
                    translateX.value = withSpring(0, { damping: 15, stiffness: 150 });
                  }}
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
            {loading ? <ActivityIndicator color="#FF9F0A" style={{ marginVertical: 20 }} /> : null}
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            {!loading && filteredLeads.length === 0 ? <Text style={styles.emptyText}>No leads in this channel yet.</Text> : null}
            {filteredLeads.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.inboxCard,
                  item.id === selectedLead?.id && styles.inboxCardSelected,
                ]}
                activeOpacity={0.85}
                onPress={() => {
                  setSelectedLeadId(item.id);
                  setIsTakenOver(Boolean(item.humanTakeover));
                  setReplyDraft('');
                  translateX.value = withSpring(0, { damping: 15, stiffness: 150 });
                }}
              >
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{item.name.slice(0, 1).toUpperCase()}</Text>
                </View>

                <View style={styles.cardContent}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.clientName}>{item.name}</Text>
                    <Text style={styles.timeText}>{new Date(item.createdAt).toLocaleDateString()}</Text>
                  </View>

                  <Text style={styles.messageSnippet} numberOfLines={1}>
                    {item.summary || item.service}
                  </Text>

                  <View style={styles.cardFooter}>
                    {item.status === 'new' ? (
                      <View style={styles.attentionBadge}>
                        <Text style={styles.attentionText}>NEEDS ATTENTION</Text>
                      </View>
                    ) : (
                      <View style={styles.aiHandlingBadge}>
                        <Text style={styles.aiHandlingText}>
                          {item.humanTakeover ? 'HUMAN OVERRIDE' : 'LOCAL DEMO'}
                        </Text>
                      </View>
                    )}

                    {item.status === 'new' && (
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
              <Text style={styles.conversationTitle}>{selectedLead ? `Conversation with ${selectedLead.name}` : 'No conversation selected'}</Text>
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
                  {isTakenOver ? 'HUMAN AGENT ACTIVE' : 'LOCAL DEMO VIEW'}
                </Text>
              </View>
            </View>

            {/* User Message Bubble */}
            <View style={styles.incomingBubble}>
              <Text style={styles.incomingText}>
                {selectedLead?.summary || 'Select a lead to see its service request details.'}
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
                  <Text style={styles.aiTagText}>Dispatch Assistant</Text>
                </View>
                <Text style={styles.outgoingText}>
                  {selectedLead ? `${selectedLead.service} request received via ${selectedLead.channel}. Use the assistant to continue the intake and qualify any missing details.` : 'Capture a service request with the AI assistant to start a conversation.'}
                </Text>
              </View>
            </View>

            {selectedLead?.humanMessages?.map((message) => (
              <View key={message.id} style={styles.humanMessageContainer}>
                <View style={styles.humanMessageBubble}>
                  <Text style={styles.humanMessageText}>{message.text}</Text>
                  <Text style={styles.humanMessageTime}>
                    {new Date(message.createdAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                  </Text>
                </View>
              </View>
            ))}

            {/* Appointment Badge */}
            <View style={styles.appointmentBadgeContainer}>
              <View style={styles.appointmentBadge}>
                <Text style={styles.appointmentText}>
                  {selectedLead?.appointmentAt ? `Requested visit: ${new Date(selectedLead.appointmentAt).toLocaleString()}` : selectedLead ? `Lead status: ${selectedLead.status}` : 'No appointment yet'}
                </Text>
              </View>
            </View>

            {/* Interactive Take Over Slider */}
            {isTakenOver ? (
              <>
                <View style={styles.replyComposer}>
                  <TextInput
                    value={replyDraft}
                    onChangeText={setReplyDraft}
                    onSubmitEditing={() => void sendHumanReply()}
                    placeholder="Type a reply as the human agent…"
                    placeholderTextColor="#7F8590"
                    style={styles.replyInput}
                    returnKeyType="send"
                    editable={!sendingReply}
                  />
                  <TouchableOpacity
                    style={[styles.replySendButton, (!replyDraft.trim() || sendingReply) && styles.replySendDisabled]}
                    disabled={!replyDraft.trim() || sendingReply}
                    onPress={() => void sendHumanReply()}
                  >
                    {sendingReply
                      ? <ActivityIndicator size="small" color="#111" />
                      : <Ionicons name="send" size={16} color="#111" />}
                  </TouchableOpacity>
                </View>
                <TouchableOpacity
                  style={styles.completedButton}
                  onPress={() => void handleResetTakeOver()}
                  activeOpacity={0.8}
                >
                  <Ionicons name="checkmark-circle" size={scaleWidth(20)} color="#10B981" />
                  <Text style={styles.completedText}>Return control to AI</Text>
                </TouchableOpacity>
              </>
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: scaleHeight(14),
  },
  aiAssistantButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleWidth(5),
    backgroundColor: '#FF9F0A',
    borderRadius: scaleWidth(8),
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(7),
  },
  aiAssistantText: {
    color: '#111111',
    fontSize: moderateScale(10),
    fontWeight: '800',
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
  emptyText: {
    color: '#9298A2',
    fontSize: moderateScale(11),
    paddingVertical: scaleHeight(14),
  },
  errorText: {
    color: '#FF8585',
    fontSize: moderateScale(11),
    paddingVertical: scaleHeight(8),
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
  humanMessageContainer: {
    alignItems: 'flex-end',
    marginBottom: scaleHeight(12),
  },
  humanMessageBubble: {
    backgroundColor: '#1C332B',
    borderRadius: scaleWidth(12),
    borderBottomRightRadius: scaleWidth(2),
    padding: scaleWidth(12),
    maxWidth: '82%',
  },
  humanMessageText: {
    color: '#E5E7EB',
    fontSize: moderateScale(12),
    lineHeight: scaleHeight(17),
  },
  humanMessageTime: {
    color: '#8DA99D',
    fontSize: moderateScale(9),
    marginTop: scaleHeight(5),
    textAlign: 'right',
  },
  replyComposer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleWidth(8),
    marginBottom: scaleHeight(10),
    padding: scaleWidth(8),
    borderRadius: scaleWidth(12),
    backgroundColor: '#0F1014',
    borderWidth: 1,
    borderColor: '#2A2B31',
  },
  replyInput: {
    flex: 1,
    minHeight: scaleHeight(38),
    maxHeight: scaleHeight(96),
    color: '#FFF',
    fontSize: moderateScale(12),
    paddingHorizontal: scaleWidth(6),
  },
  replySendButton: {
    width: scaleWidth(36),
    height: scaleWidth(36),
    borderRadius: scaleWidth(18),
    backgroundColor: '#FF9F0A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  replySendDisabled: {
    opacity: 0.45,
  },
});
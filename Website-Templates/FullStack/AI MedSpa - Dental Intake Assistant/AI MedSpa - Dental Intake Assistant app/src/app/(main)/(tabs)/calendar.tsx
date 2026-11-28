import React, { useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Animated,
  PanResponder,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Data Types
interface ScheduleItem {
  id: string;
  time: string;
  patientName?: string;
  service?: string;
  doctor?: string;
  status?: string;
  statusType?: 'green' | 'amber';
  isBooked: boolean;
}

interface SwipeableAppointmentCardProps {
  item: ScheduleItem;
  scaleW: (size: number) => number;
  scaleH: (size: number) => number;
  fontSizeBody: number;
  fontSizeBadge: number;
}

// Sample schedule data
const SCHEDULE_DATA: ScheduleItem[] = [
  {
    id: '1',
    time: '09:00\nAM',
    patientName: 'Alexander Chen',
    service: 'Invisalign Consult · Room 1',
    doctor: 'Dr. Aris',
    status: 'Deposit Paid - $100',
    statusType: 'green',
    isBooked: true,
  },
  {
    id: '2',
    time: '10:30\nAM',
    patientName: 'James Lipton',
    service: 'Botox Pre-Op · Room 2',
    doctor: 'Sarah L., NP',
    status: 'Pre-Op Reminder Sent',
    statusType: 'amber',
    isBooked: true,
  },
  {
    id: '3',
    time: '12:00 PM',
    isBooked: false,
  },
  {
    id: '4',
    time: '01:30 PM',
    patientName: 'Sarah Peterson',
    service: 'Dental Implant Intake · Room 1',
    doctor: 'Dr. Aris',
    status: 'Deposit Paid - $100',
    statusType: 'green',
    isBooked: true,
  },
  {
    id: '5',
    time: '03:00\nPM',
    isBooked: false,
  },
];

// Typed Swipeable Appointment Card Component
const SwipeableAppointmentCard: React.FC<SwipeableAppointmentCardProps> = ({
  item,
  scaleW,
  scaleH,
  fontSizeBody,
  fontSizeBadge,
}) => {
  const pan = useRef(new Animated.Value(0)).current;
  const maxSwipe = scaleW(-120);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dx < 0 && gestureState.dx >= maxSwipe) {
          pan.setValue(gestureState.dx);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < maxSwipe / 2) {
          Animated.spring(pan, {
            toValue: maxSwipe,
            useNativeDriver: false,
            bounciness: 4,
          }).start();
        } else {
          Animated.spring(pan, {
            toValue: 0,
            useNativeDriver: false,
            bounciness: 4,
          }).start();
        }
      },
    })
  ).current;

  const isGreen = item.statusType === 'green';
  const borderColor = isGreen ? '#00E5BE' : '#EAA122';
  const badgeBg = isGreen ? '#00E5BE1A' : '#EAA1221A';
  const badgeTextColor = isGreen ? '#00E5BE' : '#EAA122';

  return (
    <View style={styles.swipeCardContainer}>
      {/* Hidden Swipe Actions Behind the Card */}
      <View style={styles.hiddenActionsRow}>
        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#1E293B' }]}>
          <Ionicons name="pencil-outline" size={scaleW(18)} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#E11D48' }]}>
          <Ionicons name="trash-outline" size={scaleW(18)} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Slideable Front Card */}
      <Animated.View
        style={[
          styles.bookedCard,
          {
            borderColor: borderColor,
            padding: scaleW(14),
            borderRadius: scaleW(12),
            transform: [{ translateX: pan }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        <View style={styles.cardHeader}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.patientName, { fontSize: fontSizeBody }]}>
              {item.patientName}
            </Text>
            <Text style={[styles.serviceText, { fontSize: fontSizeBadge, marginTop: scaleH(2) }]}>
              {item.service}
            </Text>
          </View>

          <View style={[styles.doctorBadge, { paddingHorizontal: scaleW(8), paddingVertical: scaleH(4) }]}>
            <Text style={[styles.doctorText, { fontSize: fontSizeBadge - 1 }]}>
              {item.doctor}
            </Text>
          </View>
        </View>

        {/* Status Pill */}
        <View
          style={[
            styles.statusPill,
            {
              backgroundColor: badgeBg,
              marginTop: scaleH(10),
              paddingHorizontal: scaleW(8),
              paddingVertical: scaleH(4),
            },
          ]}
        >
          <View
            style={[
              styles.statusDot,
              { backgroundColor: badgeTextColor, width: scaleW(6), height: scaleW(6) },
            ]}
          />
          <Text style={[styles.statusText, { fontSize: fontSizeBadge, color: badgeTextColor }]}>
            {item.status}
          </Text>
        </View>
      </Animated.View>
    </View>
  );
};

export default function ConsultCalendarScreen() {
  const { width, height } = useWindowDimensions();

  // Responsive scaling logic
  const scaleW = (size: number) => (width / 375) * size;
  const scaleH = (size: number) => (height / 812) * size;

  const fontSizeHeader = Math.max(18, Math.min(scaleW(22), 26));
  const fontSizeBody = Math.max(13, Math.min(scaleW(14), 17));
  const fontSizeBadge = Math.max(10, Math.min(scaleW(11), 13));
  const fontSizeTime = Math.max(11, Math.min(scaleW(12), 14));

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#060913" />

      <ScrollView
        contentContainerStyle={[
          styles.scrollContainer,
          { paddingHorizontal: scaleW(16), paddingBottom: scaleH(30) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={[styles.headerRow, { marginTop: scaleH(12), marginBottom: scaleH(20) }]}>
          <View>
            <Text style={[styles.title, { fontSize: fontSizeHeader }]}>
              Consult Calendar
            </Text>
            <Text style={[styles.subtitle, { fontSize: fontSizeBadge, marginTop: scaleH(2) }]}>
              Clinical Rooms Allocation
            </Text>
          </View>

          {/* Date Selector Badge */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.dateSelector,
              { paddingHorizontal: scaleW(10), paddingVertical: scaleH(6), borderRadius: scaleW(8) },
            ]}
          >
            <Ionicons name="calendar-outline" size={scaleW(14)} color="#94A3B8" style={{ marginRight: 6 }} />
            <Text style={[styles.dateText, { fontSize: fontSizeBadge }]}>Today, Oct 14</Text>
          </TouchableOpacity>
        </View>

        {/* Schedule Slots */}
        {SCHEDULE_DATA.map((item) => (
          <View key={item.id} style={[styles.slotRow, { marginBottom: scaleH(16) }]}>
            {/* Left Time Column */}
            <View style={[styles.timeColumn, { width: scaleW(60) }]}>
              <Text style={[styles.timeText, { fontSize: fontSizeTime }]}>{item.time}</Text>
            </View>

            {/* Right Slot Content */}
            <View style={{ flex: 1 }}>
              {item.isBooked ? (
                <SwipeableAppointmentCard
                  item={item}
                  scaleW={scaleW}
                  scaleH={scaleH}
                  fontSizeBody={fontSizeBody}
                  fontSizeBadge={fontSizeBadge}
                />
              ) : (
                /* Unbooked / Available Slot */
                <View
                  style={[
                    styles.unbookedCard,
                    {
                      paddingVertical: scaleH(12),
                      paddingHorizontal: scaleW(14),
                      borderRadius: scaleW(10),
                    },
                  ]}
                >
                  <Text style={[styles.unbookedText, { fontSize: fontSizeBadge }]}>
                    No Appointment Scheduled
                  </Text>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={[
                      styles.quickBookBtn,
                      { paddingHorizontal: scaleW(10), paddingVertical: scaleH(5), borderRadius: scaleW(6) },
                    ]}
                  >
                    <Text style={[styles.quickBookText, { fontSize: fontSizeBadge }]}>
                      + Quick Book
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#060913',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
  subtitle: {
    color: '#00E5BE',
    fontWeight: '500',
  },
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  dateText: {
    color: '#D1D5DB',
    fontWeight: '600',
  },
  slotRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  timeColumn: {
    justifyContent: 'flex-start',
    paddingTop: 4,
  },
  timeText: {
    color: '#94A3B8',
    fontWeight: '600',
    lineHeight: 16,
  },
  swipeCardContainer: {
    position: 'relative',
    justifyContent: 'center',
  },
  hiddenActionsRow: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: 120,
  },
  actionBtn: {
    width: 44,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginLeft: 6,
  },
  bookedCard: {
    backgroundColor: '#091220',
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  patientName: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  serviceText: {
    color: '#64748B',
    fontWeight: '500',
  },
  doctorBadge: {
    backgroundColor: '#162032',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#23314D',
  },
  doctorText: {
    color: '#94A3B8',
    fontWeight: '600',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: 12,
  },
  statusDot: {
    borderRadius: 6,
    marginRight: 6,
  },
  statusText: {
    fontWeight: '700',
  },
  unbookedCard: {
    backgroundColor: '#09101C',
    borderWidth: 1,
    borderColor: '#131C2E',
    borderStyle: 'dashed',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  unbookedText: {
    color: '#475569',
    fontWeight: '500',
  },
  quickBookBtn: {
    backgroundColor: '#091D26',
    borderWidth: 1,
    borderColor: '#005C53',
  },
  quickBookText: {
    color: '#00E5BE',
    fontWeight: '600',
  },
});
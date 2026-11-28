import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Switch,
  TouchableOpacity,
} from 'react-native';
import { Ionicons, Feather, FontAwesome5 } from '@expo/vector-icons';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Responsive scaling utilities
const scaleWidth = (size: number) => (SCREEN_WIDTH / 375) * size;
const scaleHeight = (size: number) => (SCREEN_HEIGHT / 812) * size;
const moderateScale = (size: number, factor = 0.5) =>
  size + (scaleWidth(size) - size) * factor;

interface ScheduleCardProps {
  id: string;
  time: string;
  status: 'CONFIRMED' | 'PENDING QUOTE';
  title: string;
  client: string;
  location: string;
  technician: string;
  amount: string;
  notificationEnabled: boolean;
}

const SCHEDULE_DATA: ScheduleCardProps[] = [
  {
    id: '1',
    time: '9:00 AM — 10:30 AM',
    status: 'CONFIRMED',
    title: 'AC Unit Replacement',
    client: 'Amara Okafor',
    location: 'Gra Phase 2, Port Harcourt',
    technician: 'Engr. Jude',
    amount: '₦185,000',
    notificationEnabled: true,
  },
  {
    id: '2',
    time: '11:00 AM — 12:30 PM',
    status: 'CONFIRMED',
    title: 'Compressor Diagnostics',
    client: 'Tunde Bakare',
    location: 'Trans Amadi, Port Harcourt',
    technician: 'Tech Gift',
    amount: '₦45,000',
    notificationEnabled: true,
  },
  {
    id: '3',
    time: '2:00 PM — 3:30 PM',
    status: 'PENDING QUOTE',
    title: 'Emergency Leak Repair',
    client: 'Chidi Benson',
    location: 'Peter Odili Rd, Port Harcourt',
    technician: 'Unassigned',
    amount: 'Pending Quote',
    notificationEnabled: false,
  },
];

export default function ScheduleDispatchScreen() {
  const [schedules, setSchedules] = useState<ScheduleCardProps[]>(SCHEDULE_DATA);

  const toggleNotification = (id: string) => {
    setSchedules((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, notificationEnabled: !item.notificationEnabled } : item
      )
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0C" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Title */}
        <Text style={styles.headerTitle}>Schedule & Dispatch</Text>

        {/* Date Picker Selector */}
        <TouchableOpacity style={styles.dateSelector} activeOpacity={0.8}>
          <Text style={styles.dateText}>Today — Tue, Sep 5</Text>
          <Feather name="calendar" size={scaleWidth(16)} color="#FF9F0A" />
        </TouchableOpacity>

        {/* Schedule List */}
        <View style={styles.listContainer}>
          {schedules.map((item) => (
            <View key={item.id} style={styles.card}>
              {/* Card Header: Time & Status Badge */}
              <View style={styles.cardHeader}>
                <View style={styles.timeRow}>
                  <Ionicons name="time-outline" size={scaleWidth(14)} color="#9CA3AF" />
                  <Text style={styles.timeText}>{item.time}</Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    item.status === 'CONFIRMED'
                      ? styles.statusConfirmedBg
                      : styles.statusPendingBg,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      item.status === 'CONFIRMED'
                        ? styles.statusConfirmedText
                        : styles.statusPendingText,
                    ]}
                  >
                    {item.status}
                  </Text>
                </View>
              </View>

              {/* Title & Client Location */}
              <Text style={styles.jobTitle}>{item.title}</Text>
              <Text style={styles.clientLocation}>
                {item.client} <Text style={styles.dashColor}>—</Text> {item.location}
              </Text>

              {/* Technician Info & Price Row */}
              <View style={styles.techAmountRow}>
                <View style={styles.techContainer}>
                  <View style={styles.techAvatar}>
                    <FontAwesome5 name="user-alt" size={scaleWidth(10)} color="#FF9F0A" />
                  </View>
                  <Text style={styles.techName}>{item.technician}</Text>
                </View>

                <Text
                  style={[
                    styles.amountText,
                    item.status === 'PENDING QUOTE' && styles.pendingAmountText,
                  ]}
                >
                  {item.amount}
                </Text>
              </View>

              {/* Arrival Notification Toggle */}
              <View style={styles.notificationRow}>
                <Text style={styles.notificationText}>Arrival Notification</Text>
                <Switch
                  value={item.notificationEnabled}
                  onValueChange={() => toggleNotification(item.id)}
                  trackColor={{ false: '#26262E', true: '#10B981' }}
                  thumbColor="#FFFFFF"
                  ios_backgroundColor="#26262E"
                  style={styles.switchStyle}
                />
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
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
    marginBottom: scaleHeight(16),
  },
  dateSelector: {
    backgroundColor: '#16161B',
    borderRadius: scaleWidth(10),
    paddingHorizontal: scaleWidth(14),
    paddingVertical: scaleHeight(12),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#22222A',
    marginBottom: scaleHeight(16),
  },
  dateText: {
    color: '#FFFFFF',
    fontSize: moderateScale(13.5),
    fontWeight: '600',
  },
  listContainer: {
    gap: scaleHeight(14),
  },
  card: {
    backgroundColor: '#16161B',
    borderRadius: scaleWidth(14),
    padding: scaleWidth(14),
    borderWidth: 1,
    borderColor: '#22222A',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scaleHeight(10),
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    color: '#D1D5DB',
    fontSize: moderateScale(11.5),
    fontWeight: '700',
    marginLeft: scaleWidth(5),
  },
  statusBadge: {
    paddingHorizontal: scaleWidth(8),
    paddingVertical: scaleHeight(4),
    borderRadius: scaleWidth(4),
  },
  statusConfirmedBg: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
  },
  statusPendingBg: {
    backgroundColor: 'rgba(217, 119, 6, 0.2)',
  },
  statusText: {
    fontSize: moderateScale(9),
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  statusConfirmedText: {
    color: '#10B981',
  },
  statusPendingText: {
    color: '#F59E0B',
  },
  jobTitle: {
    color: '#FFFFFF',
    fontSize: moderateScale(15),
    fontWeight: '700',
    marginBottom: scaleHeight(4),
  },
  clientLocation: {
    color: '#9CA3AF',
    fontSize: moderateScale(11.5),
    marginBottom: scaleHeight(14),
  },
  dashColor: {
    color: '#4B5563',
  },
  techAmountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scaleHeight(14),
  },
  techContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  techAvatar: {
    width: scaleWidth(22),
    height: scaleWidth(22),
    borderRadius: scaleWidth(11),
    backgroundColor: '#26262E',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scaleWidth(8),
  },
  techName: {
    color: '#D1D5DB',
    fontSize: moderateScale(12),
    fontWeight: '500',
  },
  amountText: {
    color: '#FF9F0A',
    fontSize: moderateScale(13.5),
    fontWeight: '800',
  },
  pendingAmountText: {
    color: '#F59E0B',
    fontSize: moderateScale(12.5),
  },
  notificationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: scaleHeight(6),
  },
  notificationText: {
    color: '#6B7280',
    fontSize: moderateScale(11.5),
    fontWeight: '500',
  },
  switchStyle: {
    transform: [
      { scaleX: scaleWidth(0.8) },
      { scaleY: scaleWidth(0.8) },
    ],
  },
});
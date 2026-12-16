import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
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
import { useFocusEffect } from 'expo-router';
import { getLeads, getServicePrices, getTeam, updateLead } from '../../../services/workspaceStore';
import { findServiceLabel } from '../../../services/servicePricing';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Responsive scaling utilities
const scaleWidth = (size: number) => (SCREEN_WIDTH / 375) * size;
const scaleHeight = (size: number) => (SCREEN_HEIGHT / 812) * size;
const moderateScale = (size: number, factor = 0.5) =>
  size + (scaleWidth(size) - size) * factor;

interface ScheduleCardProps {
  id: string;
  leadId: string;
  time: string;
  status: 'CONFIRMED' | 'PENDING QUOTE' | 'COMPLETED';
  title: string;
  client: string;
  location: string;
  technician: string;
  amount: string;
  amountNote: string;
  notificationEnabled: boolean;
}

interface StoredLead {
  id: string;
  service: string;
  name: string;
  location?: string;
  status: string;
  value?: number;
  estimatedPriceMin?: number;
  estimatedPriceMax?: number;
  appointmentAt?: string;
  assignedTech?: string;
  arrivalNotification?: boolean;
}

const toSchedule = (lead: StoredLead, servicePrices: Record<string, { min: number | null; max: number | null }>): ScheduleCardProps => {
  const appointment = lead.appointmentAt ? new Date(lead.appointmentAt) : null;
  const time = appointment && !Number.isNaN(appointment.getTime())
    ? appointment.toLocaleString()
    : 'Needs scheduling';
  const status = lead.status === 'completed'
    ? 'COMPLETED'
    : lead.status === 'booked' ? 'CONFIRMED' : 'PENDING QUOTE';

  const storedEstimate = Number.isFinite(lead.estimatedPriceMin)
    && Number.isFinite(lead.estimatedPriceMax)
    && Number(lead.estimatedPriceMin) > 0
    && Number(lead.estimatedPriceMax) >= Number(lead.estimatedPriceMin);
  const configuredPrice = servicePrices[findServiceLabel(lead.service)];
  const estimatedMin = storedEstimate ? lead.estimatedPriceMin : configuredPrice?.min;
  const estimatedMax = storedEstimate ? lead.estimatedPriceMax : configuredPrice?.max;
  const hasEstimate = typeof estimatedMin === 'number'
    && typeof estimatedMax === 'number'
    && Number.isFinite(estimatedMin)
    && Number.isFinite(estimatedMax)
    && Number(estimatedMin) > 0
    && Number(estimatedMax) >= Number(estimatedMin);
  const estimateText = hasEstimate
    ? `Est. ₦${Number(estimatedMin).toLocaleString('en-NG')}–₦${Number(estimatedMax).toLocaleString('en-NG')}`
    : '';
  const amount = lead.value
    ? `₦${lead.value.toLocaleString('en-NG')}`
    : estimateText || 'Quote Needed';

  return {
    id: lead.id,
    leadId: lead.id,
    time,
    status,
    title: lead.service,
    client: lead.name,
    location: lead.location || 'Location not provided',
    technician: lead.assignedTech || 'Unassigned',
    amount,
    amountNote: lead.value
      ? 'Recorded job value'
      : estimateText
        ? 'Demo estimate; confirm final quote'
        : 'No service price configured',
    notificationEnabled: Boolean(lead.arrivalNotification),
  };
};

export default function ScheduleDispatchScreen() {
  const [schedules, setSchedules] = useState<ScheduleCardProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const loadSchedules = useCallback(async () => {
    try {
      const [leads, servicePrices] = await Promise.all([getLeads(), getServicePrices()]);
      setSchedules((leads as StoredLead[]).map((lead) => toSchedule(lead, servicePrices)));
      setError('');
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Could not load dispatch jobs.');
    } finally {
      setLoading(false);
    }
  }, []);
  useFocusEffect(useCallback(() => { void loadSchedules(); }, [loadSchedules]));

  const toggleNotification = async (item: ScheduleCardProps) => {
    try {
      await updateLead(item.leadId, { arrivalNotification: !item.notificationEnabled });
      await loadSchedules();
    } catch (updateError) {
      Alert.alert('Could not update notification', updateError instanceof Error ? updateError.message : 'Try again.');
    }
  };

  const markCompleted = async (item: ScheduleCardProps) => {
    try {
      await updateLead(item.leadId, { status: 'completed' });
      await loadSchedules();
    } catch (updateError) {
      Alert.alert('Could not complete job', updateError instanceof Error ? updateError.message : 'Try again.');
    }
  };

  const assignTechnician = async (item: ScheduleCardProps) => {
    try {
      const team = await getTeam();
      const available = team.find((member: { available: boolean; name: string }) =>
        member.available && member.name !== item.technician
      ) || team.find((member: { available: boolean }) => member.available);
      if (!available) {
        Alert.alert('No technician available', 'Add a technician or mark a team member as available in Team settings.');
        return;
      }
      await updateLead(item.leadId, { assignedTech: available.name });
      await loadSchedules();
    } catch (assignError) {
      Alert.alert('Could not assign technician', assignError instanceof Error ? assignError.message : 'Try again.');
    }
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
          <Text style={styles.dateText}>Today — {new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</Text>
          <Feather name="calendar" size={scaleWidth(16)} color="#FF9F0A" />
        </TouchableOpacity>
        <Text style={styles.demoNote}>Arrival reminder preferences are stored locally; this demo does not send notifications.</Text>

        {/* Schedule List */}
        <View style={styles.listContainer}>
          {loading ? <ActivityIndicator color="#FF9F0A" style={{ marginVertical: 24 }} /> : null}
          {error ? <Text style={{ color: '#FF8585' }}>{error}</Text> : null}
          {!loading && !error && schedules.length === 0 ? <Text style={styles.emptyText}>No leads to dispatch yet. New requests will appear here.</Text> : null}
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
                    item.status !== 'PENDING QUOTE'
                      ? styles.statusConfirmedBg
                      : styles.statusPendingBg,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      item.status !== 'PENDING QUOTE'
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

                <View style={styles.amountBlock}>
                  <Text
                    style={[
                      styles.amountText,
                      item.status === 'PENDING QUOTE' && styles.pendingAmountText,
                    ]}
                  >
                    {item.amount}
                  </Text>
                  <Text style={styles.amountNote}>{item.amountNote}</Text>
                </View>
              </View>

              {/* Arrival Notification Toggle */}
              <View style={styles.notificationRow}>
                <Text style={styles.notificationText}>Arrival Notification</Text>
                <Switch
                  value={item.notificationEnabled}
                  onValueChange={() => void toggleNotification(item)}
                  trackColor={{ false: '#26262E', true: '#10B981' }}
                  thumbColor="#FFFFFF"
                  ios_backgroundColor="#26262E"
                  style={styles.switchStyle}
                />
              </View>
              {!item.technician || item.technician === 'Unassigned' ? (
                <TouchableOpacity style={styles.completeButton} onPress={() => void assignTechnician(item)}>
                  <Text style={styles.completeButtonText}>Assign available technician</Text>
                </TouchableOpacity>
              ) : null}
              {item.status !== 'COMPLETED' ? (
                <TouchableOpacity style={styles.completeButton} onPress={() => void markCompleted(item)}>
                  <Text style={styles.completeButtonText}>Mark job complete</Text>
                </TouchableOpacity>
              ) : null}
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
  amountBlock: {
    alignItems: 'flex-end',
    flexShrink: 1,
  },
  amountNote: {
    color: '#818792',
    fontSize: moderateScale(8.5),
    marginTop: scaleHeight(3),
    textAlign: 'right',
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
  emptyText: {
    color: '#9298A2',
    paddingVertical: scaleHeight(20),
    fontSize: moderateScale(12),
  },
  demoNote: {
    color: '#777E89',
    fontSize: moderateScale(9),
    marginTop: -scaleHeight(10),
    marginBottom: scaleHeight(10),
  },
  completeButton: {
    alignItems: 'center',
    backgroundColor: '#22222A',
    borderRadius: scaleWidth(8),
    marginTop: scaleHeight(8),
    paddingVertical: scaleHeight(9),
  },
  completeButtonText: {
    color: '#D1D5DB',
    fontSize: moderateScale(11),
    fontWeight: '700',
  },
  switchStyle: {
    transform: [
      { scaleX: scaleWidth(0.8) },
      { scaleY: scaleWidth(0.8) },
    ],
  },
});
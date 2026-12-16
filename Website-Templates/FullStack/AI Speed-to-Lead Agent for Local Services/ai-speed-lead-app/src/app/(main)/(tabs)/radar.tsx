import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import {
  Ionicons,
  MaterialCommunityIcons,
  FontAwesome5,
} from '@expo/vector-icons';
import { getBusinessProfile, getLeads, updateLead } from '../../../services/workspaceStore';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Dynamic responsive scaling functions based on standard 375x812 base screen size
const scaleWidth = (size: number) => (SCREEN_WIDTH / 375) * size;
const scaleHeight = (size: number) => (SCREEN_HEIGHT / 812) * size;
const moderateScale = (size: number, factor = 0.5) =>
  size + (scaleWidth(size) - size) * factor;

interface FeedCardProps {
  id: string;
  phone: string;
  category: string;
  channel: string;
  name: string;
  description: string;
  responseTime: string;
  priority: string;
  status: string;
}

interface StoredLead {
  id: string;
  phone: string;
  service: string;
  channel: string;
  name: string;
  summary: string;
  priority: string;
  status: string;
}

const toFeedLead = (lead: StoredLead): FeedCardProps => ({
  id: lead.id,
  phone: lead.phone,
  category: lead.service,
  channel: lead.channel,
  name: lead.name,
  description: lead.summary,
  responseTime: 'under 1 min',
  priority: lead.priority,
  status: lead.status,
});

export default function RadarScreen() {
  const router = useRouter();
  const [leads, setLeads] = useState<FeedCardProps[]>([]);
  const [businessName, setBusinessName] = useState('');
  const [serviceArea, setServiceArea] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const loadLeads = useCallback(async () => {
    try {
      const [saved, profile] = await Promise.all([getLeads(), getBusinessProfile()]);
      setLeads((saved as StoredLead[]).map(toFeedLead));
      setBusinessName(profile.businessName);
      setServiceArea(profile.serviceArea);
      setError('');
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Could not load the live lead feed.');
    } finally {
      setLoading(false);
    }
  }, []);
  useFocusEffect(useCallback(() => { void loadLeads(); }, [loadLeads]));

  const takeOver = async (lead: FeedCardProps) => {
    try {
      const next = await updateLead(lead.id, { status: 'contacted', humanTakeover: true });
      setLeads((next as StoredLead[]).map(toFeedLead));
    } catch (updateError) {
      Alert.alert('Could not take over lead', updateError instanceof Error ? updateError.message : 'Try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0C" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>{businessName || 'Your business'}</Text>
            <Text style={styles.subtitle}>{serviceArea || 'Local service area'}</Text>
          </View>
          <View style={styles.statusBadge}>
            <View style={styles.activeDot} />
            <Text style={styles.statusText}>LOCAL DEMO · {leads.length} leads</Text>
          </View>
        </View>

        {/* Highlight Stats Banner */}
        <View style={styles.statsBanner}>
          <MaterialCommunityIcons name="lightning-bolt" size={scaleWidth(16)} color="#F59E0B" />
          <Text style={styles.statsText}>{leads.filter((lead) => lead.status !== 'new').length} leads already followed up</Text>
        </View>

        {/* Live Feed Header */}
        <View style={styles.feedHeader}>
          <View style={styles.liveDot} />
          <Text style={styles.feedTitle}>LEAD FEED</Text>
        </View>

        {/* Feed Cards */}
        {error ? <Text style={{ color: '#FF8585', marginBottom: 10 }}>{error}</Text> : null}
        {loading ? <ActivityIndicator color="#FF9F0A" style={{ marginVertical: 28 }} /> : null}
        {!loading && leads.length === 0 ? <Text style={{ color: '#9298A2', paddingVertical: 24 }}>No leads yet. Open the Leads tab to add a customer request.</Text> : null}
        {leads.map((item) => (
          <View key={item.id} style={styles.card}>
            {/* Top Bar inside Card */}
            <View style={styles.cardHeader}>
              <View style={[styles.categoryBadge, item.priority === 'urgent' && { backgroundColor: 'rgba(239,68,68,0.15)' }]}>
                <Text style={[styles.categoryText, item.priority === 'urgent' && { color: '#EF4444' }]}>
                  {item.category}
                </Text>
              </View>
              <View style={styles.channelBadge}>
                <Ionicons
                  name="chatbox-outline"
                  size={scaleWidth(12)}
                  color="#9CA3AF"
                  style={styles.channelIcon}
                />
                <Text style={styles.channelText}>{item.channel}</Text>
              </View>
            </View>

            {/* Content Details */}
            <Text style={styles.clientName}>{item.name}</Text>
            <Text style={styles.description} numberOfLines={2}>
              {item.description || 'New service request. Review the customer details.'}
            </Text>

            {/* Auto-Responded Metric */}
            <View style={styles.metricRow}>
              <MaterialCommunityIcons
                name="lightning-bolt-outline"
                size={scaleWidth(14)}
                color="#F59E0B"
              />
              <Text style={styles.metricText}>
                Status: <Text style={styles.metricBold}>{item.status.toUpperCase()}</Text>
              </Text>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionRow}>
              <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={() => {
                if (!item.phone) return Alert.alert('Phone number missing', 'Add a phone number to this lead first.');
                void Linking.openURL(`tel:${item.phone}`).catch(() => Alert.alert('Could not start the call', 'Check that your device supports phone calls.'));
              }}>
                <Text style={styles.btnPrimaryText}>Call</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.btn, styles.btnSecondary]} onPress={() => router.push({ pathname: '/inbox', params: { leadId: item.id } })}>
                <Text style={styles.btnSecondaryText}>Chat</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.btn, styles.btnSecondary]} onPress={() => void takeOver(item)}>
                <Text style={styles.btnSecondaryText}>{item.status === 'contacted' ? 'In progress' : 'Take Over'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Floating Bottom Action Card */}
      <View style={styles.floatingContainer}>
        <TouchableOpacity style={styles.floatingCard} activeOpacity={0.9} onPress={() => router.push('/assistant')}>
          <View style={styles.floatingTextContainer}>
            <Text style={styles.floatingTitle}>Ring warm lead now</Text>
            <Text style={styles.floatingSubtitle} numberOfLines={1}>
              Create and qualify a service lead
            </Text>
          </View>
          <View style={styles.phoneIconCircle}>
            <FontAwesome5 name="phone-alt" size={scaleWidth(14)} color="#FF9F0A" />
          </View>
        </TouchableOpacity>
      </View>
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
    paddingBottom: scaleHeight(110),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: scaleHeight(12),
  },
  title: {
    fontSize: moderateScale(22),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: moderateScale(12),
    color: '#6B7280',
    marginTop: scaleHeight(2),
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(6),
    borderRadius: scaleWidth(20),
  },
  activeDot: {
    width: scaleWidth(6),
    height: scaleWidth(6),
    borderRadius: scaleWidth(3),
    backgroundColor: '#10B981',
    marginRight: scaleWidth(6),
  },
  statusText: {
    color: '#10B981',
    fontSize: moderateScale(11),
    fontWeight: '600',
  },
  statsBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(12),
    borderRadius: scaleWidth(8),
    marginBottom: scaleHeight(20),
  },
  statsText: {
    color: '#F59E0B',
    fontSize: moderateScale(12),
    fontWeight: '700',
    marginLeft: scaleWidth(6),
  },
  feedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(12),
  },
  liveDot: {
    width: scaleWidth(7),
    height: scaleWidth(7),
    borderRadius: scaleWidth(3.5),
    backgroundColor: '#EF4444',
    marginRight: scaleWidth(8),
  },
  feedTitle: {
    color: '#FFFFFF',
    fontSize: moderateScale(13),
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  card: {
    backgroundColor: '#16161B',
    borderRadius: scaleWidth(14),
    padding: scaleWidth(14),
    marginBottom: scaleHeight(14),
    borderWidth: 1,
    borderColor: '#22222A',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scaleHeight(10),
  },
  categoryBadge: {
    paddingHorizontal: scaleWidth(8),
    paddingVertical: scaleHeight(4),
    borderRadius: scaleWidth(4),
  },
  categoryText: {
    fontSize: moderateScale(9.5),
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  channelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#22222A',
    paddingHorizontal: scaleWidth(8),
    paddingVertical: scaleHeight(4),
    borderRadius: scaleWidth(6),
  },
  channelIcon: {
    marginRight: scaleWidth(4),
  },
  channelText: {
    color: '#9CA3AF',
    fontSize: moderateScale(10.5),
    fontWeight: '500',
  },
  clientName: {
    color: '#FFFFFF',
    fontSize: moderateScale(15),
    fontWeight: '700',
    marginBottom: scaleHeight(4),
  },
  description: {
    color: '#9CA3AF',
    fontSize: moderateScale(12),
    lineHeight: scaleHeight(16),
    marginBottom: scaleHeight(10),
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(14),
  },
  metricText: {
    color: '#F59E0B',
    fontSize: moderateScale(11.5),
    marginLeft: scaleWidth(4),
  },
  metricBold: {
    fontWeight: '700',
  },
  actionRow: {
    flexDirection: 'row',
    gap: scaleWidth(8),
  },
  btn: {
    flex: 1,
    paddingVertical: scaleHeight(9),
    borderRadius: scaleWidth(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimary: {
    backgroundColor: '#FF9F0A',
  },
  btnPrimaryText: {
    color: '#000000',
    fontWeight: '700',
    fontSize: moderateScale(12),
  },
  btnSecondary: {
    backgroundColor: '#25252E',
  },
  btnSecondaryText: {
    color: '#D1D5DB',
    fontWeight: '600',
    fontSize: moderateScale(12),
  },
  floatingContainer: {
    position: 'absolute',
    bottom: scaleHeight(20),
    left: scaleWidth(16),
    right: scaleWidth(16),
  },
  floatingCard: {
    backgroundColor: '#FF9F0A',
    borderRadius: scaleWidth(14),
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(16),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 8,
    shadowColor: '#FF9F0A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  floatingTextContainer: {
    flex: 1,
    marginRight: scaleWidth(12),
  },
  floatingTitle: {
    color: '#000000',
    fontSize: moderateScale(13.5),
    fontWeight: '800',
    marginBottom: scaleHeight(2),
  },
  floatingSubtitle: {
    color: 'rgba(0, 0, 0, 0.7)',
    fontSize: moderateScale(11),
    fontWeight: '500',
  },
  phoneIconCircle: {
    width: scaleWidth(36),
    height: scaleWidth(36),
    borderRadius: scaleWidth(18),
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
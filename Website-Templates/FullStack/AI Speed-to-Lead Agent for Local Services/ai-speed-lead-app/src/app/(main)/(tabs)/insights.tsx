import React, { useCallback, useState } from 'react';
import { ActivityIndicator, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { getLeads } from '../../../services/workspaceStore';

type Lead = { id: string; status: string; priority: string; value: number; channel: string; createdAt: string };

export default function InsightsScreen() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setLeads(await getLeads());
      setError('');
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Could not load insights.');
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(useCallback(() => { void load(); }, [load]));

  const booked = leads.filter((lead) => ['booked', 'completed'].includes(lead.status));
  const pipelineValue = leads.filter((lead) => !['lost'].includes(lead.status)).reduce((sum, lead) => sum + Number(lead.value || 0), 0);
  const responseRate = leads.length ? Math.round((leads.filter((lead) => lead.status !== 'new').length / leads.length) * 100) : 0;
  const channels = [...new Set(leads.map((lead) => lead.channel))].map((channel) => ({
    channel,
    count: leads.filter((lead) => lead.channel === channel).length,
  }));

  if (loading) return <SafeAreaView style={styles.screen}><ActivityIndicator color="#FF9F0A" style={{ marginTop: 36 }} /></SafeAreaView>;

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0C" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Performance</Text>
        <Text style={styles.subtitle}>Lead activity and booking outcomes on this device.</Text>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <View style={styles.grid}>
          <Metric label="Total leads" value={String(leads.length)} detail="All saved requests" />
          <Metric label="Booked jobs" value={String(booked.length)} detail="Booked or completed" />
          <Metric label="Follow-up rate" value={`${responseRate}%`} detail="Moved beyond new" />
          <Metric label="Pipeline value" value={`₦${pipelineValue.toLocaleString('en-NG')}`} detail="Excludes lost leads" />
        </View>
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Lead status</Text>
          {['new', 'contacted', 'booked', 'completed', 'lost'].map((status) => {
            const count = leads.filter((lead) => lead.status === status).length;
            const percent = leads.length ? Math.max((count / leads.length) * 100, count ? 4 : 0) : 0;
            return <View key={status} style={styles.barRow}>
              <Text style={styles.barLabel}>{status}</Text>
              <View style={styles.barTrack}><View style={[styles.barFill, { width: `${percent}%` }]} /></View>
              <Text style={styles.barCount}>{count}</Text>
            </View>;
          })}
        </View>
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Lead sources</Text>
          {channels.length ? channels.map(({ channel, count }) => (
            <View key={channel} style={styles.sourceRow}><Text style={styles.sourceName}>{channel}</Text><Text style={styles.sourceCount}>{count} {count === 1 ? 'lead' : 'leads'}</Text></View>
          )) : <Text style={styles.empty}>Leads will appear here after you add or capture them.</Text>}
        </View>
        <Text style={styles.note}>These demo metrics are calculated from your locally saved leads; no real calls, messages, or revenue are measured.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function Metric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return <View style={styles.metric}><Text style={styles.metricLabel}>{label}</Text><Text style={styles.metricValue}>{value}</Text><Text style={styles.metricDetail}>{detail}</Text></View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0A0A0C' },
  content: { padding: 18, paddingBottom: 32, gap: 14 },
  title: { color: '#FFF', fontSize: 24, fontWeight: '800' },
  subtitle: { color: '#8E949F', fontSize: 12, marginTop: -7 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  metric: { width: '48%', minHeight: 112, padding: 13, backgroundColor: '#17181D', borderColor: '#292A30', borderWidth: 1, borderRadius: 13 },
  metricLabel: { color: '#A6ABB4', fontSize: 10, fontWeight: '700' },
  metricValue: { color: '#FFF', fontSize: 22, fontWeight: '800', marginTop: 11 },
  metricDetail: { color: '#7D838D', fontSize: 9, marginTop: 5 },
  panel: { padding: 15, backgroundColor: '#17181D', borderColor: '#292A30', borderWidth: 1, borderRadius: 13, gap: 14 },
  panelTitle: { color: '#FFF', fontSize: 14, fontWeight: '800' },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  barLabel: { color: '#A6ABB4', fontSize: 10, width: 68, textTransform: 'capitalize' },
  barTrack: { flex: 1, height: 7, backgroundColor: '#2A2B31', borderRadius: 5, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: '#FF9F0A', borderRadius: 5 },
  barCount: { color: '#FFF', width: 20, textAlign: 'right', fontSize: 10, fontWeight: '700' },
  sourceRow: { flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 10, borderBottomColor: '#292A30', borderBottomWidth: 1 },
  sourceName: { color: '#D9DCE2', fontSize: 12, fontWeight: '600' },
  sourceCount: { color: '#FFB547', fontSize: 11, fontWeight: '700' },
  empty: { color: '#858B95', fontSize: 11 },
  error: { color: '#FF8585', fontSize: 12 },
  note: { color: '#686E78', fontSize: 10, lineHeight: 15, paddingHorizontal: 2 },
});

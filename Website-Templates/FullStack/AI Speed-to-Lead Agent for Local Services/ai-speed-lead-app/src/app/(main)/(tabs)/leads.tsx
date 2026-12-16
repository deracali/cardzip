import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { createLead, getLeads, updateLead } from '../../../services/workspaceStore';

type Lead = {
  id: string;
  name: string;
  phone: string;
  service: string;
  summary: string;
  location: string;
  channel: string;
  status: string;
  priority: string;
  value: number;
  createdAt: string;
};

const filters = ['all', 'new', 'contacted', 'booked', 'completed', 'lost'];
const money = (value: number) => `₦${Number(value || 0).toLocaleString('en-NG')}`;

export default function LeadsScreen() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', service: '', summary: '', location: '' });
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setLeads(await getLeads());
      setError('');
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Could not load leads.');
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(useCallback(() => {
    void load();
  }, [load]));

  const visibleLeads = useMemo(() => leads.filter((lead) => {
    const matchesStatus = filter === 'all' || lead.status === filter;
    const searchText = `${lead.name} ${lead.phone} ${lead.service} ${lead.location}`.toLowerCase();
    return matchesStatus && searchText.includes(query.toLowerCase());
  }), [filter, leads, query]);

  const saveManualLead = async () => {
    if (!form.name.trim() || !form.phone.trim() || !form.service.trim()) {
      setError('Enter the customer name, phone number, and requested service.');
      return;
    }
    setSaving(true);
    try {
      await createLead({
        ...form,
        name: form.name.trim(),
        phone: form.phone.trim(),
        service: form.service.trim(),
        summary: form.summary.trim(),
        location: form.location.trim(),
      });
      setForm({ name: '', phone: '', service: '', summary: '', location: '' });
      setModalVisible(false);
      setError('');
      await load();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not save this lead.');
    } finally {
      setSaving(false);
    }
  };

  const advanceStatus = async (lead: Lead) => {
    const statuses = ['new', 'contacted', 'booked', 'completed', 'lost'];
    const next = statuses[(statuses.indexOf(lead.status) + 1) % statuses.length];
    try {
      setLeads(await updateLead(lead.id, { status: next }));
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'Could not update this lead.');
    }
  };

  const renderLead = ({ item }: { item: Lead }) => (
    <View style={styles.leadCard}>
      <View style={styles.cardTop}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{item.name.slice(0, 1).toUpperCase()}</Text></View>
        <View style={styles.leadMain}>
          <Text style={styles.leadName}>{item.name}</Text>
          <Text style={styles.muted}>{item.service} · {item.channel}</Text>
        </View>
        <View style={[styles.priority, item.priority === 'urgent' && styles.urgent]}>
          <Text style={[styles.priorityText, item.priority === 'urgent' && styles.urgentText]}>{item.priority === 'urgent' ? 'URGENT' : 'NEW LEAD'}</Text>
        </View>
      </View>
      <Text style={styles.summary}>{item.summary || 'Service request received.'}</Text>
      <Text style={styles.location}><Ionicons name="location-outline" size={14} color="#8C929C" /> {item.location || 'Location not set'}</Text>
      <View style={styles.cardBottom}>
        <View><Text style={styles.value}>{item.value ? money(item.value) : 'Estimate needed'}</Text><Text style={styles.muted}>{new Date(item.createdAt).toLocaleString()}</Text></View>
        <TouchableOpacity style={styles.statusButton} onPress={() => void advanceStatus(item)}>
          <Text style={styles.statusButtonText}>{item.status.toUpperCase()} · Update</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0C" />
      <View style={styles.header}>
        <View><Text style={styles.title}>Leads</Text><Text style={styles.subtitle}>{leads.length} customer requests saved on this device</Text></View>
        <TouchableOpacity style={styles.addButton} onPress={() => { setError(''); setModalVisible(true); }}>
          <Ionicons name="add" size={21} color="#111" /><Text style={styles.addText}>Add</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.aiLink} onPress={() => router.push('/assistant')}>
        <Ionicons name="sparkles" size={17} color="#FFB547" />
        <Text style={styles.aiLinkText}>Capture a lead with the AI assistant</Text>
        <Ionicons name="chevron-forward" size={16} color="#FFB547" />
      </TouchableOpacity>
      <TextInput value={query} onChangeText={setQuery} placeholder="Search name, service, phone..." placeholderTextColor="#737985" style={styles.search} />
      <FlatList
        horizontal
        data={filters}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => setFilter(item)} style={[styles.filterChip, filter === item && styles.filterActive]}>
            <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item === 'all' ? 'All leads' : item}</Text>
          </TouchableOpacity>
        )}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {loading ? <ActivityIndicator color="#FF9F0A" style={styles.loader} /> : (
        <FlatList
          data={visibleLeads}
          keyExtractor={(item) => item.id}
          renderItem={renderLead}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<View style={styles.empty}><Text style={styles.emptyTitle}>No matching leads</Text><Text style={styles.muted}>Add a customer request or ask the assistant to capture one.</Text></View>}
        />
      )}
      <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Add a customer lead</Text>
            <Text style={styles.modalHint}>This demo saves your lead locally on this device.</Text>
            {([
              ['name', 'Customer name'],
              ['phone', 'Phone number'],
              ['service', 'Service needed'],
              ['summary', 'Issue details'],
              ['location', 'Area or address'],
            ] as const).map(([field, placeholder]) => (
              <TextInput
                key={field}
                value={form[field]}
                onChangeText={(value) => setForm((current) => ({ ...current, [field]: value }))}
                placeholder={placeholder}
                placeholderTextColor="#737985"
                style={styles.input}
                multiline={field === 'summary'}
              />
            ))}
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} disabled={saving} onPress={() => void saveManualLead()}><Text style={styles.saveText}>{saving ? 'Saving…' : 'Save lead'}</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0A0A0C', paddingTop: 10 },
  header: { paddingHorizontal: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  title: { color: '#FFF', fontSize: 24, fontWeight: '800' },
  subtitle: { color: '#8E949F', fontSize: 12, marginTop: 3 },
  addButton: { backgroundColor: '#FF9F0A', borderRadius: 9, paddingHorizontal: 12, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: 4 },
  addText: { color: '#111', fontWeight: '800' },
  aiLink: { marginHorizontal: 16, marginBottom: 12, padding: 13, borderRadius: 11, backgroundColor: '#211B11', borderColor: '#5F451D', borderWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 9 },
  aiLinkText: { color: '#FFD18A', flex: 1, fontWeight: '700', fontSize: 12 },
  search: { marginHorizontal: 16, marginBottom: 10, paddingHorizontal: 13, minHeight: 42, borderRadius: 9, borderWidth: 1, borderColor: '#2A2B31', backgroundColor: '#15161A', color: '#FFF' },
  filters: { height: 46, paddingHorizontal: 16, gap: 7, alignItems: 'center' },
  filterChip: { height: 34, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 12, borderRadius: 17, backgroundColor: '#1A1B20' },
  filterActive: { backgroundColor: '#FF9F0A' },
  filterText: { color: '#A8ADB7', fontSize: 11, lineHeight: 14, includeFontPadding: false, fontWeight: '700', textTransform: 'capitalize' },
  filterTextActive: { color: '#111' },
  list: { paddingHorizontal: 16, paddingBottom: 24, gap: 10 },
  leadCard: { padding: 14, borderRadius: 14, borderWidth: 1, borderColor: '#26272D', backgroundColor: '#15161A' },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#2A2A31', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#FFB547', fontSize: 16, fontWeight: '800' },
  leadMain: { flex: 1 },
  leadName: { color: '#FFF', fontWeight: '800', fontSize: 14 },
  muted: { color: '#858B95', fontSize: 10, marginTop: 4 },
  priority: { paddingHorizontal: 7, paddingVertical: 5, borderRadius: 5, backgroundColor: '#25262D' },
  urgent: { backgroundColor: '#3A1D1D' },
  priorityText: { color: '#B7BCC5', fontSize: 8, fontWeight: '800' },
  urgentText: { color: '#FF7777' },
  summary: { color: '#D5D8DE', fontSize: 12, marginTop: 12, lineHeight: 18 },
  location: { color: '#969BA5', fontSize: 11, marginTop: 8 },
  cardBottom: { marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#292A30', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  value: { color: '#FFB547', fontWeight: '800', fontSize: 12 },
  statusButton: { backgroundColor: '#22242A', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 7 },
  statusButtonText: { color: '#E1E3E8', fontWeight: '700', fontSize: 9 },
  empty: { alignItems: 'center', padding: 36 },
  emptyTitle: { color: '#FFF', fontWeight: '800', fontSize: 15, marginBottom: 5 },
  loader: { marginTop: 30 },
  error: { marginHorizontal: 16, marginBottom: 8, color: '#FF8585', fontSize: 12 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.72)', justifyContent: 'flex-end' },
  modal: { backgroundColor: '#17181D', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, gap: 9 },
  modalTitle: { color: '#FFF', fontSize: 19, fontWeight: '800' },
  modalHint: { color: '#9298A2', fontSize: 11, marginBottom: 4 },
  input: { color: '#FFF', backgroundColor: '#0F1014', borderColor: '#2A2B31', borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, minHeight: 42, fontSize: 13 },
  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 9, marginTop: 4, marginBottom: 12 },
  cancelButton: { padding: 11 },
  cancelText: { color: '#B5BBC5', fontWeight: '700' },
  saveButton: { backgroundColor: '#FF9F0A', paddingHorizontal: 16, paddingVertical: 11, borderRadius: 8 },
  saveText: { color: '#111', fontWeight: '800' },
});

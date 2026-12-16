import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { getTeam, saveTeam } from '../../../services/workspaceStore';

type Teammate = { id: string; name: string; role: string; phone: string; available: boolean; jobs: number };

export default function TeamScreen() {
  const [team, setTeam] = useState<Teammate[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [form, setForm] = useState({ name: '', role: '', phone: '' });
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try { setTeam(await getTeam()); setError(''); }
    catch (loadError) { setError(loadError instanceof Error ? loadError.message : 'Could not load the team.'); }
    finally { setLoading(false); }
  }, []);

  useFocusEffect(useCallback(() => { void load(); }, [load]));

  const toggleAvailability = async (id: string) => {
    const updated = team.map((member) => member.id === id ? { ...member, available: !member.available } : member);
    try { await saveTeam(updated); setTeam(updated); }
    catch (saveError) { setError(saveError instanceof Error ? saveError.message : 'Could not update availability.'); }
  };

  const addMember = async () => {
    if (!form.name.trim() || !form.role.trim() || !form.phone.trim()) {
      setError('Enter the team member’s name, role, and phone number.');
      return;
    }
    const next = [{ id: `tech-${Date.now()}`, ...form, name: form.name.trim(), role: form.role.trim(), phone: form.phone.trim(), available: true, jobs: 0 }, ...team];
    try { await saveTeam(next); setTeam(next); setForm({ name: '', role: '', phone: '' }); setModalVisible(false); setError(''); }
    catch (saveError) { setError(saveError instanceof Error ? saveError.message : 'Could not save this team member.'); }
  };

  if (loading) return <SafeAreaView style={styles.screen}><ActivityIndicator color="#FF9F0A" style={{ marginTop: 32 }} /></SafeAreaView>;

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0C" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}><View><Text style={styles.title}>Team</Text><Text style={styles.subtitle}>Technicians available for local dispatch.</Text></View><TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}><Ionicons name="add" size={18} color="#111" /><Text style={styles.addText}>Add</Text></TouchableOpacity></View>
        <View style={styles.summary}><Text style={styles.summaryValue}>{team.filter((member) => member.available).length}</Text><Text style={styles.summaryLabel}>available now</Text><View style={styles.summaryDivider} /><Text style={styles.summaryValue}>{team.reduce((total, member) => total + member.jobs, 0)}</Text><Text style={styles.summaryLabel}>active jobs</Text></View>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {team.map((member) => (
          <View key={member.id} style={styles.card}>
            <View style={styles.avatar}><Text style={styles.avatarText}>{member.name.slice(0, 1).toUpperCase()}</Text></View>
            <View style={styles.info}><Text style={styles.name}>{member.name}</Text><Text style={styles.role}>{member.role}</Text><Text style={styles.phone}>{member.phone} · {member.jobs} active jobs</Text></View>
            <TouchableOpacity onPress={() => void toggleAvailability(member.id)} style={[styles.availability, member.available ? styles.available : styles.unavailable]}><View style={[styles.dot, member.available ? styles.dotOn : styles.dotOff]} /><Text style={[styles.availabilityText, member.available ? styles.availableText : styles.unavailableText]}>{member.available ? 'Available' : 'Off duty'}</Text></TouchableOpacity>
          </View>
        ))}
        {!team.length && <Text style={styles.empty}>Add your first technician to start assigning jobs.</Text>}
      </ScrollView>
      <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.backdrop}><View style={styles.modal}><Text style={styles.modalTitle}>Add team member</Text>
          {([
            ['name', 'Full name'],
            ['role', 'Job role'],
            ['phone', 'Phone number'],
          ] as const).map(([field, placeholder]) => <TextInput key={field} value={form[field]} onChangeText={(value) => setForm((current) => ({ ...current, [field]: value }))} placeholder={placeholder} placeholderTextColor="#737985" style={styles.input} />)}
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <View style={styles.actions}><TouchableOpacity onPress={() => setModalVisible(false)} style={styles.cancel}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity><TouchableOpacity onPress={() => void addMember()} style={styles.save}><Text style={styles.saveText}>Save member</Text></TouchableOpacity></View>
        </View></View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0A0A0C' },
  content: { padding: 18, paddingBottom: 32, gap: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  title: { color: '#FFF', fontSize: 24, fontWeight: '800' },
  subtitle: { color: '#8E949F', fontSize: 11, marginTop: 4 },
  addButton: { backgroundColor: '#FF9F0A', borderRadius: 9, paddingHorizontal: 11, paddingVertical: 8, flexDirection: 'row', alignItems: 'center' },
  addText: { color: '#111', fontSize: 11, fontWeight: '800' },
  summary: { backgroundColor: '#17181D', borderWidth: 1, borderColor: '#292A30', borderRadius: 12, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 7 },
  summaryValue: { color: '#FFB547', fontSize: 18, fontWeight: '800' },
  summaryLabel: { color: '#A0A5AE', fontSize: 10 },
  summaryDivider: { width: 1, height: 24, backgroundColor: '#383941', marginHorizontal: 6 },
  card: { backgroundColor: '#17181D', borderWidth: 1, borderColor: '#292A30', borderRadius: 12, padding: 13, flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#302619', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#FFB547', fontWeight: '800', fontSize: 16 },
  info: { flex: 1 },
  name: { color: '#F6F6F7', fontSize: 13, fontWeight: '800' },
  role: { color: '#B1B6BF', fontSize: 10, marginTop: 3 },
  phone: { color: '#777E89', fontSize: 9, marginTop: 4 },
  availability: { borderRadius: 15, paddingHorizontal: 8, paddingVertical: 6, flexDirection: 'row', alignItems: 'center', gap: 5 },
  available: { backgroundColor: '#12271F' },
  unavailable: { backgroundColor: '#28292F' },
  dot: { width: 6, height: 6, borderRadius: 3 },
  dotOn: { backgroundColor: '#22C985' },
  dotOff: { backgroundColor: '#7C828D' },
  availabilityText: { fontSize: 9, fontWeight: '700' },
  availableText: { color: '#46D49A' },
  unavailableText: { color: '#A0A5AE' },
  empty: { color: '#8E949F', fontSize: 12, textAlign: 'center', padding: 28 },
  error: { color: '#FF8585', fontSize: 11 },
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.72)' },
  modal: { backgroundColor: '#17181D', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, gap: 10 },
  modalTitle: { color: '#FFF', fontSize: 18, fontWeight: '800', marginBottom: 2 },
  input: { color: '#FFF', backgroundColor: '#0F1014', borderColor: '#2A2B31', borderWidth: 1, borderRadius: 8, minHeight: 42, paddingHorizontal: 12, fontSize: 12 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', marginTop: 3, marginBottom: 12, gap: 8 },
  cancel: { padding: 11 },
  cancelText: { color: '#B5BBC5', fontWeight: '700' },
  save: { paddingVertical: 11, paddingHorizontal: 15, borderRadius: 8, backgroundColor: '#FF9F0A' },
  saveText: { color: '#111', fontWeight: '800' },
});

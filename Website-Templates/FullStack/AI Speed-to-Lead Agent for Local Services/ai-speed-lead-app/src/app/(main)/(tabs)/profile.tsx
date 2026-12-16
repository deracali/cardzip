import React, { useCallback, useState } from 'react';
import { ActivityIndicator, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { getBusinessProfile, saveBusinessProfile } from '../../../services/workspaceStore';

type Profile = { businessName: string; ownerName: string; phone: string; email: string; serviceArea: string; businessHours: string };
const fields: Array<[keyof Profile, string]> = [
  ['businessName', 'Business name'],
  ['ownerName', 'Owner / manager'],
  ['phone', 'Business phone'],
  ['email', 'Business email'],
  ['serviceArea', 'Service area'],
  ['businessHours', 'Business hours'],
];

export default function BusinessProfileScreen() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile>({ businessName: '', ownerName: '', phone: '', email: '', serviceArea: '', businessHours: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try { setProfile(await getBusinessProfile()); setError(''); }
    catch (loadError) { setError(loadError instanceof Error ? loadError.message : 'Could not load your profile.'); }
    finally { setLoading(false); }
  }, []);

  useFocusEffect(useCallback(() => { void load(); }, [load]));

  const save = async () => {
    if (!profile.businessName.trim() || !profile.phone.trim()) {
      setError('Business name and phone number are required.');
      return;
    }
    setSaving(true);
    try { await saveBusinessProfile(profile); setNotice('Business profile saved on this device.'); setError(''); }
    catch (saveError) { setError(saveError instanceof Error ? saveError.message : 'Could not save your profile.'); }
    finally { setSaving(false); }
  };

  if (loading) return <SafeAreaView style={styles.screen}><ActivityIndicator color="#FF9F0A" style={{ marginTop: 30 }} /></SafeAreaView>;

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0C" />
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}><Ionicons name="arrow-back" size={17} color="#FFF" /><Text style={styles.backText}>Settings</Text></TouchableOpacity>
        <Text style={styles.title}>Business profile</Text>
        <Text style={styles.subtitle}>Details the assistant uses to qualify and route service requests.</Text>
        <View style={styles.form}>
          {fields.map(([field, label]) => (
            <View key={field} style={styles.field}>
              <Text style={styles.label}>{label}</Text>
              <TextInput value={profile[field]} onChangeText={(value) => setProfile((current) => ({ ...current, [field]: value }))} placeholder={label} placeholderTextColor="#737985" style={styles.input} autoCapitalize={field === 'email' ? 'none' : 'sentences'} keyboardType={field === 'phone' ? 'phone-pad' : field === 'email' ? 'email-address' : 'default'} />
            </View>
          ))}
          {error ? <Text style={styles.error}>{error}</Text> : null}
          {notice ? <Text style={styles.notice}>{notice}</Text> : null}
          <TouchableOpacity style={styles.save} disabled={saving} onPress={() => void save()}><Text style={styles.saveText}>{saving ? 'Saving…' : 'Save profile'}</Text></TouchableOpacity>
        </View>
        <Text style={styles.note}>Demo data stays in browser localStorage on web or on-device storage in native apps; it is not synced to a server.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0A0A0C' },
  content: { padding: 18, gap: 12 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  backText: { color: '#C4C8D0', fontSize: 12, fontWeight: '700' },
  title: { color: '#FFF', fontSize: 24, fontWeight: '800' },
  subtitle: { color: '#8E949F', fontSize: 11, lineHeight: 16 },
  form: { padding: 15, backgroundColor: '#17181D', borderWidth: 1, borderColor: '#292A30', borderRadius: 14, gap: 12, marginTop: 6 },
  field: { gap: 5 },
  label: { color: '#B5BBC5', fontSize: 10, fontWeight: '700' },
  input: { minHeight: 42, color: '#FFF', fontSize: 12, paddingHorizontal: 11, backgroundColor: '#0F1014', borderRadius: 8, borderWidth: 1, borderColor: '#2A2B31' },
  save: { backgroundColor: '#FF9F0A', paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginTop: 2 },
  saveText: { color: '#111', fontSize: 12, fontWeight: '800' },
  error: { color: '#FF8585', fontSize: 11 },
  notice: { color: '#4BD49D', fontSize: 11 },
  note: { color: '#686E78', fontSize: 10, lineHeight: 15 },
});

import React, { useState } from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Badge, Card, ListRow, Notice, PageHeader, PrimaryButton, Screen, TextField, colors } from '../../../components/SupportUI';
import { useSupport } from '../../../context/SupportContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, updateProfile, logout, storageError } = useSupport();
  const [name, setName] = useState(user?.name || '');
  const [company, setCompany] = useState(user?.company || '');
  const [saved, setSaved] = useState(false);

  const save = async () => {
    await updateProfile({ name: name.trim(), company: company.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  const signOut = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  return (
    <Screen contentStyle={styles.content}>
      <StatusBar barStyle="dark-content" />
      <PageHeader title="Your profile" subtitle="Manage your local workspace details." right={<Badge>{user?.role || 'Owner'}</Badge>} />
      {storageError && <Notice tone="red">{storageError}</Notice>}
      <Card style={styles.identity}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{(name || 'A').split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</Text></View>
        <View style={styles.identityCopy}><Text style={styles.name}>{name || 'Workspace owner'}</Text><Text style={styles.email}>{user?.email}</Text><Text style={styles.company}>{company || 'Your workspace'}</Text></View>
        <View style={styles.online}><View style={styles.dot} /><Text style={styles.onlineText}>Local demo</Text></View>
      </Card>
      <Card style={styles.form}>
        <Text style={styles.formTitle}>Personal details</Text>
        <TextField label="Full name" value={name} onChangeText={setName} placeholder="Your name" autoCapitalize="words" />
        <TextField label="Workspace name" value={company} onChangeText={setCompany} placeholder="Company or team" autoCapitalize="words" />
        <View><Text style={styles.label}>Email address</Text><Text style={styles.readonly}>{user?.email || '—'}</Text><Text style={styles.helper}>Email is fixed for this local demo account.</Text></View>
        <PrimaryButton title={saved ? 'Changes saved' : 'Save changes'} icon={saved ? 'check' : 'save'} onPress={save} disabled={!name.trim() || !company.trim()} />
      </Card>
      <Card style={styles.links}>
        <Text style={styles.formTitle}>Workspace</Text>
        <ListRow icon="sliders" title="Preferences & AI settings" detail="Review rules, alerts, and local data" onPress={() => router.push('/(main)/settings')} />
        <ListRow icon="book-open" title="Knowledge base" detail="Edit help articles used by AI" onPress={() => router.push('/(main)/(tabs)/explore')} />
        <ListRow icon="help-circle" title="How this demo works" detail="Local data, sample responses, and privacy" onPress={() => router.push('/(main)/settings')} />
      </Card>
      <PrimaryButton title="Sign out" icon="log-out" variant="secondary" onPress={signOut} />
      <Text style={styles.footer}>SupportPulse AI · Customer workspace preview</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16 },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 17 },
  avatar: { width: 52, height: 52, borderRadius: 19, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.white, fontSize: 15, fontWeight: '800' },
  identityCopy: { flex: 1, gap: 3 },
  name: { color: colors.ink, fontSize: 14, fontWeight: '800' },
  email: { color: colors.muted, fontSize: 10 },
  company: { color: colors.teal, fontSize: 10, fontWeight: '700' },
  online: { flexDirection: 'row', alignItems: 'center', gap: 5, alignSelf: 'flex-start' },
  dot: { width: 6, height: 6, borderRadius: 4, backgroundColor: '#50B887' },
  onlineText: { color: colors.muted, fontSize: 8, fontWeight: '700' },
  form: { gap: 13 },
  formTitle: { color: colors.ink, fontSize: 14, fontWeight: '800' },
  label: { color: colors.ink, fontSize: 12, fontWeight: '700', marginBottom: 7 },
  readonly: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 13, paddingVertical: 15, color: colors.muted, backgroundColor: '#F6F8F7', fontSize: 13 },
  helper: { color: '#95A09B', fontSize: 9, marginTop: 5 },
  links: { gap: 0 },
  footer: { color: '#9AA49F', fontSize: 9, textAlign: 'center', paddingBottom: 8 },
});

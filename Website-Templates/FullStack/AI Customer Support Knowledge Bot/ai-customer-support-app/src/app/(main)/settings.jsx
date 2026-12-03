import React from 'react';
import { StatusBar, StyleSheet, Switch, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { Card, Notice, PageHeader, Screen, colors } from '../../components/SupportUI';
import { useSupport } from '../../context/SupportContext';

function PreferenceRow({ title, description, value, onValueChange }) {
  return <View style={styles.preferenceRow}><View style={styles.preferenceCopy}><Text style={styles.preferenceTitle}>{title}</Text><Text style={styles.preferenceDescription}>{description}</Text></View><Switch value={value} onValueChange={onValueChange} trackColor={{ false: '#D5DED9', true: '#A8DFCA' }} thumbColor={value ? colors.teal : '#FFFFFF'} /></View>;
}

export default function SettingsScreen() {
  const router = useRouter();
  const { preferences, updatePreferences, generationCount, articles, storageError } = useSupport();
  return (
    <Screen contentStyle={styles.content}>
      <StatusBar barStyle="dark-content" />
      <PageHeader title="Preferences" subtitle="Choose how your workspace behaves." back onBack={() => router.back()} />
      {storageError && <Notice tone="red">{storageError}</Notice>}
      <Card style={styles.card}>
        <View style={styles.sectionIcon}><Feather name="zap" size={17} color={colors.teal} /><Text style={styles.sectionTitle}>AI copilot</Text></View>
        <PreferenceRow title="Suggest replies automatically" description="Create a local reply draft when opening an inbox item." value={preferences.aiAutoDraft} onValueChange={(value) => updatePreferences({ aiAutoDraft: value })} />
        <View style={styles.divider} />
        <PreferenceRow title="Review before sending" description="Keep AI replies as drafts until you approve them." value={preferences.reviewBeforeSend} onValueChange={(value) => updatePreferences({ reviewBeforeSend: value })} />
      </Card>
      <Card style={styles.card}>
        <View style={styles.sectionIcon}><Feather name="bell" size={17} color={colors.teal} /><Text style={styles.sectionTitle}>Notifications</Text></View>
        <PreferenceRow title="Email alerts" description="Demo preference only; no email is sent." value={preferences.emailAlerts} onValueChange={(value) => updatePreferences({ emailAlerts: value })} />
      </Card>
      <Card style={styles.dataCard}>
        <View style={styles.sectionIcon}><Feather name="hard-drive" size={17} color={colors.teal} /><Text style={styles.sectionTitle}>Local demo data</Text></View>
        <Text style={styles.dataText}>Conversations, profile details, help articles and preferences are saved in this device’s local storage. Replies use built-in rules and don’t call an AI service.</Text>
        <View style={styles.dataStats}><Text style={styles.dataStat}>{articles.length} help articles</Text><Text style={styles.dataStat}>{generationCount} reply drafts</Text></View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16 },
  card: { gap: 13 },
  sectionIcon: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sectionTitle: { color: colors.ink, fontSize: 14, fontWeight: '800' },
  preferenceRow: { minHeight: 55, flexDirection: 'row', alignItems: 'center', gap: 10 },
  preferenceCopy: { flex: 1, gap: 3 },
  preferenceTitle: { color: colors.ink, fontSize: 11, fontWeight: '700' },
  preferenceDescription: { color: colors.muted, fontSize: 9, lineHeight: 14 },
  divider: { height: 1, backgroundColor: '#EFF3F0' },
  dataCard: { backgroundColor: '#F0F7F3' },
  dataText: { color: colors.muted, fontSize: 11, lineHeight: 17 },
  dataStats: { flexDirection: 'row', gap: 8 },
  dataStat: { color: colors.tealDark, fontSize: 9, fontWeight: '800', backgroundColor: '#DBF0E5', borderRadius: 99, paddingHorizontal: 9, paddingVertical: 6 },
});

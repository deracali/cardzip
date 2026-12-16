import React, { useCallback, useState } from 'react';
import { Alert, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { ActionButton, Card, colors, Field, Page, PageHeader } from '../components/ui';
import { clearSession, getPlan, getSession, getSettings, saveSession, saveSettings, type AppSettings } from '../services/storage';

export default function SettingsScreen() {
  const [user, setUser] = useState({ name: 'Creator', email: '' });
  const [plan, setPlan] = useState('Creator');
  const [settings, setSettings] = useState<AppSettings>({
    autoGenerate: true, pushNotifications: true, weeklyEmail: false, captionStyle: 'Bold & punchy',
  });
  const [name, setName] = useState('Creator');

  useFocusEffect(useCallback(() => {
    let active = true;
    Promise.all([getSession(), getPlan(), getSettings()]).then(([session, currentPlan, prefs]) => {
      if (!active) return;
      if (session) {
        setUser(session);
        setName(session.name);
      }
      setPlan(currentPlan);
      setSettings(prefs);
    }).catch((error) => console.error('Unable to load settings', error));
    return () => { active = false; };
  }, []));

  const toggle = async (key: 'autoGenerate' | 'pushNotifications' | 'weeklyEmail') => {
    const updated = { ...settings, [key]: !settings[key] };
    setSettings(updated);
    await saveSettings(updated);
  };
  const updateName = async () => {
    const updatedName = name.trim();
    if (!updatedName) {
      Alert.alert('Name required', 'Enter a display name.');
      return;
    }
    await saveSession(updatedName, user.email);
    setUser({ ...user, name: updatedName });
    Alert.alert('Profile updated', 'Your profile is saved on this device.');
  };
  const signOut = async () => {
    await clearSession();
    router.replace('/(auth)/login');
  };

  return (
    <Page>
      <PageHeader title="Settings" subtitle="Manage your profile and local workspace preferences." />
      <Card>
        <Text style={styles.section}>Profile</Text>
        <Field label="Display name" value={name} onChangeText={setName} placeholder="Your name" />
        <Text style={styles.email}>{user.email || 'Signed in on this device'}</Text>
        <ActionButton label="Save profile" secondary onPress={() => void updateName()} />
      </Card>
      <Card>
        <View style={styles.row}>
          <View style={styles.flex}><Text style={styles.section}>Plan & usage</Text><Text style={styles.description}>{plan} demo plan · no payment method</Text></View>
          <Pressable onPress={() => router.push('/(main)/billing')}><Text style={styles.link}>Manage</Text></Pressable>
        </View>
      </Card>
      <Card>
        <Text style={styles.section}>Preferences</Text>
        <SettingRow label="Auto-create output drafts" value={settings.autoGenerate} onChange={() => void toggle('autoGenerate')} />
        <SettingRow label="Project notifications" value={settings.pushNotifications} onChange={() => void toggle('pushNotifications')} />
        <SettingRow label="Weekly summary emails" value={settings.weeklyEmail} onChange={() => void toggle('weeklyEmail')} />
        <View style={styles.row}>
          <Text style={styles.description}>Caption style: {settings.captionStyle}</Text>
          <Pressable onPress={() => {
            const choices = ['Bold & punchy', 'Clean subtitles', 'Minimal'];
            const next = choices[(choices.indexOf(settings.captionStyle) + 1) % choices.length];
            const updated = { ...settings, captionStyle: next };
            setSettings(updated);
            void saveSettings(updated);
          }}><Text style={styles.link}>Change</Text></Pressable>
        </View>
      </Card>
      <Card>
        <Text style={styles.section}>More</Text>
        <Pressable style={styles.navRow} onPress={() => router.push('/(main)/notifications')}><Text style={styles.description}>Notifications</Text><Text style={styles.link}>Open ›</Text></Pressable>
        <Pressable style={styles.navRow} onPress={() => router.push('/(main)/help')}><Text style={styles.description}>Help & support</Text><Text style={styles.link}>Open ›</Text></Pressable>
      </Card>
      <ActionButton label="Sign out" secondary onPress={() => void signOut()} />
      <Text style={styles.disclaimer}>RemixAI stores demo workspace data locally. Connected AI, publishing, and billing services are not configured.</Text>
    </Page>
  );
}

function SettingRow({ label, value, onChange }: { label: string; value: boolean; onChange: () => void }) {
  return (
    <View style={styles.settingRow}>
      <Text style={styles.description}>{label}</Text>
      <Switch value={value} onValueChange={onChange} trackColor={{ false: '#303642', true: colors.accent }} thumbColor="#FFFFFF" />
    </View>
  );
}

const styles = StyleSheet.create({
  section: { color: colors.text, fontSize: 15, fontWeight: '800' },
  email: { color: colors.muted, fontSize: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  flex: { flex: 1, gap: 4 },
  description: { color: '#CBD5E1', fontSize: 13, lineHeight: 18 },
  link: { color: colors.accent, fontSize: 12, fontWeight: '800' },
  settingRow: { minHeight: 46, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  navRow: { minHeight: 38, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  disclaimer: { color: colors.muted, fontSize: 11, lineHeight: 17, textAlign: 'center' },
});

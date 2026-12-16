import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { colors } from '../(main)/components/ui';
import { saveSession } from '../(main)/services/storage';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const createAccount = async () => {
    if (!name.trim() || !email.includes('@') || password.length < 6) {
      Alert.alert('Complete the form', 'Enter your name, a valid email address, and a password with at least 6 characters.');
      return;
    }
    setBusy(true);
    try {
      await saveSession(name.trim(), email.trim().toLowerCase());
      router.replace('/(main)/(tabs)/home');
    } catch (error) {
      Alert.alert('Could not create account', error instanceof Error ? error.message : 'Unable to save this demo profile.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()}><Text style={styles.back}>‹  Back to sign in</Text></Pressable>
      <Text style={styles.title}>Create your workspace</Text>
      <Text style={styles.subtitle}>Your demo account and projects stay on this device.</Text>
      <View style={styles.form}>
        <LabelInput label="Your name" value={name} onChangeText={setName} placeholder="Alex Creator" />
        <LabelInput label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
        <LabelInput label="Password" value={password} onChangeText={setPassword} placeholder="At least 6 characters" secureTextEntry />
        <Pressable onPress={() => void createAccount()} disabled={busy} style={styles.button}><Text style={styles.buttonText}>{busy ? 'Creating…' : 'Create account'}</Text></Pressable>
        <Text style={styles.note}>Local demo only: authentication is not connected to a server and passwords are not stored.</Text>
      </View>
    </View>
  );
}

function LabelInput({ label, ...props }: { label: string } & React.ComponentProps<typeof TextInput>) {
  return <View style={styles.field}><Text style={styles.label}>{label}</Text><TextInput {...props} placeholderTextColor={colors.muted} style={styles.input} /></View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', padding: 22, gap: 20 },
  back: { color: colors.accent, fontWeight: '800', fontSize: 13 },
  title: { color: colors.text, fontSize: 26, fontWeight: '900' },
  subtitle: { color: colors.muted, fontSize: 13, marginTop: -14 },
  form: { backgroundColor: colors.surface, borderRadius: 18, borderColor: colors.border, borderWidth: 1, padding: 18, gap: 12 },
  field: { gap: 7 },
  label: { color: colors.text, fontSize: 12, fontWeight: '800' },
  input: { height: 46, borderRadius: 10, borderWidth: 1, borderColor: colors.border, backgroundColor: '#0D0F13', paddingHorizontal: 12, color: colors.text },
  button: { minHeight: 48, borderRadius: 12, backgroundColor: colors.accent, justifyContent: 'center', alignItems: 'center', marginTop: 4 },
  buttonText: { color: '#111827', fontWeight: '900' },
  note: { textAlign: 'center', color: colors.muted, fontSize: 10, lineHeight: 15 },
});

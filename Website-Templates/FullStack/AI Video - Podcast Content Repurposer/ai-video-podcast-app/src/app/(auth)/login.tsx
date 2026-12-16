import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../(main)/components/ui';
import { saveSession } from '../(main)/services/storage';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const signIn = async () => {
    if (!email.includes('@') || password.length < 6) {
      Alert.alert('Check your details', 'Enter a valid email address and a password with at least 6 characters.');
      return;
    }
    setBusy(true);
    try {
      const name = email.split('@')[0].replace(/[._-]/g, ' ');
      await saveSession(name.replace(/\b\w/g, (letter) => letter.toUpperCase()), email.trim().toLowerCase());
      router.replace('/(main)/(tabs)/home');
    } catch (error) {
      Alert.alert('Sign in failed', error instanceof Error ? error.message : 'Unable to save this demo session.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.brand}>
        <View style={styles.logo}><MaterialCommunityIcons name="movie-open-play" size={32} color="#101114" /></View>
        <Text style={styles.name}>RemixAI</Text>
        <Text style={styles.tagline}>Your long-form content, reimagined.</Text>
      </View>
      <View style={styles.form}>
        <Text style={styles.heading}>Welcome back</Text>
        <Text style={styles.help}>Sign in to your local creator workspace.</Text>
        <Text style={styles.label}>Email</Text>
        <TextInput value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="you@example.com" placeholderTextColor={colors.muted} style={styles.input} />
        <Text style={styles.label}>Password</Text>
        <TextInput value={password} onChangeText={setPassword} secureTextEntry placeholder="At least 6 characters" placeholderTextColor={colors.muted} style={styles.input} />
        <Pressable onPress={() => void signIn()} disabled={busy} style={styles.button}><Text style={styles.buttonText}>{busy ? 'Signing in…' : 'Sign in'}</Text></Pressable>
        <View style={styles.row}><Text style={styles.help}>New to RemixAI?</Text><Pressable onPress={() => router.push('/(auth)/register')}><Text style={styles.link}> Create account</Text></Pressable></View>
        <Text style={styles.disclaimer}>Demo sign-in stores a local session only; no password is sent or saved to a server.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', padding: 22, gap: 30 },
  brand: { alignItems: 'center', gap: 7 },
  logo: { width: 64, height: 64, borderRadius: 18, backgroundColor: colors.accent, justifyContent: 'center', alignItems: 'center', marginBottom: 4 },
  name: { color: colors.text, fontSize: 28, fontWeight: '900' },
  tagline: { color: colors.muted, fontSize: 13 },
  form: { backgroundColor: colors.surface, borderRadius: 18, borderColor: colors.border, borderWidth: 1, padding: 18, gap: 10 },
  heading: { color: colors.text, fontSize: 22, fontWeight: '900' },
  help: { color: colors.muted, fontSize: 13 },
  label: { color: colors.text, fontSize: 12, fontWeight: '800', marginTop: 6 },
  input: { height: 46, borderRadius: 10, borderWidth: 1, borderColor: colors.border, backgroundColor: '#0D0F13', paddingHorizontal: 12, color: colors.text },
  button: { minHeight: 48, borderRadius: 12, backgroundColor: colors.accent, justifyContent: 'center', alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#111827', fontWeight: '900' },
  row: { flexDirection: 'row', justifyContent: 'center', marginTop: 6 },
  link: { color: colors.accent, fontWeight: '800', fontSize: 13 },
  disclaimer: { textAlign: 'center', color: colors.muted, fontSize: 10, lineHeight: 15, marginTop: 6 },
});

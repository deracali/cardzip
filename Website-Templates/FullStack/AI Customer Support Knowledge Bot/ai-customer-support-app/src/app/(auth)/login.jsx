import React, { useState } from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BrandMark, Card, Notice, PrimaryButton, Screen, TextField, colors } from '../../components/SupportUI';
import { useSupport } from '../../context/SupportContext';

export default function LoginScreen() {
  const router = useRouter();
  const { login, storageError } = useSupport();
  const [email, setEmail] = useState('alex@northstar.com');
  const [password, setPassword] = useState('support123');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    setError('');
    try {
      await login(email, password);
      router.replace('/(main)/(tabs)/home');
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not sign in.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen contentStyle={styles.content}>
      <StatusBar barStyle="dark-content" />
      <TouchableOpacity onPress={() => router.replace('/(auth)/onboarding')}><Text style={styles.back}>‹  Back to intro</Text></TouchableOpacity>
      <View style={styles.brand}><BrandMark size={52} /><Text style={styles.brandTitle}>Welcome back</Text><Text style={styles.brandSubtitle}>Sign in to your support workspace.</Text></View>
      <Card style={styles.card}>
        {storageError && <Notice tone="red">{storageError}</Notice>}
        {error && <Notice tone="red">{error}</Notice>}
        <TextField label="Work email" value={email} onChangeText={setEmail} placeholder="you@company.com" keyboardType="email-address" autoCapitalize="none" />
        <TextField label="Password" value={password} onChangeText={setPassword} placeholder="Enter your password" secureTextEntry autoCapitalize="none" />
        <TouchableOpacity style={styles.forgot} onPress={() => setError('This local demo has no email service. Create a fresh account or use the demo sign-in.')}>
          <Text style={styles.link}>Forgot password?</Text>
        </TouchableOpacity>
        <PrimaryButton title={busy ? 'Signing in…' : 'Sign in'} icon="arrow-right" onPress={submit} disabled={busy || !email || !password} />
        <View style={styles.separator}><View style={styles.separatorLine} /><Text style={styles.separatorText}>DEMO ACCESS</Text><View style={styles.separatorLine} /></View>
        <TouchableOpacity style={styles.demoButton} onPress={() => { setEmail('alex@northstar.com'); setPassword('support123'); }}>
          <Text style={styles.demoTitle}>Use the sample workspace</Text>
          <Text style={styles.demoText}>alex@northstar.com  ·  support123</Text>
        </TouchableOpacity>
      </Card>
      <Text style={styles.signup}>New to SupportPulse? <Text style={styles.link} onPress={() => router.push('/(auth)/register')}>Create an account</Text></Text>
      <Text style={styles.localNote}>Demo-only sign-in. Your data stays on this device.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 18 },
  back: { color: colors.muted, fontSize: 13, fontWeight: '600', paddingVertical: 7 },
  brand: { alignItems: 'center', marginTop: 34, marginBottom: 24, gap: 8 },
  brandTitle: { marginTop: 8, color: colors.ink, fontSize: 27, fontWeight: '800', letterSpacing: -0.8 },
  brandSubtitle: { color: colors.muted, fontSize: 13 },
  card: { gap: 16 },
  forgot: { alignSelf: 'flex-end', marginTop: -7 },
  link: { color: colors.teal, fontWeight: '800', fontSize: 12 },
  separator: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 1 },
  separatorLine: { height: 1, flex: 1, backgroundColor: colors.border },
  separatorText: { color: colors.muted, fontWeight: '800', fontSize: 9, letterSpacing: 1 },
  demoButton: { backgroundColor: '#F3F8F5', borderRadius: 12, borderWidth: 1, borderColor: '#E2EEE8', padding: 12, alignItems: 'center', gap: 4 },
  demoTitle: { color: colors.ink, fontSize: 12, fontWeight: '800' },
  demoText: { color: colors.muted, fontSize: 11 },
  signup: { color: colors.muted, textAlign: 'center', marginTop: 22, fontSize: 12 },
  localNote: { color: '#96A19D', textAlign: 'center', marginTop: 22, fontSize: 10 },
});

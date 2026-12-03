import React, { useState } from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BrandMark, Card, Notice, PrimaryButton, Screen, TextField, colors } from '../../components/SupportUI';
import { useSupport } from '../../context/SupportContext';

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useSupport();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (password.length < 6) return setError('Choose a password with at least 6 characters.');
    if (password !== confirm) return setError('Those passwords do not match.');
    setBusy(true);
    setError('');
    try {
      await register({ name, company, email, password });
      router.replace('/(main)/(tabs)/home');
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not create the account.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen contentStyle={styles.content}>
      <StatusBar barStyle="dark-content" />
      <TouchableOpacity onPress={() => router.replace('/(auth)/login')}><Text style={styles.back}>‹  Back to sign in</Text></TouchableOpacity>
      <View style={styles.brand}><BrandMark size={48} /><Text style={styles.title}>Create your workspace</Text><Text style={styles.subtitle}>Start with a local demo account.</Text></View>
      <Card style={styles.card}>
        {error && <Notice tone="red">{error}</Notice>}
        <TextField label="Your name" value={name} onChangeText={setName} placeholder="Jordan Lee" autoCapitalize="words" />
        <TextField label="Company" value={company} onChangeText={setCompany} placeholder="Northstar Goods" autoCapitalize="words" />
        <TextField label="Work email" value={email} onChangeText={setEmail} placeholder="you@company.com" keyboardType="email-address" autoCapitalize="none" />
        <TextField label="Password" value={password} onChangeText={setPassword} placeholder="At least 6 characters" secureTextEntry autoCapitalize="none" />
        <TextField label="Confirm password" value={confirm} onChangeText={setConfirm} placeholder="Enter it again" secureTextEntry autoCapitalize="none" />
        <PrimaryButton title={busy ? 'Creating workspace…' : 'Create account'} icon="arrow-right" onPress={submit} disabled={busy || !name.trim() || !company.trim() || !email.trim() || !password} />
      </Card>
      <Text style={styles.disclaimer}>Account data is saved only in local storage on this device.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16 },
  back: { color: colors.muted, fontSize: 13, fontWeight: '600', paddingVertical: 7 },
  brand: { alignItems: 'center', marginTop: 27, marginBottom: 20, gap: 7 },
  title: { color: colors.ink, fontSize: 25, fontWeight: '800', letterSpacing: -0.7, marginTop: 8 },
  subtitle: { color: colors.muted, fontSize: 13 },
  card: { gap: 13 },
  disclaimer: { color: '#96A19D', textAlign: 'center', marginTop: 18, fontSize: 10 },
});

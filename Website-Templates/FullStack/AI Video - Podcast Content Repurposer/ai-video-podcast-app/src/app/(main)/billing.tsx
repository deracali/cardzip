import React, { useCallback, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { ActionButton, Card, colors, Page, PageHeader } from './components/ui';
import { getPlan, savePlan } from './services/storage';

const plans = [
  { name: 'Starter', price: 'Free', details: '3 projects · 15 assets / month' },
  { name: 'Creator', price: '$12 / month', details: '25 projects · 150 assets / month' },
  { name: 'Studio', price: '$29 / month', details: 'Unlimited projects · team workspace' },
];

export default function BillingScreen() {
  const [selected, setSelected] = useState('Creator');
  useFocusEffect(useCallback(() => {
    let active = true;
    getPlan().then((plan) => { if (active) setSelected(plan); })
      .catch((error) => console.error('Unable to load plan', error));
    return () => { active = false; };
  }, []));
  const choose = async (name: string) => {
    await savePlan(name);
    setSelected(name);
    Alert.alert('Plan saved', 'Your demo plan selection is saved on this device. Payments are not connected.');
  };
  return (
    <Page>
      <PageHeader title="Plan & usage" subtitle="Review your demo subscription and monthly limits." onBack={() => router.back()} />
      {plans.map((plan) => (
        <Card key={plan.name} style={selected === plan.name ? styles.selected : undefined}>
          <View style={styles.row}>
            <View style={styles.flex}>
              <Text style={styles.name}>{plan.name}</Text>
              <Text style={styles.detail}>{plan.details}</Text>
            </View>
            <Text style={styles.price}>{plan.price}</Text>
          </View>
          <ActionButton label={selected === plan.name ? 'Current plan' : `Choose ${plan.name}`} secondary={selected === plan.name} onPress={() => void choose(plan.name)} />
        </Card>
      ))}
      <Text style={styles.note}>Plan selection is for local demonstration only. Checkout and subscription billing are not connected.</Text>
    </Page>
  );
}

const styles = StyleSheet.create({
  selected: { borderColor: colors.accent },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  flex: { flex: 1, gap: 5 },
  name: { color: colors.text, fontSize: 17, fontWeight: '900' },
  detail: { color: colors.muted, fontSize: 12 },
  price: { color: colors.accent, fontWeight: '900', fontSize: 14 },
  note: { color: colors.muted, fontSize: 12, lineHeight: 18 },
});

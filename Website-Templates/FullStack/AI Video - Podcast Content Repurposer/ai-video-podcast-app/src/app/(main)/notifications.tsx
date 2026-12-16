import React, { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Card, colors, Page, PageHeader } from './components/ui';
import { clearNotices, getNotices } from './services/storage';

export default function NotificationsScreen() {
  const [notices, setNotices] = useState<string[]>([]);
  const refresh = useCallback(() => {
    let active = true;
    getNotices().then((items) => { if (active) setNotices(items); })
      .catch((error) => console.error('Unable to load notifications', error));
    return () => { active = false; };
  }, []);
  useFocusEffect(refresh);
  const clear = async () => {
    await clearNotices();
    setNotices([]);
  };
  return (
    <Page>
      <PageHeader title="Notifications" subtitle="Project updates and workspace notices." onBack={() => router.back()} />
      {notices.length > 0 && <Pressable onPress={() => void clear()}><Text style={styles.clear}>Clear all</Text></Pressable>}
      {notices.map((notice, index) => <Card key={`${index}-${notice}`}><Text style={styles.notice}>{notice}</Text></Card>)}
      {!notices.length && <Card><Text style={styles.muted}>You’re all caught up.</Text></Card>}
    </Page>
  );
}

const styles = StyleSheet.create({
  clear: { color: colors.accent, fontWeight: '800', textAlign: 'right', paddingVertical: 6 },
  notice: { color: colors.text, fontSize: 14, lineHeight: 20 },
  muted: { color: colors.muted },
});

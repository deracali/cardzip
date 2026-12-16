import React, { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { Card, colors, Page, PageHeader } from '../components/ui';
import { getProjects, type Asset, type Project } from '../services/storage';

export default function AssetsScreen() {
  const [projects, setProjects] = useState<Project[]>([]);
  useFocusEffect(useCallback(() => {
    let active = true;
    getProjects().then((items) => { if (active) setProjects(items); })
      .catch((error) => console.error('Unable to load assets', error));
    return () => { active = false; };
  }, []));

  const entries = projects.flatMap((project) => project.assets.map((asset: Asset) => ({ project, asset })));

  return (
    <Page>
      <PageHeader title="Asset library" subtitle={`${entries.length} drafts across ${projects.length} projects`} />
      {entries.map(({ project, asset }) => (
        <Pressable key={asset.id} onPress={() => router.push({ pathname: '/(main)/asset/[id]', params: { id: asset.id, projectId: project.id } })}>
          <Card>
            <View style={styles.row}>
              <View style={styles.icon}><Feather name={asset.type === 'Short Clip' ? 'film' : 'file-text'} size={17} color={colors.accent} /></View>
              <View style={styles.detail}>
                <Text style={styles.title}>{asset.title}</Text>
                <Text style={styles.meta}>{asset.type} · {project.title}</Text>
              </View>
              <Text style={[styles.status, asset.status === 'Ready' && styles.ready]}>{asset.status}</Text>
            </View>
            <Text numberOfLines={2} style={styles.preview}>{asset.content}</Text>
          </Card>
        </Pressable>
      ))}
      {!entries.length && <Card><Text style={styles.meta}>No assets yet. Create a project and select the formats you want to prepare.</Text></Card>}
    </Page>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  icon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0D0F13' },
  detail: { flex: 1, gap: 4 },
  title: { color: colors.text, fontSize: 13, fontWeight: '800' },
  meta: { color: colors.muted, fontSize: 11 },
  status: { color: colors.accent, fontSize: 10, fontWeight: '800' },
  ready: { color: colors.green },
  preview: { color: '#CBD5E1', fontSize: 12, lineHeight: 18, marginTop: 8 },
});

import React, { useCallback, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { ActionButton, Card, colors, Page, PageHeader } from '../components/ui';
import { getProject, updateProject, type Asset, type Project } from '../services/storage';

export default function AssetEditorScreen() {
  const { id, projectId } = useLocalSearchParams<{ id: string; projectId: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [asset, setAsset] = useState<Asset | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useFocusEffect(useCallback(() => {
    let active = true;
    getProject(String(projectId)).then((item) => {
      if (!active) return;
      const currentAsset = item?.assets.find((entry) => entry.id === id) || null;
      setProject(item || null);
      setAsset(currentAsset);
      setTitle(currentAsset?.title || '');
      setContent(currentAsset?.content || '');
    }).catch((error) => console.error('Unable to load asset', error));
    return () => { active = false; };
  }, [id, projectId]));

  const save = async (publish = false) => {
    if (!project || !asset) return;
    if (!title.trim() || !content.trim()) {
      Alert.alert('Draft incomplete', 'Add a title and content before saving.');
      return;
    }
    const updatedAssets = project.assets.map((item) => item.id === asset.id
      ? { ...item, title: title.trim(), content: content.trim(), status: publish ? 'Ready' as const : item.status }
      : item);
    await updateProject(project.id, { assets: updatedAssets });
    Alert.alert(publish ? 'Marked ready' : 'Saved', 'Your changes are stored on this device.');
    router.back();
  };

  if (!asset || !project) return <Page><PageHeader title="Draft not found" onBack={() => router.back()} /><Card><Text style={styles.meta}>This asset may have been removed.</Text></Card></Page>;

  return (
    <Page>
      <PageHeader title="Edit content draft" subtitle={`${asset.type} · ${project.title}`} onBack={() => router.back()} />
      <Card>
        <Text style={styles.disclaimer}>Local draft editor. Publishing to social platforms is not connected.</Text>
        <Text style={styles.label}>Title</Text>
        <TextInput value={title} onChangeText={setTitle} style={styles.input} placeholder="Content title" placeholderTextColor={colors.muted} />
        <Text style={styles.label}>Copy</Text>
        <TextInput value={content} onChangeText={setContent} multiline textAlignVertical="top" style={[styles.input, styles.multiline]} placeholder="Write or paste your content" placeholderTextColor={colors.muted} />
        <View style={styles.actions}>
          <View style={styles.flex}><ActionButton label="Save draft" secondary onPress={() => void save()} /></View>
          <View style={styles.flex}><ActionButton label="Mark ready" onPress={() => void save(true)} /></View>
        </View>
      </Card>
    </Page>
  );
}

const styles = StyleSheet.create({
  disclaimer: { color: colors.muted, fontSize: 12, lineHeight: 18 },
  label: { color: colors.text, fontSize: 13, fontWeight: '800', marginTop: 8 },
  input: { color: colors.text, borderWidth: 1, borderColor: colors.border, backgroundColor: '#0D0F13', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, fontSize: 14 },
  multiline: { minHeight: 220 },
  actions: { flexDirection: 'row', gap: 10 },
  flex: { flex: 1 },
  meta: { color: colors.muted },
});

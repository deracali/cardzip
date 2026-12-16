import React, { useCallback, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { ActionButton, Card, colors, Field, Page, PageHeader } from './components/ui';
import { getProject, removeProject, updateProject, type Project } from './services/storage';

export default function ProjectDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [title, setTitle] = useState('');
  const [editing, setEditing] = useState(false);

  useFocusEffect(useCallback(() => {
    let active = true;
    getProject(String(id)).then((item) => {
      if (!active) return;
      setProject(item || null);
      setTitle(item?.title || '');
    }).catch((error) => console.error('Unable to load project', error));
    return () => { active = false; };
  }, [id]));

  const saveTitle = async () => {
    if (!title.trim()) {
      Alert.alert('Project name required', 'Enter a name before saving.');
      return;
    }
    const updated = await updateProject(String(id), { title: title.trim() });
    if (updated) setProject(updated);
    setEditing(false);
  };

  const deleteProject = () => Alert.alert('Delete project?', 'This removes the project and its drafts from this device.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: async () => {
      await removeProject(String(id));
      router.replace('/(main)/(tabs)/projects');
    } },
  ]);

  if (!project) {
    return <Page><PageHeader title="Project not found" onBack={() => router.back()} /><Card><Text style={styles.text}>This project may have been deleted from this device.</Text></Card></Page>;
  }

  return (
    <Page>
      <PageHeader title="Project details" subtitle={`${project.sourceType} · ${new Date(project.createdAt).toLocaleDateString()}`} onBack={() => router.back()} />
      <Card>
        <View style={styles.heading}>
          <View style={styles.sourceIcon}><Feather name="video" size={19} color={colors.accent} /></View>
          <View style={styles.flex}>
            {editing ? <Field label="Project name" value={title} onChangeText={setTitle} /> : <Text style={styles.projectTitle}>{project.title}</Text>}
            <Text style={styles.meta}>{project.status} · {project.duration} · {project.language}</Text>
          </View>
          <Pressable onPress={() => editing ? void saveTitle() : setEditing(true)} hitSlop={10}>
            <Text style={styles.link}>{editing ? 'Save' : 'Edit'}</Text>
          </Pressable>
        </View>
        <Text style={styles.meta} numberOfLines={2}>{project.sourceUrl}</Text>
        <ActionButton label="Edit transcript" secondary onPress={() => router.push({ pathname: '/(main)/transcript/[id]', params: { id: project.id } })} />
      </Card>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Content drafts</Text>
        <Text style={styles.meta}>{project.assets.length} assets</Text>
      </View>
      {project.assets.map((asset) => (
        <Pressable key={asset.id} onPress={() => router.push({ pathname: '/(main)/asset/[id]', params: { id: asset.id, projectId: project.id } })}>
          <Card>
            <View style={styles.assetRow}>
              <View style={styles.assetIcon}><Feather name={asset.type === 'Short Clip' ? 'film' : 'file-text'} size={17} color={colors.accent} /></View>
              <View style={styles.flex}>
                <Text style={styles.assetTitle}>{asset.title}</Text>
                <Text style={styles.meta}>{asset.type} · {asset.status}</Text>
              </View>
              <Feather name="chevron-right" size={18} color={colors.muted} />
            </View>
            <Text style={styles.body} numberOfLines={3}>{asset.content}</Text>
          </Card>
        </Pressable>
      ))}
      {!project.assets.length && <Card><Text style={styles.meta}>No drafts yet. Add output formats to this project or paste a transcript to prepare content.</Text></Card>}
      <ActionButton label="Delete project" secondary onPress={deleteProject} />
    </Page>
  );
}

const styles = StyleSheet.create({
  heading: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  flex: { flex: 1, gap: 6 },
  sourceIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(245,158,11,0.12)' },
  projectTitle: { color: colors.text, fontSize: 17, fontWeight: '900' },
  meta: { color: colors.muted, fontSize: 12, lineHeight: 18 },
  text: { color: colors.text },
  link: { color: colors.accent, fontWeight: '800', paddingVertical: 6 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  sectionTitle: { color: colors.text, fontSize: 17, fontWeight: '800' },
  assetRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  assetIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0D0F13' },
  assetTitle: { color: colors.text, fontSize: 14, fontWeight: '800' },
  body: { color: '#CBD5E1', fontSize: 13, lineHeight: 19, marginTop: 4 },
});

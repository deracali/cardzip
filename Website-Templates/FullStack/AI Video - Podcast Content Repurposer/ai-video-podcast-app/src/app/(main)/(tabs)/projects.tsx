import React, { useCallback, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { ActionButton, Card, colors, Page, PageHeader } from '../components/ui';
import { getProjects, removeProject, type Project } from '../services/storage';

const filters = ['All', 'Processing', 'Completed', 'Draft'];

export default function ProjectsScreen() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');

  const refresh = useCallback(() => {
    let active = true;
    getProjects().then((items) => { if (active) setProjects(items); });
    return () => { active = false; };
  }, []);

  useFocusEffect(refresh);

  const visible = projects.filter((project) => {
    const matchesText = `${project.title} ${project.sourceType}`.toLowerCase().includes(query.toLowerCase());
    return matchesText && (filter === 'All' || project.status === filter);
  });

  const confirmDelete = (project: Project) => {
    Alert.alert('Delete project?', `“${project.title}” and its local drafts will be removed.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        await removeProject(project.id);
        setProjects(await getProjects());
      } },
    ]);
  };

  return (
    <Page>
      <PageHeader title="Projects" subtitle={`${projects.length} projects in your workspace`} />
      <ActionButton label="+  New project" onPress={() => router.push('/(main)/pages/CreateProjectScreen')} />
      <TextInput value={query} onChangeText={setQuery} placeholder="Search projects" placeholderTextColor={colors.muted} style={styles.search} />
      <View style={styles.filters}>
        {filters.map((item) => (
          <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filter, filter === item && styles.filterActive]}>
            <Text style={[styles.filterLabel, filter === item && styles.filterLabelActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>
      {visible.length ? visible.map((project) => (
        <Pressable key={project.id} onPress={() => router.push({ pathname: '/(main)/[id]', params: { id: project.id } })}>
          <Card>
            <View style={styles.row}>
              <View style={styles.icon}><Feather name={project.sourceType === 'YouTube' ? 'video' : 'mic'} size={18} color={colors.accent} /></View>
              <View style={styles.info}>
                <Text numberOfLines={1} style={styles.projectTitle}>{project.title}</Text>
                <Text style={styles.meta}>{project.sourceType} · {project.outputs.length} output formats · {new Date(project.createdAt).toLocaleDateString()}</Text>
              </View>
              <Pressable accessibilityLabel={`Delete ${project.title}`} onPress={() => confirmDelete(project)} hitSlop={10}>
                <Feather name="trash-2" size={16} color={colors.muted} />
              </Pressable>
            </View>
            <View style={styles.bottomRow}>
              <Text style={[styles.status, project.status === 'Completed' ? styles.complete : styles.processing]}>{project.status}</Text>
              <Text style={styles.meta}>{project.assets.length} assets</Text>
            </View>
          </Card>
        </Pressable>
      )) : (
        <Card><Text style={styles.projectTitle}>No matching projects</Text><Text style={styles.meta}>Create a project or change your filters.</Text></Card>
      )}
    </Page>
  );
}

const styles = StyleSheet.create({
  search: { height: 46, backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, color: colors.text },
  filters: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  filter: { paddingVertical: 8, paddingHorizontal: 12, borderWidth: 1, borderColor: colors.border, borderRadius: 20 },
  filterActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  filterLabel: { color: colors.muted, fontWeight: '700', fontSize: 12 },
  filterLabelActive: { color: '#111827' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  icon: { width: 42, height: 42, borderRadius: 12, backgroundColor: 'rgba(245,158,11,0.12)', alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, gap: 5 },
  projectTitle: { color: colors.text, fontSize: 15, fontWeight: '800' },
  meta: { color: colors.muted, fontSize: 12 },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 },
  status: { fontSize: 11, fontWeight: '800' },
  complete: { color: colors.green },
  processing: { color: colors.accent },
});

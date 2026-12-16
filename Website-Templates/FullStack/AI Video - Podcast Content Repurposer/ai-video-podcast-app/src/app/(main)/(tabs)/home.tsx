import React, { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Feather, Ionicons } from '@expo/vector-icons';
import { ActionButton, Card, colors, Page, PageHeader } from '../components/ui';
import { getProjects, getSession, type Project } from '../services/storage';

export default function HomeScreen() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [name, setName] = useState('Creator');

  useFocusEffect(useCallback(() => {
    let active = true;
    Promise.all([getProjects(), getSession()]).then(([items, user]) => {
      if (!active) return;
      setProjects(items);
      setName(user?.name?.split(' ')[0] || 'Creator');
    }).catch((error) => console.error('Unable to load home data', error));
    return () => { active = false; };
  }, []));

  const assetCount = projects.reduce((total, project) => total + project.assets.length, 0);
  const completed = projects.filter((project) => project.status === 'Completed').length;
  const latest = projects.slice(0, 3);

  return (
    <Page>
      <View style={styles.top}>
        <View>
          <Text style={styles.brand}>REMIXAI STUDIO</Text>
          <Text style={styles.greeting}>Good to see you, {name}</Text>
          <Text style={styles.subtitle}>Turn your best conversations into content people want to share.</Text>
        </View>
        <Pressable onPress={() => router.push('/(main)/notifications')} style={styles.bell} accessibilityLabel="Notifications">
          <Feather name="bell" size={19} color={colors.text} />
        </Pressable>
      </View>

      <ActionButton label="+  Start a new project" onPress={() => router.push('/(main)/pages/CreateProjectScreen')} />

      <View style={styles.stats}>
        <Card style={styles.stat}><Text style={styles.statValue}>{projects.length}</Text><Text style={styles.statLabel}>Projects</Text></Card>
        <Card style={styles.stat}><Text style={styles.statValue}>{assetCount}</Text><Text style={styles.statLabel}>Draft assets</Text></Card>
        <Card style={styles.stat}><Text style={styles.statValue}>{completed}</Text><Text style={styles.statLabel}>Completed</Text></Card>
      </View>

      <View style={styles.quickLinks}>
        <Pressable onPress={() => router.push('/(main)/(tabs)/assets')} style={styles.quickLink}>
          <Ionicons name="albums-outline" size={18} color={colors.accent} />
          <Text style={styles.quickLinkText}>Asset library</Text>
          <Feather name="arrow-up-right" size={15} color={colors.muted} />
        </Pressable>
        <Pressable onPress={() => router.push('/(main)/(tabs)/analytics')} style={styles.quickLink}>
          <Ionicons name="stats-chart-outline" size={18} color={colors.accent} />
          <Text style={styles.quickLinkText}>Analytics</Text>
          <Feather name="arrow-up-right" size={15} color={colors.muted} />
        </Pressable>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent projects</Text>
        <Pressable onPress={() => router.push('/(main)/(tabs)/projects')}><Text style={styles.link}>See all</Text></Pressable>
      </View>
      {latest.length ? latest.map((project) => (
        <Pressable key={project.id} onPress={() => router.push({ pathname: '/(main)/[id]', params: { id: project.id } })}>
          <Card>
            <View style={styles.projectRow}>
              <View style={styles.playIcon}><Feather name="play" size={16} color={colors.accent} /></View>
              <View style={styles.projectInfo}>
                <Text numberOfLines={1} style={styles.projectTitle}>{project.title}</Text>
                <Text style={styles.meta}>{project.sourceType} · {project.assets.length} assets</Text>
              </View>
              <Feather name="chevron-right" size={18} color={colors.muted} />
            </View>
          </Card>
        </Pressable>
      )) : <Card><Text style={styles.meta}>Create your first project to start organizing episodes and content drafts.</Text></Card>}

      <Card style={styles.tip}>
        <Text style={styles.tipEyebrow}>CREATOR TIP</Text>
        <Text style={styles.tipTitle}>Start with one clear audience.</Text>
        <Text style={styles.meta}>A focused episode makes it easier to shape clips, show notes, and social posts that feel connected.</Text>
      </Card>
    </Page>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 4 },
  brand: { color: colors.accent, fontSize: 11, letterSpacing: 1.8, fontWeight: '900' },
  greeting: { color: colors.text, fontSize: 24, fontWeight: '900', marginTop: 10 },
  subtitle: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 6, maxWidth: 300 },
  bell: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, borderRadius: 13, borderWidth: 1, borderColor: colors.border },
  stats: { flexDirection: 'row', gap: 8 },
  stat: { flex: 1, padding: 12, alignItems: 'center' },
  statValue: { color: colors.text, fontWeight: '900', fontSize: 20 },
  statLabel: { color: colors.muted, fontSize: 10, marginTop: 4, textAlign: 'center' },
  quickLinks: { flexDirection: 'row', gap: 8 },
  quickLink: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 6, backgroundColor: colors.surface, borderRadius: 12, borderWidth: 1, borderColor: colors.border, paddingVertical: 12, paddingHorizontal: 10 },
  quickLinkText: { flex: 1, color: colors.text, fontSize: 11, fontWeight: '700' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  sectionTitle: { color: colors.text, fontSize: 17, fontWeight: '800' },
  link: { color: colors.accent, fontSize: 13, fontWeight: '700' },
  projectRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  playIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(245,158,11,0.12)' },
  projectInfo: { flex: 1, gap: 5 },
  projectTitle: { color: colors.text, fontSize: 14, fontWeight: '800' },
  meta: { color: colors.muted, fontSize: 12, lineHeight: 18 },
  tip: { backgroundColor: '#17140E', borderColor: '#4B3715' },
  tipEyebrow: { color: colors.accent, fontSize: 10, fontWeight: '900', letterSpacing: 1.3 },
  tipTitle: { color: colors.text, fontSize: 15, fontWeight: '800' },
});

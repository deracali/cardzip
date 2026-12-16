import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Card, colors, Page, PageHeader } from '../components/ui';
import { getProjects, type Project } from '../services/storage';

export default function AnalyticsScreen() {
  const [projects, setProjects] = useState<Project[]>([]);
  useFocusEffect(useCallback(() => {
    let active = true;
    getProjects().then((items) => { if (active) setProjects(items); })
      .catch((error) => console.error('Unable to load analytics', error));
    return () => { active = false; };
  }, []));
  const assets = projects.flatMap((project) => project.assets);
  const ready = assets.filter((asset) => asset.status === 'Ready').length;
  const typeCounts = assets.reduce<Record<string, number>>((result, asset) => {
    result[asset.type] = (result[asset.type] || 0) + 1;
    return result;
  }, {});
  const maxCount = Math.max(1, ...Object.values(typeCounts));
  const projectDates = projects.map((project) => new Date(project.createdAt).toLocaleDateString());

  return (
    <Page>
      <PageHeader title="Analytics" subtitle="A snapshot of your content workspace, based on saved project data." />
      <View style={styles.stats}>
        <Metric label="Projects" value={projects.length} />
        <Metric label="Assets" value={assets.length} />
        <Metric label="Ready" value={ready} />
      </View>
      <Card>
        <Text style={styles.heading}>Assets by format</Text>
        {Object.keys(typeCounts).length ? Object.entries(typeCounts).map(([type, count]) => (
          <View key={type} style={styles.barGroup}>
            <View style={styles.row}><Text style={styles.label}>{type}</Text><Text style={styles.value}>{count}</Text></View>
            <View style={styles.track}><View style={[styles.fill, { width: `${Math.max(8, (count / maxCount) * 100)}%` }]} /></View>
          </View>
        )) : <Text style={styles.muted}>Create a project to see output breakdowns.</Text>}
      </Card>
      <Card>
        <Text style={styles.heading}>Recent activity</Text>
        {projects.slice(0, 5).map((project) => (
          <View key={project.id} style={styles.activity}>
            <View style={styles.dot} />
            <View style={styles.flex}>
              <Text style={styles.label}>{project.title}</Text>
              <Text style={styles.muted}>{project.assets.length} assets · {project.status} · {projectDates[projects.indexOf(project)]}</Text>
            </View>
          </View>
        ))}
        {!projects.length && <Text style={styles.muted}>No activity yet.</Text>}
      </Card>
      <Text style={styles.disclaimer}>Metrics are calculated locally from saved drafts. Views, reach, and publishing analytics require connected platforms.</Text>
    </Page>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return <Card style={styles.metric}><Text style={styles.metricValue}>{value}</Text><Text style={styles.muted}>{label}</Text></Card>;
}

const styles = StyleSheet.create({
  stats: { flexDirection: 'row', gap: 8 },
  metric: { flex: 1, alignItems: 'center', paddingHorizontal: 8 },
  metricValue: { color: colors.text, fontSize: 24, fontWeight: '900' },
  heading: { color: colors.text, fontSize: 16, fontWeight: '800', marginBottom: 4 },
  barGroup: { gap: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { color: colors.text, fontSize: 13, fontWeight: '700' },
  value: { color: colors.accent, fontSize: 13, fontWeight: '900' },
  track: { height: 7, borderRadius: 4, backgroundColor: '#252933', overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: colors.accent, borderRadius: 4 },
  muted: { color: colors.muted, fontSize: 12, lineHeight: 18 },
  activity: { flexDirection: 'row', gap: 10, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accent, marginTop: 5 },
  flex: { flex: 1, gap: 3 },
  disclaimer: { color: colors.muted, fontSize: 11, lineHeight: 17 },
});

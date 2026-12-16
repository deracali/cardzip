import React, { useState } from 'react';
import { Alert, Pressable, Text, View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ActionButton, Card, colors, Field, Page, PageHeader } from '../components/ui';
import { addNotice, saveProject, type Asset, type Project } from '../services/storage';

const outputChoices = ['Short Clips', 'Social Threads', 'Blog Post', 'Newsletter', 'Show Notes'];
const languages = ['English', 'Spanish', 'French', 'German', 'Portuguese'];

export default function CreateProjectScreen() {
  const [title, setTitle] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [sourceType, setSourceType] = useState('YouTube');
  const [language, setLanguage] = useState('English');
  const [outputs, setOutputs] = useState<string[]>(['Short Clips', 'Social Threads', 'Blog Post']);
  const [saving, setSaving] = useState(false);

  const toggleOutput = (output: string) => {
    setOutputs((current) => current.includes(output)
      ? current.filter((item) => item !== output)
      : [...current, output]);
  };

  const createProject = async () => {
    const source = sourceUrl.trim();
    if (!source) {
      Alert.alert('Add a source', 'Paste a video, podcast, or audio URL to create a project.');
      return;
    }
    if (!outputs.length) {
      Alert.alert('Choose an output', 'Select at least one content format.');
      return;
    }

    setSaving(true);
    try {
      const createdAt = new Date().toISOString();
      const projectId = `project-${Date.now()}`;
      const projectTitle = title.trim() || source.replace(/\/+$/, '').split('/').pop()?.slice(0, 60) || 'Untitled podcast';
      const assets: Asset[] = outputs.map((type, index) => ({
        id: `${projectId}-asset-${index + 1}`,
        type,
        title: type === 'Short Clips' ? `${projectTitle}: key moments` : `${projectTitle}: ${type}`,
        content: type === 'Short Clips'
          ? 'Review the transcript and select a strong 15–60 second moment for this clip.'
          : `Draft ${type.toLowerCase()} content based on ${projectTitle}. Review and edit before publishing.`,
        status: 'Draft',
        score: 0,
        createdAt,
      }));
      const project: Project = {
        id: projectId,
        title: projectTitle,
        sourceUrl: source,
        sourceType,
        createdAt,
        status: 'Draft',
        progress: 0,
        duration: 'Not analyzed',
        language,
        outputs,
        transcript: 'Add or paste a transcript to start editing source text. Automatic transcription requires a connected transcription service.',
        assets,
      };

      await saveProject(project);
      await addNotice(`Project “${projectTitle}” was created. Add a transcript to continue.`);
      router.replace({ pathname: '/(main)/[id]', params: { id: project.id } });
    } catch (error) {
      Alert.alert('Could not save project', error instanceof Error ? error.message : 'Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Page>
      <PageHeader title="New project" subtitle="Bring a long-form episode into your RemixAI workspace." onBack={() => router.back()} />
      <Card>
        <Text style={styles.sectionTitle}>Source</Text>
        <View style={styles.chips}>
          {['YouTube', 'Podcast RSS', 'Audio / video URL'].map((type) => (
            <Choice key={type} label={type} active={sourceType === type} onPress={() => setSourceType(type)} />
          ))}
        </View>
        <Field label="Source URL" value={sourceUrl} onChangeText={setSourceUrl} autoCapitalize="none" keyboardType="url" placeholder="https://..." />
        <Field label="Project name (optional)" value={title} onChangeText={setTitle} placeholder="Episode or show title" />
        <Text style={styles.helper}>This local demo stores the source link and project metadata on this device. It does not download media or run AI processing.</Text>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Outputs</Text>
        <Text style={styles.helper}>Choose the drafts you want to prepare.</Text>
        {outputChoices.map((output) => (
          <Choice
            key={output}
            label={output}
            active={outputs.includes(output)}
            onPress={() => toggleOutput(output)}
            wide
          />
        ))}
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Episode language</Text>
        <View style={styles.chips}>
          {languages.map((item) => (
            <Choice key={item} label={item} active={language === item} onPress={() => setLanguage(item)} />
          ))}
        </View>
      </Card>
      <ActionButton label={saving ? 'Saving…' : 'Create project'} onPress={createProject} disabled={saving} />
    </Page>
  );
}

function Choice({ label, active, onPress, wide = false }: { label: string; active: boolean; onPress: () => void; wide?: boolean }) {
  return (
    <Pressable onPress={onPress} style={[styles.choice, wide && styles.wideChoice, active && styles.choiceActive]}>
      <Text style={[styles.choiceText, active && styles.choiceTextActive]}>{active ? '✓  ' : ''}{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '800' },
  helper: { color: colors.muted, fontSize: 12, lineHeight: 18 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  choice: { alignSelf: 'flex-start', borderWidth: 1, borderColor: colors.border, backgroundColor: '#0D0F13', paddingVertical: 9, paddingHorizontal: 12, borderRadius: 10 },
  wideChoice: { alignSelf: 'stretch' },
  choiceActive: { borderColor: colors.accent, backgroundColor: 'rgba(245,158,11,0.12)' },
  choiceText: { color: colors.muted, fontSize: 13, fontWeight: '600' },
  choiceTextActive: { color: colors.accent },
});

import React, { useCallback, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { ActionButton, Card, colors, Page, PageHeader } from '../components/ui';
import { getProject, updateProject } from '../services/storage';

export default function TranscriptEditorScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [title, setTitle] = useState('');
  const [transcript, setTranscript] = useState('');
  useFocusEffect(useCallback(() => {
    let active = true;
    getProject(String(id)).then((project) => {
      if (!active) return;
      setTitle(project?.title || 'Project');
      setTranscript(project?.transcript || '');
    }).catch((error) => console.error('Unable to load transcript', error));
    return () => { active = false; };
  }, [id]));

  const save = async () => {
    const updated = await updateProject(String(id), { transcript });
    if (!updated) {
      Alert.alert('Project not found', 'This project may have been deleted from this device.');
      return;
    }
    Alert.alert('Transcript saved', 'Your transcript is stored on this device.');
    router.back();
  };

  return (
    <PageHeaderWrapper title="Transcript" subtitle={title} onBack={() => router.back()}>
      <Card>
        <Text style={styles.note}>Paste or edit a transcript. Automatic speech-to-text requires a transcription provider.</Text>
        <TextInput value={transcript} onChangeText={setTranscript} multiline textAlignVertical="top" style={styles.editor} placeholder="Paste episode transcript..." placeholderTextColor={colors.muted} />
        <Text style={styles.count}>{transcript.trim() ? transcript.trim().split(/\s+/).length : 0} words</Text>
        <ActionButton label="Save transcript" onPress={() => void save()} />
      </Card>
    </PageHeaderWrapper>
  );
}

function PageHeaderWrapper({ title, subtitle, onBack, children }: { title: string; subtitle: string; onBack: () => void; children: React.ReactNode }) {
  return <Page><PageHeader title={title} subtitle={subtitle} onBack={onBack} />{children}</Page>;
}

const styles = StyleSheet.create({
  note: { color: colors.muted, fontSize: 12, lineHeight: 18 },
  editor: { minHeight: 360, color: colors.text, backgroundColor: '#0D0F13', borderColor: colors.border, borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 14, lineHeight: 21 },
  count: { color: colors.muted, fontSize: 11, textAlign: 'right' },
});

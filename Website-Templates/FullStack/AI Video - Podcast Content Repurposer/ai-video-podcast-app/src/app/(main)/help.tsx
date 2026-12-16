import React from 'react';
import { Text } from 'react-native';
import { router } from 'expo-router';
import { Card, colors, Page, PageHeader } from './components/ui';

const questions = [
  ['How do I create a project?', 'Add a source URL, choose the output formats, and save it. The demo keeps the project on this device.'],
  ['Does this app transcribe or generate AI content?', 'Not yet. Connect a transcription and AI service to replace the clearly marked local draft placeholders.'],
  ['Can I publish drafts directly?', 'Publishing integrations are not connected. You can edit and mark drafts ready in the asset editor.'],
  ['Where is my data stored?', 'Project data, preferences, and your demo session are stored locally with AsyncStorage on this device.'],
];

export default function HelpScreen() {
  return (
    <Page>
      <PageHeader title="Help & support" subtitle="Quick answers for the RemixAI demo workspace." onBack={() => router.back()} />
      {questions.map(([question, answer]) => (
        <Card key={question}>
          <Text style={{ color: colors.text, fontSize: 15, fontWeight: '800' }}>{question}</Text>
          <Text style={{ color: colors.muted, fontSize: 13, lineHeight: 19 }}>{answer}</Text>
        </Card>
      ))}
    </Page>
  );
}

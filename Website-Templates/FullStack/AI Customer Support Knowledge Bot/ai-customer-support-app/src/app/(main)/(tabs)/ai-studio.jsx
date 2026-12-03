import React, { useState } from 'react';
import { ActivityIndicator, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { Badge, Card, Notice, PageHeader, PrimaryButton, Screen, SectionHeading, TextField, colors } from '../../../components/SupportUI';
import { useSupport } from '../../../context/SupportContext';

const promptSamples = [
  'A customer is waiting for a refund on a returned order.',
  'How long does standard shipping take?',
  'Customer cannot reset their password.',
];

export default function AiStudioScreen() {
  const router = useRouter();
  const { articles, generationCount, generateDraft } = useSupport();
  const [question, setQuestion] = useState('');
  const [reply, setReply] = useState(null);
  const [busy, setBusy] = useState(false);

  const generate = async (prompt = question) => {
    if (!prompt.trim()) return;
    setQuestion(prompt);
    setBusy(true);
    try {
      const result = await generateDraft(prompt);
      setReply(result);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen contentStyle={styles.content}>
      <StatusBar barStyle="dark-content" />
      <PageHeader title="AI reply lab" subtitle="Draft helpful, policy-aware replies locally." />
      <View style={styles.hero}><View style={styles.heroIcon}><Feather name="zap" size={18} color="#C9F4E2" /></View><View style={styles.heroCopy}><Text style={styles.heroTitle}>Your copilot is ready</Text><Text style={styles.heroText}>Replies are generated on this device using simple examples and your saved help articles.</Text></View><Badge>{generationCount} drafts</Badge></View>
      <Card style={styles.promptCard}>
        <SectionHeading title="What does the customer need?" />
        <TextField value={question} onChangeText={setQuestion} placeholder="Paste a customer question or describe the issue…" multiline style={styles.promptInput} />
        <View style={styles.promptFooter}><Text style={styles.localLabel}><Feather name="shield" size={12} color={colors.teal} /> Private to this device</Text><PrimaryButton title={busy ? 'Thinking…' : 'Draft a reply'} icon={busy ? undefined : 'zap'} onPress={() => generate()} disabled={busy || !question.trim()} style={styles.generateButton} /></View>
      </Card>
      {reply && <Card style={styles.replyCard}>
        <View style={styles.replyHeader}><View style={styles.replyTitle}><View style={styles.aiAvatar}><Feather name="zap" size={14} color={colors.white} /></View><View><Text style={styles.replyHeading}>Suggested response</Text><Text style={styles.replySubheading}>AI draft · Review before sending</Text></View></View><Badge tone="amber">Needs review</Badge></View>
        <Text style={styles.replyText}>{reply.text}</Text>
        {reply.source ? <TouchableOpacity style={styles.source} onPress={() => router.push({ pathname: '/(main)/article/[id]', params: { id: reply.source.id } })}><Feather name="book-open" size={14} color={colors.teal} /><Text style={styles.sourceText}>Based on “{reply.source.title}”</Text><Feather name="arrow-up-right" size={13} color={colors.teal} /></TouchableOpacity> : <Notice>There isn’t a matching help article yet. Consider adding one to your knowledge base.</Notice>}
        <View style={styles.replyActions}><PrimaryButton title="Try another prompt" icon="refresh-cw" variant="secondary" onPress={() => { setReply(null); setQuestion(''); }} style={styles.actionButton} /><PrimaryButton title="Open inbox" icon="inbox" onPress={() => router.push('/(main)/(tabs)/home')} style={styles.actionButton} /></View>
      </Card>}
      {!reply && <Card style={styles.samplesCard}><SectionHeading title="Try a sample" /><Text style={styles.samplesSub}>Choose a common question to see how the local copilot responds.</Text>{promptSamples.map((sample) => <TouchableOpacity key={sample} style={styles.sampleRow} onPress={() => generate(sample)} disabled={busy}><View style={styles.sampleIcon}><Feather name="message-circle" size={15} color={colors.teal} /></View><Text style={styles.sampleText}>{sample}</Text><Feather name="arrow-up-right" size={14} color="#98A39F" /></TouchableOpacity>)}</Card>}
      {busy && <View style={styles.busy}><ActivityIndicator color={colors.teal} /><Text style={styles.busyText}>Finding the most helpful answer…</Text></View>}
      <Card style={styles.kbCard}><View style={styles.kbTop}><Feather name="book-open" size={17} color={colors.teal} /><Text style={styles.kbTitle}>Knowledge grounding</Text></View><Text style={styles.kbText}>The copilot currently has {articles.length} help articles available. Add or edit articles to shape its suggested responses.</Text><TouchableOpacity onPress={() => router.push('/(main)/(tabs)/explore')}><Text style={styles.kbLink}>Manage knowledge base <Text>→</Text></Text></TouchableOpacity></Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16 },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: 16, backgroundColor: colors.navy },
  heroIcon: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#14695E' },
  heroCopy: { flex: 1, gap: 3 },
  heroTitle: { color: colors.white, fontSize: 12, fontWeight: '800' },
  heroText: { color: '#BED0CA', fontSize: 9, lineHeight: 14 },
  promptCard: { gap: 13 },
  promptInput: { minHeight: 118 },
  promptFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  localLabel: { color: colors.muted, fontSize: 9, fontWeight: '600', flexDirection: 'row', alignItems: 'center' },
  generateButton: { minHeight: 42, paddingHorizontal: 13 },
  replyCard: { borderColor: '#D5EFE4', backgroundColor: '#FCFFFD' },
  replyHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  replyTitle: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  aiAvatar: { width: 33, height: 33, borderRadius: 12, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center' },
  replyHeading: { color: colors.ink, fontSize: 13, fontWeight: '800' },
  replySubheading: { color: colors.muted, fontSize: 9, marginTop: 2 },
  replyText: { color: '#35433F', fontSize: 13, lineHeight: 21, paddingVertical: 5 },
  source: { flexDirection: 'row', alignItems: 'center', gap: 7, padding: 10, borderRadius: 11, backgroundColor: colors.mint },
  sourceText: { flex: 1, color: colors.tealDark, fontSize: 10, fontWeight: '700' },
  replyActions: { flexDirection: 'row', gap: 8, marginTop: 2 },
  actionButton: { flex: 1, minHeight: 42, paddingHorizontal: 8 },
  samplesCard: { gap: 3 },
  samplesSub: { color: colors.muted, fontSize: 10, lineHeight: 15, marginBottom: 5 },
  sampleRow: { minHeight: 54, flexDirection: 'row', alignItems: 'center', gap: 10, borderTopWidth: 1, borderTopColor: '#EFF3F0', paddingVertical: 9 },
  sampleIcon: { width: 31, height: 31, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.mint },
  sampleText: { flex: 1, color: colors.ink, fontSize: 11, fontWeight: '600', lineHeight: 16 },
  busy: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, padding: 8 },
  busyText: { color: colors.muted, fontSize: 11 },
  kbCard: { gap: 8, backgroundColor: '#F1F8F4' },
  kbTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  kbTitle: { color: colors.ink, fontSize: 12, fontWeight: '800' },
  kbText: { color: colors.muted, fontSize: 10, lineHeight: 16 },
  kbLink: { color: colors.teal, fontSize: 10, fontWeight: '800', marginTop: 2 },
});

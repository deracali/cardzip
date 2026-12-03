import React, { useState } from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { Card, Notice, PageHeader, PrimaryButton, Screen, TextField, colors } from '../../../components/SupportUI';
import { useSupport } from '../../../context/SupportContext';

export default function ArticleDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const articleId = Array.isArray(id) ? id[0] : id;
  const { articles, updateArticle, removeArticle } = useSupport();
  const article = articles.find((item) => item.id === articleId);
  const [title, setTitle] = useState(article?.title || '');
  const [category, setCategory] = useState(article?.category || '');
  const [body, setBody] = useState(article?.body || '');
  const [saved, setSaved] = useState(false);

  if (!article) return <Screen><Notice tone="red">This help article no longer exists.</Notice><PrimaryButton title="Return to knowledge base" icon="book-open" onPress={() => router.replace('/(main)/(tabs)/explore')} /></Screen>;

  const save = async () => {
    await updateArticle(article.id, { title: title.trim(), category: category.trim() || 'General', body: body.trim() });
    setSaved(true);
  };
  const remove = async () => {
    await removeArticle(article.id);
    router.replace('/(main)/(tabs)/explore');
  };

  return (
    <Screen contentStyle={styles.content}>
      <StatusBar barStyle="dark-content" />
      <PageHeader title="Help article" subtitle={`Last updated ${article.updatedAt}`} back onBack={() => router.back()} />
      <Card style={styles.card}>
        <View style={styles.icon}><Feather name="file-text" size={19} color={colors.teal} /></View>
        <TextField label="Title" value={title} onChangeText={setTitle} placeholder="Article title" />
        <TextField label="Category" value={category} onChangeText={setCategory} placeholder="General" />
        <TextField label="Approved answer" value={body} onChangeText={setBody} placeholder="Write the guidance your AI should use…" multiline style={styles.body} />
        {saved && <Text style={styles.saved}>Article saved locally. AI drafts can now use this updated guidance.</Text>}
        <PrimaryButton title="Save article" icon="save" onPress={save} disabled={!title.trim() || !body.trim()} />
      </Card>
      <Card style={styles.usage}><Feather name="zap" size={17} color={colors.teal} /><View style={styles.usageCopy}><Text style={styles.usageTitle}>Used by your AI copilot</Text><Text style={styles.usageText}>Related questions can reference this article when drafting replies. No content leaves this device.</Text></View></Card>
      <TouchableOpacity style={styles.delete} onPress={remove}><Feather name="trash-2" size={14} color={colors.red} /><Text style={styles.deleteText}>Delete this article</Text></TouchableOpacity>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16 },
  card: { gap: 13 },
  icon: { width: 42, height: 42, borderRadius: 14, backgroundColor: '#E8F7F1', alignItems: 'center', justifyContent: 'center' },
  body: { minHeight: 180 },
  saved: { color: colors.teal, fontSize: 10, fontWeight: '700' },
  usage: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, backgroundColor: '#F0F7F3' },
  usageCopy: { flex: 1, gap: 4 },
  usageTitle: { color: colors.ink, fontSize: 11, fontWeight: '800' },
  usageText: { color: colors.muted, fontSize: 10, lineHeight: 16 },
  delete: { alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 7, padding: 9 },
  deleteText: { color: colors.red, fontSize: 10, fontWeight: '800' },
});

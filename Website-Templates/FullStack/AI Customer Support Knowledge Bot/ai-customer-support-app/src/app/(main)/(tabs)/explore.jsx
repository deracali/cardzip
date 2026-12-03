import React, { useMemo, useState } from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { Card, PageHeader, PrimaryButton, Screen, TextField, colors } from '../../../components/SupportUI';
import { useSupport } from '../../../context/SupportContext';

export default function KnowledgeScreen() {
  const router = useRouter();
  const { articles, addArticle } = useSupport();
  const [search, setSearch] = useState('');
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const filtered = useMemo(() => articles.filter((article) => `${article.title} ${article.category} ${article.body}`.toLowerCase().includes(search.toLowerCase())), [articles, search]);

  const submit = async () => {
    if (!title.trim() || !body.trim()) {
      setError('Add a title and an answer before saving this article.');
      return;
    }
    const article = await addArticle({ title, category, body });
    setTitle('');
    setCategory('');
    setBody('');
    setError('');
    setAdding(false);
    router.push({ pathname: '/(main)/article/[id]', params: { id: article.id } });
  };

  return (
    <Screen contentStyle={styles.content}>
      <StatusBar barStyle="dark-content" />
      <PageHeader title="Knowledge base" subtitle={`${articles.length} saved articles · Used by your local AI copilot`} right={<TouchableOpacity style={styles.addButton} onPress={() => setAdding((value) => !value)}><Feather name={adding ? 'x' : 'plus'} size={16} color={colors.white} /><Text style={styles.addButtonText}>{adding ? 'Close' : 'Add article'}</Text></TouchableOpacity>} />
      {adding && <Card style={styles.formCard}><Text style={styles.formTitle}>New help article</Text>{!!error && <Text style={styles.error}>{error}</Text>}<TextField label="Article title" value={title} onChangeText={setTitle} placeholder="e.g. Change a delivery address" /><TextField label="Category" value={category} onChangeText={setCategory} placeholder="Orders, Billing, Account…" /><TextField label="Answer and policy details" value={body} onChangeText={setBody} placeholder="Write the approved answer your team should use…" multiline /><PrimaryButton title="Save to knowledge base" icon="check" onPress={submit} /></Card>}
      <View style={styles.searchBox}><Feather name="search" size={16} color="#8D9994" /><TextField value={search} onChangeText={setSearch} placeholder="Search policies and answers…" style={styles.searchInput} /></View>
      <View style={styles.summaryRow}><View style={styles.summaryIcon}><Feather name="book-open" size={16} color={colors.teal} /></View><View style={styles.summaryText}><Text style={styles.summaryTitle}>Trusted answers, one place</Text><Text style={styles.summarySub}>Edit your articles to guide suggested replies.</Text></View><Text style={styles.summaryCount}>{articles.length}</Text></View>
      <View style={styles.list}>
        {filtered.map((article) => <TouchableOpacity key={article.id} style={styles.articleRow} activeOpacity={0.75} onPress={() => router.push({ pathname: '/(main)/article/[id]', params: { id: article.id } })}><View style={styles.articleIcon}><Feather name="file-text" size={17} color={colors.teal} /></View><View style={styles.articleCopy}><View style={styles.articleTitleRow}><Text style={styles.articleTitle} numberOfLines={1}>{article.title}</Text><Feather name="arrow-up-right" size={15} color="#9AA49F" /></View><Text style={styles.articleBody} numberOfLines={2}>{article.body}</Text><View style={styles.articleMeta}><Text style={styles.category}>{article.category}</Text><Text style={styles.updated}>Updated {article.updatedAt}</Text></View></View></TouchableOpacity>)}
        {filtered.length === 0 && <Card style={styles.empty}><Feather name="search" size={24} color="#A1ACA8" /><Text style={styles.emptyTitle}>No matching help articles</Text><Text style={styles.emptyText}>Try another search or add a new article.</Text></Card>}
      </View>
      <Card style={styles.tip}><Feather name="zap" size={17} color={colors.teal} /><Text style={styles.tipText}>AI replies are generated on this device and reference these saved articles when there’s a relevant match.</Text></Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16 },
  addButton: { backgroundColor: colors.teal, minHeight: 40, paddingHorizontal: 11, borderRadius: 11, flexDirection: 'row', alignItems: 'center', gap: 6 },
  addButtonText: { color: colors.white, fontWeight: '800', fontSize: 10 },
  formCard: { gap: 12, borderColor: '#CDE8DB' },
  formTitle: { color: colors.ink, fontSize: 15, fontWeight: '800' },
  error: { color: colors.red, fontSize: 11, fontWeight: '600' },
  searchBox: { minHeight: 50, flexDirection: 'row', alignItems: 'center', gap: 9, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: 13, paddingHorizontal: 13 },
  searchInput: { flex: 1, borderWidth: 0, minHeight: 46, paddingHorizontal: 0 },
  summaryRow: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 14, backgroundColor: '#E8F7F1', borderRadius: 15 },
  summaryIcon: { width: 35, height: 35, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: colors.white },
  summaryText: { flex: 1, gap: 3 },
  summaryTitle: { color: colors.ink, fontSize: 12, fontWeight: '800' },
  summarySub: { color: colors.muted, fontSize: 9 },
  summaryCount: { color: colors.teal, fontSize: 19, fontWeight: '800' },
  list: { gap: 9 },
  articleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 11, padding: 14, borderRadius: 15, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  articleIcon: { width: 37, height: 37, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: colors.mint },
  articleCopy: { flex: 1, gap: 6 },
  articleTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 5 },
  articleTitle: { flex: 1, color: colors.ink, fontSize: 12, fontWeight: '800' },
  articleBody: { color: colors.muted, fontSize: 10, lineHeight: 15 },
  articleMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 1 },
  category: { color: colors.tealDark, fontSize: 9, fontWeight: '800', backgroundColor: colors.mint, paddingVertical: 4, paddingHorizontal: 8, borderRadius: 99 },
  updated: { color: '#99A39F', fontSize: 9 },
  empty: { alignItems: 'center', paddingVertical: 26 },
  emptyTitle: { color: colors.ink, fontWeight: '800', fontSize: 12 },
  emptyText: { color: colors.muted, fontSize: 10 },
  tip: { flexDirection: 'row', alignItems: 'center', gap: 9, backgroundColor: '#F1F8F4' },
  tipText: { flex: 1, color: colors.muted, fontSize: 10, lineHeight: 15 },
});

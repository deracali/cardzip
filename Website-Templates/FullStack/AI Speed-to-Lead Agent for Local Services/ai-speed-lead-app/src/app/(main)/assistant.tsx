import React, { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { processDispatchMessage } from '../../services/dispatchAssistant';
import { createLead, getAssistantState, getServicePrices, saveAssistantState } from '../../services/workspaceStore';

type Message = { id: string; from: 'user' | 'assistant'; text: string; createdAt: string };
type ChatState = { draft: Record<string, string>; messages: Message[] };

export default function DispatchAssistantScreen() {
  const [chat, setChat] = useState<ChatState>({ draft: {}, messages: [] });
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const listRef = useRef<FlatList<Message>>(null);

  const load = useCallback(async () => {
    try {
      setChat(await getAssistantState());
      setError('');
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Could not load the assistant.');
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(useCallback(() => { void load(); }, [load]));

  const send = async () => {
    const text = input.trim();
    if (!text || sending) return;
    setSending(true);
    setError('');
    const userMessage: Message = { id: `user-${Date.now()}`, from: 'user', text, createdAt: new Date().toISOString() };
    try {
      const servicePrices = await getServicePrices();
      const result = processDispatchMessage(text, chat.draft, servicePrices);
      if (result.lead) await createLead(result.lead);
      const assistantMessage: Message = { id: `assistant-${Date.now()}`, from: 'assistant', text: result.reply, createdAt: new Date().toISOString() };
      const nextState = { draft: result.draft, messages: [...chat.messages, userMessage, assistantMessage] };
      await saveAssistantState(nextState);
      setChat(nextState);
      setInput('');
      requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: true }));
    } catch (sendError) {
      setError(sendError instanceof Error ? sendError.message : 'Could not save this conversation.');
    } finally {
      setSending(false);
    }
  };

  const reset = async () => {
    try {
      const initial = await getAssistantState();
      const nextState = { draft: {}, messages: [initial.messages[0]] };
      await saveAssistantState(nextState);
      setChat(nextState);
      setError('');
    } catch (resetError) {
      setError(resetError instanceof Error ? resetError.message : 'Could not start a new intake.');
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0C" />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={styles.header}>
          <View style={styles.aiIcon}><Ionicons name="sparkles" size={19} color="#111" /></View>
          <View style={styles.headerCopy}><Text style={styles.title}>Dispatch AI</Text><Text style={styles.subtitle}>Local JavaScript assistant · saves qualified leads</Text></View>
          <TouchableOpacity onPress={() => void reset()} style={styles.newButton}><Text style={styles.newText}>New</Text></TouchableOpacity>
        </View>
        {loading ? <ActivityIndicator color="#FF9F0A" style={styles.loading} /> : (
          <FlatList
            ref={listRef}
            style={styles.messageList}
            data={chat.messages}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.messages}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
            onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
            renderItem={({ item }) => (
              <View style={[styles.messageRow, item.from === 'user' && styles.userRow]}>
                {item.from === 'assistant' && <View style={styles.botDot}><Ionicons name="flash" size={11} color="#FFB547" /></View>}
                <View style={[styles.bubble, item.from === 'user' ? styles.userBubble : styles.botBubble]}>
                  <Text style={[styles.messageText, item.from === 'user' && styles.userMessageText]}>{item.text}</Text>
                  <Text style={[styles.time, item.from === 'user' && styles.userTime]}>{new Date(item.createdAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</Text>
                </View>
              </View>
            )}
          />
        )}
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <View style={styles.suggestions}>
          {['Emergency pipe leak', 'AC not cooling', 'Book a technician'].map((suggestion) => (
            <TouchableOpacity key={suggestion} style={styles.suggestion} onPress={() => setInput(suggestion)}><Text style={styles.suggestionText}>{suggestion}</Text></TouchableOpacity>
          ))}
        </View>
        <View style={styles.composer}>
          <TextInput
            value={input}
            onChangeText={setInput}
            onFocus={() => requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: true }))}
            onSubmitEditing={() => void send()}
            placeholder="Describe the service request…"
            placeholderTextColor="#7F8590"
            style={styles.input}
            returnKeyType="send"
            multiline
          />
          <TouchableOpacity style={[styles.sendButton, (!input.trim() || sending) && styles.sendDisabled]} disabled={!input.trim() || sending} onPress={() => void send()}>
            {sending ? <ActivityIndicator size="small" color="#111" /> : <Ionicons name="arrow-up" size={19} color="#111" />}
          </TouchableOpacity>
        </View>
        <Text style={styles.disclaimer}>Demo only: rules-based JavaScript, not an external AI service. Web data uses localStorage; native data stays on this device.</Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0A0A0C' },
  flex: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#24252B', gap: 10 },
  aiIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: '#FF9F0A', alignItems: 'center', justifyContent: 'center' },
  headerCopy: { flex: 1 },
  title: { color: '#FFF', fontSize: 16, fontWeight: '800' },
  subtitle: { color: '#9298A2', fontSize: 10, marginTop: 3 },
  newButton: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, backgroundColor: '#22232A' },
  newText: { color: '#E8E9EC', fontSize: 11, fontWeight: '700' },
  loading: { marginTop: 28 },
  messageList: { flex: 1 },
  messages: { padding: 16, paddingBottom: 20, gap: 14, flexGrow: 1 },
  messageRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 7 },
  userRow: { justifyContent: 'flex-end' },
  botDot: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#24211A', alignItems: 'center', justifyContent: 'center', marginBottom: 2 },
  bubble: { maxWidth: '84%', padding: 12, borderRadius: 14 },
  botBubble: { backgroundColor: '#191A1F', borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#292A30' },
  userBubble: { backgroundColor: '#FF9F0A', borderBottomRightRadius: 4 },
  messageText: { color: '#E4E6EA', fontSize: 13, lineHeight: 19 },
  userMessageText: { color: '#17130C', fontWeight: '600' },
  time: { color: '#818792', fontSize: 9, marginTop: 7, textAlign: 'right' },
  userTime: { color: '#6A4D20' },
  suggestions: { flexDirection: 'row', gap: 7, paddingHorizontal: 14, paddingBottom: 9 },
  suggestion: { paddingHorizontal: 9, paddingVertical: 7, borderRadius: 15, borderWidth: 1, borderColor: '#3A3325' },
  suggestionText: { color: '#D1A75D', fontSize: 9, fontWeight: '600' },
  composer: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginHorizontal: 12, padding: 8, borderRadius: 14, backgroundColor: '#18191E', borderWidth: 1, borderColor: '#2B2C32' },
  input: { flex: 1, maxHeight: 100, minHeight: 38, color: '#FFF', fontSize: 13, paddingHorizontal: 7, paddingTop: 10 },
  sendButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#FF9F0A', alignItems: 'center', justifyContent: 'center' },
  sendDisabled: { opacity: 0.45 },
  disclaimer: { color: '#666C76', textAlign: 'center', fontSize: 9, padding: 8 },
  error: { color: '#FF8585', marginHorizontal: 16, fontSize: 11, paddingVertical: 4 },
});

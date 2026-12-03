import React, { useState } from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { Badge, Card, Notice, PageHeader, PrimaryButton, Screen, TextField, colors } from '../../../components/SupportUI';
import { useSupport } from '../../../context/SupportContext';

export default function ConversationDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const ticketId = Array.isArray(id) ? id[0] : id;
  const { tickets, generateDraft, addTicketReply, setTicketStatus } = useSupport();
  const ticket = tickets.find((item) => item.id === ticketId);
  const [draft, setDraft] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  if (!ticket) return <Screen><Notice tone="red">This conversation is not in the local demo inbox.</Notice><PrimaryButton title="Return to inbox" icon="inbox" onPress={() => router.replace('/(main)/(tabs)/home')} /></Screen>;

  const draftReply = async () => {
    setBusy(true);
    try {
      const result = await generateDraft(ticket.messages.find((item) => item.role === 'customer')?.text || ticket.subject);
      setDraft(result.text);
    } finally {
      setBusy(false);
    }
  };

  const sendReply = async () => {
    if (!message.trim()) return;
    await addTicketReply(ticket.id, message.trim());
    setMessage('');
  };

  const useDraft = async () => {
    if (!draft) return;
    await addTicketReply(ticket.id, draft, 'SupportPulse AI', 'assistant');
    setDraft('');
  };

  const resolve = async () => {
    await setTicketStatus(ticket.id, ticket.status === 'Resolved' ? 'Open' : 'Resolved');
  };

  return (
    <Screen contentStyle={styles.content}>
      <StatusBar barStyle="dark-content" />
      <PageHeader title={ticket.subject} subtitle={`${ticket.id} · ${ticket.channel}`} back onBack={() => router.back()} right={<Badge tone={ticket.status === 'Needs review' ? 'amber' : ticket.status === 'Resolved' ? 'gray' : 'teal'}>{ticket.status}</Badge>} />
      <TouchableOpacity style={styles.customerCard} onPress={() => router.push({ pathname: '/(main)/customer/[id]', params: { id: ticket.id } })}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{ticket.initials}</Text></View><View style={styles.customerCopy}><Text style={styles.customerName}>{ticket.customer}</Text><Text style={styles.customerEmail}>{ticket.email}</Text></View><Feather name="user" size={16} color={colors.teal} />
      </TouchableOpacity>
      <Card style={styles.conversationCard}>
        <View style={styles.timelineHeading}><Text style={styles.timelineTitle}>Conversation</Text><Text style={styles.timelineSub}>{ticket.messages.length} messages</Text></View>
        {ticket.messages.map((item) => {
          const own = item.role !== 'customer';
          return <View key={item.id} style={[styles.messageRow, own && styles.messageRowOwn]}><View style={[styles.messageAvatar, own && styles.messageAvatarOwn]}><Text style={[styles.messageAvatarText, own && styles.messageAvatarTextOwn]}>{own ? 'AI' : ticket.initials}</Text></View><View style={[styles.message, own && styles.messageOwn]}><View style={styles.messageTop}><Text style={[styles.sender, own && styles.senderOwn]}>{item.sender}</Text><Text style={[styles.time, own && styles.timeOwn]}>{item.time}</Text></View><Text style={[styles.messageText, own && styles.messageTextOwn]}>{item.text}</Text></View></View>;
        })}
      </Card>
      <Card style={styles.aiCard}>
        <View style={styles.aiHeader}><View style={styles.aiMark}><Feather name="zap" size={15} color={colors.white} /></View><View style={styles.aiCopy}><Text style={styles.aiTitle}>AI reply suggestion</Text><Text style={styles.aiSub}>Generated locally using your saved help articles</Text></View><TouchableOpacity onPress={draftReply} disabled={busy}><Feather name="refresh-cw" size={16} color={colors.teal} /></TouchableOpacity></View>
        {draft ? <><Text style={styles.draftText}>{draft}</Text><View style={styles.draftActions}><PrimaryButton title="Add as draft" icon="plus" onPress={useDraft} style={styles.draftButton} /><TouchableOpacity onPress={() => setDraft('')}><Text style={styles.discard}>Discard</Text></TouchableOpacity></View></> : <TouchableOpacity style={styles.generatePrompt} onPress={draftReply} disabled={busy}><Feather name={busy ? 'loader' : 'zap'} size={15} color={colors.teal} /><Text style={styles.generateText}>{busy ? 'Preparing a response…' : 'Generate a reply suggestion'}</Text><Feather name="arrow-right" size={14} color={colors.teal} /></TouchableOpacity>}
      </Card>
      <Card style={styles.replyCard}><Text style={styles.replyTitle}>Write a reply</Text><TextField value={message} onChangeText={setMessage} placeholder="Write a response to the customer…" multiline style={styles.replyInput} /><View style={styles.replyFooter}><Text style={styles.replyHint}>Saved to this device</Text><PrimaryButton title="Send reply" icon="send" onPress={sendReply} disabled={!message.trim()} style={styles.sendButton} /></View></Card>
      <TouchableOpacity onPress={resolve} style={styles.resolve}><Feather name={ticket.status === 'Resolved' ? 'rotate-ccw' : 'check-circle'} size={14} color={colors.teal} /><Text style={styles.resolveText}>{ticket.status === 'Resolved' ? 'Reopen conversation' : 'Mark as resolved'}</Text></TouchableOpacity>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16 },
  customerCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 13, borderRadius: 15, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  avatar: { width: 39, height: 39, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E8F0FB' },
  avatarText: { color: colors.ink, fontWeight: '800', fontSize: 11 },
  customerCopy: { flex: 1, gap: 3 },
  customerName: { color: colors.ink, fontSize: 12, fontWeight: '800' },
  customerEmail: { color: colors.muted, fontSize: 10 },
  conversationCard: { gap: 12 },
  timelineHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: '#EFF3F0' },
  timelineTitle: { color: colors.ink, fontSize: 14, fontWeight: '800' },
  timelineSub: { color: colors.muted, fontSize: 9 },
  messageRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  messageRowOwn: { flexDirection: 'row-reverse' },
  messageAvatar: { width: 27, height: 27, borderRadius: 10, backgroundColor: '#ECF1F8', alignItems: 'center', justifyContent: 'center' },
  messageAvatarOwn: { backgroundColor: colors.teal },
  messageAvatarText: { color: colors.ink, fontSize: 8, fontWeight: '800' },
  messageAvatarTextOwn: { color: colors.white },
  message: { flex: 1, maxWidth: '88%', padding: 11, borderRadius: 13, borderTopLeftRadius: 4, backgroundColor: '#F3F6F4', gap: 6 },
  messageOwn: { borderTopLeftRadius: 13, borderTopRightRadius: 4, backgroundColor: '#E8F7F1' },
  messageTop: { flexDirection: 'row', justifyContent: 'space-between', gap: 7 },
  sender: { color: colors.ink, fontSize: 9, fontWeight: '800' },
  senderOwn: { color: colors.tealDark },
  time: { color: '#95A09B', fontSize: 8 },
  timeOwn: { color: '#659587' },
  messageText: { color: '#45514D', fontSize: 11, lineHeight: 17 },
  messageTextOwn: { color: '#2F4F46' },
  aiCard: { borderColor: '#D5EFE4', gap: 11 },
  aiHeader: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  aiMark: { width: 31, height: 31, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.teal },
  aiCopy: { flex: 1, gap: 2 },
  aiTitle: { color: colors.ink, fontSize: 11, fontWeight: '800' },
  aiSub: { color: colors.muted, fontSize: 8 },
  generatePrompt: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 5 },
  generateText: { flex: 1, color: colors.tealDark, fontSize: 10, fontWeight: '800' },
  draftText: { color: '#43514B', fontSize: 11, lineHeight: 17 },
  draftActions: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  draftButton: { minHeight: 40, paddingHorizontal: 13 },
  discard: { color: colors.muted, fontSize: 10, fontWeight: '700' },
  replyCard: { gap: 10 },
  replyTitle: { color: colors.ink, fontSize: 12, fontWeight: '800' },
  replyInput: { minHeight: 80 },
  replyFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  replyHint: { color: colors.muted, fontSize: 9 },
  sendButton: { minHeight: 40, paddingHorizontal: 12 },
  resolve: { flexDirection: 'row', alignSelf: 'center', gap: 7, alignItems: 'center', paddingVertical: 7 },
  resolveText: { color: colors.teal, fontWeight: '800', fontSize: 11 },
});

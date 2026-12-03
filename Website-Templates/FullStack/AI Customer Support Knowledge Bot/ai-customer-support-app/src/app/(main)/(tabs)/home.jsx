import React, { useMemo, useState } from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { Badge, BrandMark, Card, PageHeader, Screen, SectionHeading, colors } from '../../../components/SupportUI';
import { useSupport } from '../../../context/SupportContext';

const filters = ['All', 'Open', 'Needs review', 'Resolved'];

export default function InboxScreen() {
  const router = useRouter();
  const { tickets, user } = useSupport();
  const [filter, setFilter] = useState('All');
  const visibleTickets = useMemo(() => filter === 'All' ? tickets : tickets.filter((ticket) => ticket.status === filter), [tickets, filter]);
  const reviewCount = tickets.filter((ticket) => ticket.status === 'Needs review').length;
  const openCount = tickets.filter((ticket) => ticket.status === 'Open').length;

  return (
    <Screen contentStyle={styles.content}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.topbar}>
        <View style={styles.brand}><BrandMark size={39} /><View><Text style={styles.brandTitle}>SupportPulse AI</Text><Text style={styles.brandSub}>{user?.company || 'My workspace'}</Text></View></View>
        <TouchableOpacity style={styles.avatar} onPress={() => router.push('/(main)/(tabs)/profile')}><Text style={styles.avatarText}>{(user?.name || 'A').split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</Text></TouchableOpacity>
      </View>
      <PageHeader title="Your support inbox" subtitle="Here’s what’s happening with your customers today." />
      <View style={styles.welcome}><Text style={styles.welcomeTitle}>Good morning, {user?.name?.split(' ')[0] || 'there'} <Text>✦</Text></Text><Text style={styles.welcomeText}>Your AI copilot has reviewed new conversations and prepared drafts for you.</Text><TouchableOpacity onPress={() => router.push('/(main)/(tabs)/ai-studio')} style={styles.welcomeAction}><Feather name="zap" size={14} color={colors.white} /><Text style={styles.welcomeActionText}>Open AI reply lab</Text><Feather name="arrow-up-right" size={14} color={colors.white} /></TouchableOpacity></View>
      <View style={styles.metrics}>
        <Card style={styles.metricCard}><View style={styles.metricTop}><Text style={styles.metricLabel}>Open conversations</Text><Feather name="message-square" size={16} color={colors.teal} /></View><Text style={styles.metricNumber}>{openCount + reviewCount}</Text><Text style={styles.metricFoot}>Across all channels</Text></Card>
        <Card style={styles.metricCard}><View style={styles.metricTop}><Text style={styles.metricLabel}>Need your review</Text><Feather name="eye" size={16} color="#C48722" /></View><Text style={styles.metricNumber}>{reviewCount}</Text><Text style={styles.metricFoot}>AI drafts awaiting you</Text></Card>
      </View>
      <Card style={styles.activityCard}>
        <SectionHeading title="Conversation inbox" action="AI reply lab" onAction={() => router.push('/(main)/(tabs)/ai-studio')} />
        <View style={styles.filters}>{filters.map((item) => <TouchableOpacity key={item} onPress={() => setFilter(item)} style={[styles.filter, item === filter && styles.filterActive]}><Text style={[styles.filterText, item === filter && styles.filterTextActive]}>{item}</Text>{item === 'Needs review' && reviewCount > 0 && <View style={styles.filterCount}><Text style={styles.filterCountText}>{reviewCount}</Text></View>}</TouchableOpacity>)}</View>
        {visibleTickets.map((ticket) => (
          <TouchableOpacity key={ticket.id} style={styles.ticketRow} activeOpacity={0.75} onPress={() => router.push({ pathname: '/(main)/conversation/[id]', params: { id: ticket.id } })}>
            <View style={[styles.ticketAvatar, ticket.status === 'Needs review' && styles.ticketAvatarReview]}><Text style={styles.ticketAvatarText}>{ticket.initials}</Text><View style={styles.channelDot} /></View>
            <View style={styles.ticketCopy}><View style={styles.ticketHeading}><Text numberOfLines={1} style={styles.ticketSubject}>{ticket.subject}</Text><Text style={styles.ticketTime}>{ticket.time}</Text></View><Text style={styles.ticketCustomer}>{ticket.customer} · {ticket.channel}</Text><Text numberOfLines={1} style={styles.ticketPreview}>{ticket.preview}</Text><View style={styles.ticketBadges}><Badge tone={ticket.status === 'Needs review' ? 'amber' : ticket.status === 'Resolved' ? 'gray' : 'teal'}>{ticket.status}</Badge><Text style={styles.priority}>{ticket.priority} priority</Text></View></View>
            <Feather name="chevron-right" size={17} color="#A1ACA8" />
          </TouchableOpacity>
        ))}
        {visibleTickets.length === 0 && <View style={styles.empty}><Feather name="inbox" size={25} color="#A1ACA8" /><Text style={styles.emptyText}>Nothing in this view right now.</Text></View>}
      </Card>
      <Card style={styles.knowledgeTip}><View style={styles.tipIcon}><Feather name="book-open" size={17} color={colors.teal} /></View><View style={styles.tipCopy}><Text style={styles.tipTitle}>Keep AI grounded in your policies</Text><Text style={styles.tipText}>Your knowledge base helps draft helpful, on-brand responses.</Text></View><TouchableOpacity onPress={() => router.push('/(main)/(tabs)/explore')}><Feather name="arrow-up-right" size={18} color={colors.teal} /></TouchableOpacity></Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 10, gap: 16 },
  topbar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 1 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandTitle: { color: colors.ink, fontWeight: '800', fontSize: 14 },
  brandSub: { color: colors.muted, fontSize: 10, marginTop: 2 },
  avatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#D9EFE6', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.tealDark, fontSize: 12, fontWeight: '800' },
  welcome: { padding: 18, borderRadius: 19, backgroundColor: colors.navy, overflow: 'hidden', gap: 8 },
  welcomeTitle: { color: colors.white, fontSize: 19, fontWeight: '800', letterSpacing: -0.3 },
  welcomeText: { color: '#BED0CA', fontSize: 12, lineHeight: 18, maxWidth: 350 },
  welcomeAction: { alignSelf: 'flex-start', marginTop: 4, paddingVertical: 9, paddingHorizontal: 12, borderRadius: 10, backgroundColor: colors.teal, flexDirection: 'row', alignItems: 'center', gap: 7 },
  welcomeActionText: { color: colors.white, fontSize: 11, fontWeight: '800' },
  metrics: { flexDirection: 'row', gap: 10 },
  metricCard: { flex: 1, minWidth: 0, padding: 14, gap: 7 },
  metricTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 4 },
  metricLabel: { color: colors.muted, fontSize: 10, fontWeight: '700', flexShrink: 1 },
  metricNumber: { color: colors.ink, fontSize: 25, fontWeight: '800' },
  metricFoot: { color: colors.muted, fontSize: 9 },
  activityCard: { paddingHorizontal: 14, paddingVertical: 15 },
  filters: { flexDirection: 'row', gap: 6, overflow: 'hidden', paddingVertical: 2 },
  filter: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 8, paddingHorizontal: 10, borderRadius: 10, backgroundColor: '#F3F6F4' },
  filterActive: { backgroundColor: colors.mint },
  filterText: { color: colors.muted, fontSize: 10, fontWeight: '700' },
  filterTextActive: { color: colors.tealDark },
  filterCount: { width: 16, height: 16, borderRadius: 8, backgroundColor: '#F5E5C5', alignItems: 'center', justifyContent: 'center' },
  filterCountText: { color: '#805A16', fontSize: 9, fontWeight: '800' },
  ticketRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: '#EFF3F0' },
  ticketAvatar: { width: 39, height: 39, borderRadius: 14, backgroundColor: '#E8F0FB', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  ticketAvatarReview: { backgroundColor: '#FFF2D9' },
  ticketAvatarText: { color: colors.ink, fontSize: 11, fontWeight: '800' },
  channelDot: { position: 'absolute', width: 9, height: 9, borderRadius: 5, right: -1, bottom: -1, backgroundColor: '#74C99F', borderWidth: 2, borderColor: colors.white },
  ticketCopy: { flex: 1, minWidth: 0, gap: 3 },
  ticketHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 6 },
  ticketSubject: { flex: 1, color: colors.ink, fontSize: 12, fontWeight: '800' },
  ticketTime: { color: '#99A39F', fontSize: 9 },
  ticketCustomer: { color: colors.muted, fontSize: 10 },
  ticketPreview: { color: '#77827E', fontSize: 10, marginBottom: 2 },
  ticketBadges: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  priority: { color: '#87928D', fontSize: 9 },
  empty: { alignItems: 'center', paddingVertical: 25, gap: 8 },
  emptyText: { color: colors.muted, fontSize: 12 },
  knowledgeTip: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 13 },
  tipIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center' },
  tipCopy: { flex: 1, gap: 3 },
  tipTitle: { color: colors.ink, fontSize: 11, fontWeight: '800' },
  tipText: { color: colors.muted, fontSize: 9, lineHeight: 14 },
});

import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { Badge, Card, ListRow, Notice, PageHeader, PrimaryButton, Screen, colors } from '../../../components/SupportUI';
import { useSupport } from '../../../context/SupportContext';

export default function CustomerDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const ticketId = Array.isArray(id) ? id[0] : id;
  const { tickets } = useSupport();
  const related = tickets.filter((ticket) => ticket.id === ticketId);
  const customer = related[0];

  if (!customer) return <Screen><Notice tone="red">Customer details are unavailable in this demo.</Notice><PrimaryButton title="Return to inbox" icon="inbox" onPress={() => router.replace('/(main)/(tabs)/home')} /></Screen>;

  return (
    <Screen contentStyle={styles.content}>
      <StatusBar barStyle="dark-content" />
      <PageHeader title="Customer details" subtitle="Local customer profile and conversation history." back onBack={() => router.back()} />
      <Card style={styles.profile}><View style={styles.avatar}><Text style={styles.initials}>{customer.initials}</Text></View><Text style={styles.name}>{customer.customer}</Text><Text style={styles.email}>{customer.email}</Text><Badge>{customer.channel}</Badge></Card>
      <Card style={styles.info}><Text style={styles.heading}>Customer profile</Text><ListRow icon="mail" title="Email" detail={customer.email} /><ListRow icon="calendar" title="First seen" detail="Active customer · Sample account" /><ListRow icon="message-square" title="Conversation history" detail={`${related.length} conversations in this local demo`} /></Card>
      <Card style={styles.conversations}><View style={styles.convoHeading}><Text style={styles.heading}>Recent conversations</Text><Text style={styles.count}>{related.length}</Text></View>{related.map((ticket) => <ListRow key={ticket.id} icon="message-circle" title={ticket.subject} detail={`${ticket.id} · ${ticket.status} · ${ticket.time}`} onPress={() => router.push({ pathname: '/(main)/conversation/[id]', params: { id: ticket.id } })} />)}</Card>
      <Card style={styles.private}><Feather name="lock" size={16} color={colors.teal} /><Text style={styles.privateText}>Customer records in this app are sample data saved on this device. No external system is connected.</Text></Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16 },
  profile: { alignItems: 'center', paddingVertical: 21, gap: 8 },
  avatar: { width: 64, height: 64, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E8F0FB' },
  initials: { color: colors.ink, fontSize: 18, fontWeight: '800' },
  name: { color: colors.ink, fontSize: 17, fontWeight: '800' },
  email: { color: colors.muted, fontSize: 11 },
  info: { gap: 2 },
  heading: { color: colors.ink, fontSize: 13, fontWeight: '800' },
  conversations: { gap: 4 },
  convoHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  count: { color: colors.teal, fontSize: 12, fontWeight: '800' },
  private: { flexDirection: 'row', gap: 9, alignItems: 'center', backgroundColor: '#F0F7F3' },
  privateText: { flex: 1, color: colors.muted, fontSize: 10, lineHeight: 15 },
});

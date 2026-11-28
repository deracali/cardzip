import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';

export default function CreditsUsageScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const scale = (size: number) => (width / 375) * size;
  const isTablet = width >= 600;

  // Usage mock stats
  const totalCredits = 500;
  const usedCredits = 340;
  const remainingCredits = totalCredits - usedCredits;
  const usagePercentage = Math.round((usedCredits / totalCredits) * 100);

  const transactions = [
    { id: '1', action: 'AI Copy Generation', date: 'Sep 2, 2026', cost: '-5 Credits' },
    { id: '2', action: 'Listing Photo Enhancement', date: 'Sep 1, 2026', cost: '-15 Credits' },
    { id: '3', action: 'Monthly Pro Plan Renewal', date: 'Aug 28, 2026', cost: '+500 Credits' },
    { id: '4', action: 'Virtual Staging Export', date: 'Aug 25, 2026', cost: '-20 Credits' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={[styles.header, { paddingHorizontal: scale(16) }]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => (router.canGoBack() ? router.back() : router.push('/home'))}
            style={{ marginRight: scale(8) }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="arrow-back" size={scale(20)} color="#1E293B" />
          </TouchableOpacity>
          <View style={styles.logoBadge}>
            <MaterialCommunityIcons name="home-city" size={scale(18)} color="#FFFFFF" />
          </View>
          <View>
            <Text style={[styles.brandTitle, { fontSize: scale(14) }]}>RealtyAI Studio</Text>
            <Text style={[styles.workspaceText, { fontSize: scale(11) }]}>Credits & Usage</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => router.push('/property/upgrade')}
          style={[styles.topUpHeaderBtn, { paddingHorizontal: scale(10), height: scale(28) }]}
        >
          <Ionicons name="sparkles" size={scale(12)} color="#FFFFFF" />
          <Text style={[styles.topUpHeaderBtnText, { fontSize: scale(11) }]}>Get More</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContainer,
          {
            paddingHorizontal: scale(16),
            paddingBottom: scale(32),
            maxWidth: isTablet ? 640 : '100%',
            alignSelf: isTablet ? 'center' : 'stretch',
            width: '100%',
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Balance Overview Card */}
        <View style={[styles.card, styles.balanceCard, { padding: scale(16), marginBottom: scale(16) }]}>
          <View style={styles.balanceHeader}>
            <View>
              <Text style={[styles.balanceTitle, { fontSize: scale(11) }]}>CURRENT BALANCE</Text>
              <Text style={[styles.balanceAmount, { fontSize: scale(28) }]}>
                {remainingCredits}{' '}
                <Text style={{ fontSize: scale(14), color: '#64748B', fontWeight: '500' }}>
                  / {totalCredits} Credits
                </Text>
              </Text>
            </View>
            <View style={[styles.iconCircle, { width: scale(40), height: scale(40) }]}>
              <MaterialCommunityIcons name="lightning-bolt" size={scale(22)} color="#0D9488" />
            </View>
          </View>

          {/* Progress Bar */}
          <View style={[styles.progressBarTrack, { marginTop: scale(14) }]}>
            <View style={[styles.progressBarFill, { width: `${usagePercentage}%` }]} />
          </View>
          <View style={styles.progressLabelRow}>
            <Text style={[styles.progressSubtext, { fontSize: scale(10) }]}>
              {usagePercentage}% used this billing cycle
            </Text>
            <Text style={[styles.progressSubtext, { fontSize: scale(10) }]}>
              Resets Sep 28, 2026
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.upgradeCtaButton, { height: scale(40), marginTop: scale(16) }]}
            onPress={() => router.push('/property/upgrade')}
            activeOpacity={0.85}
          >
            <Ionicons name="sparkles" size={scale(16)} color="#FFFFFF" />
            <Text style={[styles.upgradeCtaText, { fontSize: scale(12) }]}>
              Upgrade Plan or Add Credits
            </Text>
          </TouchableOpacity>
        </View>

        {/* Feature Rates Breakdown */}
        <View style={[styles.card, { padding: scale(16), marginBottom: scale(16) }]}>
          <Text style={[styles.sectionTitle, { fontSize: scale(13) }]}>Credit Usage Rates</Text>
          <View style={{ gap: scale(10), marginTop: scale(12) }}>
            <View style={styles.rateRow}>
              <View style={styles.rateInfo}>
                <Feather name="file-text" size={scale(14)} color="#0D9488" />
                <Text style={[styles.rateName, { fontSize: scale(12) }]}>AI Listing Description</Text>
              </View>
              <Text style={[styles.rateCost, { fontSize: scale(11) }]}>5 Credits / generation</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.rateRow}>
              <View style={styles.rateInfo}>
                <Feather name="image" size={scale(14)} color="#0D9488" />
                <Text style={[styles.rateName, { fontSize: scale(12) }]}>Photo Auto-Enhancement</Text>
              </View>
              <Text style={[styles.rateCost, { fontSize: scale(11) }]}>15 Credits / photo</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.rateRow}>
              <View style={styles.rateInfo}>
                <Feather name="layers" size={scale(14)} color="#0D9488" />
                <Text style={[styles.rateName, { fontSize: scale(12) }]}>Virtual Staging Export</Text>
              </View>
              <Text style={[styles.rateCost, { fontSize: scale(11) }]}>20 Credits / export</Text>
            </View>
          </View>
        </View>

        {/* Transaction History */}
        <View style={[styles.card, { padding: scale(16) }]}>
          <Text style={[styles.sectionTitle, { fontSize: scale(13) }]}>Recent Activity</Text>
          <View style={{ gap: scale(12), marginTop: scale(12) }}>
            {transactions.map((tx) => (
              <View key={tx.id} style={styles.historyRow}>
                <View>
                  <Text style={[styles.historyAction, { fontSize: scale(12) }]}>{tx.action}</Text>
                  <Text style={[styles.historyDate, { fontSize: scale(10) }]}>{tx.date}</Text>
                </View>
                <Text
                  style={[
                    styles.historyCost,
                    { fontSize: scale(12) },
                    tx.cost.startsWith('+') ? styles.costPositive : styles.costNegative,
                  ]}
                >
                  {tx.cost}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoBadge: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#0D9488',
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandTitle: { fontWeight: '700', color: '#0F172A' },
  workspaceText: { color: '#64748B', fontWeight: '500' },
  topUpHeaderBtn: {
    backgroundColor: '#0D9488',
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  topUpHeaderBtnText: { color: '#FFFFFF', fontWeight: '600' },
  scrollContainer: { paddingTop: 16 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  balanceCard: { backgroundColor: '#FFFFFF' },
  balanceHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  balanceTitle: { fontWeight: '700', color: '#64748B' },
  balanceAmount: { fontWeight: '800', color: '#0F172A', marginTop: 2 },
  iconCircle: {
    borderRadius: 20,
    backgroundColor: '#CCFBF1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressBarTrack: { height: 8, backgroundColor: '#E2E8F0', borderRadius: 4, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: '#0D9488', borderRadius: 4 },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  progressSubtext: { color: '#64748B', fontWeight: '500' },
  upgradeCtaButton: {
    backgroundColor: '#0D9488',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  upgradeCtaText: { color: '#FFFFFF', fontWeight: '700' },
  sectionTitle: { fontWeight: '700', color: '#0F172A' },
  rateRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rateInfo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rateName: { fontWeight: '600', color: '#1E293B' },
  rateCost: { color: '#64748B', fontWeight: '500' },
  divider: { height: 1, backgroundColor: '#F1F5F9' },
  historyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  historyAction: { fontWeight: '600', color: '#0F172A' },
  historyDate: { color: '#94A3B8', marginTop: 2 },
  historyCost: { fontWeight: '700' },
  costPositive: { color: '#0D9488' },
  costNegative: { color: '#64748B' },
});
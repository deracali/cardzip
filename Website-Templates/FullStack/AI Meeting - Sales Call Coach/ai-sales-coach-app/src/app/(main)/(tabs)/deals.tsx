import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  SafeAreaView,
  TextInput,
} from 'react-native';
import {
  Ionicons,
  Feather,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

export default function DealsScreen() {
  const { width } = useWindowDimensions();

  // Responsive scaling helper based on a standard 375px mobile screen width
  const scale = (size: number) => (width / 375) * size;

  // Selected Stage Filter
  const [selectedStage, setSelectedStage] = useState<'all' | 'qualified' | 'proposal' | 'closing'>('all');

  // Sample Deals Data
  const dealsData = [
    {
      id: '1',
      title: 'Acme Corp — Q4 Enterprise Renewal',
      company: 'Acme Corp',
      avatarLetter: 'A',
      avatarBg: '#1E293B',
      avatarColor: '#00E5FF',
      value: '$45,000 ARR',
      stage: 'Proposal',
      stageBg: 'rgba(245, 158, 11, 0.15)',
      stageColor: '#F59E0B',
      contact: 'Sarah Jenkins (VP of Ops)',
      probability: '85%',
      aiInsight: 'Pricing sheet requested. 94% renewal intent.',
      filterCategory: 'proposal',
    },
    {
      id: '2',
      title: 'GlobalTech — AI Assistant Rollout',
      company: 'GlobalTech',
      avatarLetter: 'G',
      avatarBg: '#1E293B',
      avatarColor: '#10B981',
      value: '#120,000 ARR',
      stage: 'Closing',
      stageBg: 'rgba(16, 185, 129, 0.15)',
      stageColor: '#10B981',
      contact: 'Marcus Vance (CTO)',
      probability: '92%',
      aiInsight: 'Legal redlines approved. Pending final signature.',
      filterCategory: 'closing',
    },
    {
      id: '3',
      title: 'Apex Systems — Workflow Expansion',
      company: 'Apex Systems',
      avatarLetter: 'A',
      avatarBg: '#1E293B',
      avatarColor: '#A855F7',
      value: '$28,000 ARR',
      stage: 'Qualified',
      stageBg: 'rgba(0, 229, 255, 0.15)',
      stageColor: '#00E5FF',
      contact: 'David Miller (Head of IT)',
      probability: '60%',
      aiInsight: 'Technical demo scheduled for next Monday.',
      filterCategory: 'qualified',
    },
  ];

  const filteredDeals = dealsData.filter(
    (deal) => selectedStage === 'all' || deal.filterCategory === selectedStage
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.mainWrapper}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.container,
            {
              padding: scale(14),
              paddingBottom: scale(120), // Bottom space for floating tab bar
            },
          ]}
          showsVerticalScrollIndicator={false}
        >
          {/* 1. HEADER & ADD DEAL BUTTON */}
          <View style={[styles.rowBetween, { marginBottom: scale(14) }]}>
            <View>
              <Text style={[styles.headerTitle, { fontSize: scale(18) }]}>Deal Pipeline</Text>
              <Text style={[styles.subText, { fontSize: scale(11) }]}>Active Deals & CRM Stages</Text>
            </View>

            <TouchableOpacity style={[styles.addBtn, { paddingHorizontal: scale(10), paddingVertical: scale(6) }]}>
              <Ionicons name="add" size={scale(16)} color="#090D16" />
              <Text style={[styles.addBtnText, { fontSize: scale(11) }]}>New Deal</Text>
            </TouchableOpacity>
          </View>

          {/* 2. PIPELINE STATS OVERVIEW */}
          <View style={[styles.card, { padding: scale(14), marginBottom: scale(14) }]}>
            <View style={styles.rowBetween}>
              <View>
                <Text style={[styles.subText, { fontSize: scale(10) }]}>Pipeline Value</Text>
                <Text style={[styles.statValue, { fontSize: scale(20), marginTop: scale(2) }]}>$193,000</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={[styles.subText, { fontSize: scale(10) }]}>Weighted Win</Text>
                <Text style={[styles.weightedVal, { fontSize: scale(16), marginTop: scale(2) }]}>$154,400</Text>
              </View>
            </View>

            {/* Pipeline Stage Bar */}
            <View style={[styles.pipelineBar, { marginTop: scale(12), height: scale(8) }]}>
              <View style={[styles.barSegment, { width: '30%', backgroundColor: '#00E5FF' }]} />
              <View style={[styles.barSegment, { width: '45%', backgroundColor: '#F59E0B' }]} />
              <View style={[styles.barSegment, { width: '25%', backgroundColor: '#10B981' }]} />
            </View>

            <View style={[styles.rowBetween, { marginTop: scale(8) }]}>
              <Text style={[styles.legendText, { fontSize: scale(10) }]}>● Qualified (30%)</Text>
              <Text style={[styles.legendText, { fontSize: scale(10) }]}>● Proposal (45%)</Text>
              <Text style={[styles.legendText, { fontSize: scale(10) }]}>● Closing (25%)</Text>
            </View>
          </View>

          {/* 3. SEARCH BAR */}
          <View style={[styles.searchBox, { paddingHorizontal: scale(10), paddingVertical: scale(8), marginBottom: scale(12) }]}>
            <Ionicons name="search-outline" size={scale(16)} color="#94A3B8" style={{ marginRight: scale(8) }} />
            <TextInput
              placeholder="Search deals, companies, or contacts..."
              placeholderTextColor="#64748B"
              style={[styles.searchInput, { fontSize: scale(11) }]}
            />
          </View>

          {/* 4. STAGE TABS FILTER */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[styles.stageScroll, { marginBottom: scale(14) }]}
          >
            {[
              { label: 'All Deals', key: 'all' },
              { label: 'Qualified', key: 'qualified' },
              { label: 'Proposal', key: 'proposal' },
              { label: 'Closing', key: 'closing' },
            ].map((stage) => (
              <TouchableOpacity
                key={stage.key}
                style={[
                  styles.stageTab,
                  selectedStage === stage.key && styles.stageTabActive,
                  { paddingHorizontal: scale(12), paddingVertical: scale(6), marginRight: scale(8) },
                ]}
                onPress={() => setSelectedStage(stage.key as any)}
              >
                <Text
                  style={[
                    styles.stageTabText,
                    selectedStage === stage.key && styles.stageTabTextActive,
                    { fontSize: scale(11) },
                  ]}
                >
                  {stage.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* 5. DEAL LIST CARDS */}
          {filteredDeals.map((deal) => (
            <View key={deal.id} style={[styles.card, { padding: scale(14), marginBottom: scale(12) }]}>
              {/* Header: Company & Stage */}
              <View style={styles.rowBetween}>
                <View style={styles.rowAlign}>
                  <View style={[styles.avatarBox, { width: scale(36), height: scale(36), borderRadius: scale(8), backgroundColor: deal.avatarBg }]}>
                    <Text style={[styles.avatarLetter, { fontSize: scale(16), color: deal.avatarColor }]}>
                      {deal.avatarLetter}
                    </Text>
                  </View>
                  <View style={{ marginLeft: scale(10) }}>
                    <Text style={[styles.dealTitle, { fontSize: scale(13) }]}>{deal.title}</Text>
                    <Text style={[styles.subText, { fontSize: scale(10) }]}>{deal.contact}</Text>
                  </View>
                </View>

                <View style={[styles.stageBadge, { backgroundColor: deal.stageBg, paddingHorizontal: scale(8), paddingVertical: scale(3) }]}>
                  <Text style={[styles.stageBadgeText, { color: deal.stageColor, fontSize: scale(10) }]}>
                    {deal.stage}
                  </Text>
                </View>
              </View>

              {/* Value & Win Probability */}
              <View style={[styles.rowBetween, { marginTop: scale(12), paddingTop: scale(10), borderTopWidth: 1, borderTopColor: '#1E293B' }]}>
                <View style={styles.rowAlign}>
                  <Ionicons name="briefcase-outline" size={scale(14)} color="#F59E0B" style={{ marginRight: scale(4) }} />
                  <Text style={[styles.valueText, { fontSize: scale(12) }]}>{deal.value}</Text>
                </View>

                <View style={styles.rowAlign}>
                  <Feather name="trending-up" size={scale(14)} color="#10B981" style={{ marginRight: scale(4) }} />
                  <Text style={[styles.probText, { fontSize: scale(11) }]}>Win Prob: {deal.probability}</Text>
                </View>
              </View>

              {/* AI Insight Box */}
              <View style={[styles.aiInsightBox, { padding: scale(8), marginTop: scale(10) }]}>
                <MaterialCommunityIcons name="sparkles" size={scale(12)} color="#00E5FF" style={{ marginRight: scale(6) }} />
                <Text style={[styles.aiInsightText, { fontSize: scale(10) }]}>{deal.aiInsight}</Text>
              </View>

              {/* Action Buttons */}
              <View style={[styles.rowBetween, { marginTop: scale(12) }]}>
                <TouchableOpacity style={[styles.secondaryBtn, { width: '48%', paddingVertical: scale(8) }]}>
                  <Feather name="phone-call" size={scale(12)} color="#E2E8F0" style={{ marginRight: scale(4) }} />
                  <Text style={[styles.secondaryBtnText, { fontSize: scale(11) }]}>Call Contact</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.primaryCyanBtn, { width: '48%', paddingVertical: scale(8) }]}>
                  <Ionicons name="open-outline" size={scale(14)} color="#090D16" style={{ marginRight: scale(4) }} />
                  <Text style={[styles.primaryBtnText, { fontSize: scale(11) }]}>Open Deal</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#090D16',
  },
  mainWrapper: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  container: {
    backgroundColor: '#090D16',
    flexGrow: 1,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowAlign: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  subText: {
    color: '#94A3B8',
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00E5FF',
    borderRadius: 8,
  },
  addBtnText: {
    color: '#090D16',
    fontWeight: '700',
    marginLeft: 2,
  },
  card: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  statValue: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  weightedVal: {
    color: '#10B981',
    fontWeight: '700',
  },
  pipelineBar: {
    flexDirection: 'row',
    backgroundColor: '#1E293B',
    borderRadius: 4,
    overflow: 'hidden',
  },
  barSegment: {
    height: '100%',
  },
  legendText: {
    color: '#CBD5E1',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
  },
  stageScroll: {
    flexDirection: 'row',
  },
  stageTab: {
    backgroundColor: '#0F172A',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  stageTabActive: {
    backgroundColor: '#00E5FF',
    borderColor: '#00E5FF',
  },
  stageTabText: {
    color: '#94A3B8',
    fontWeight: '600',
  },
  stageTabTextActive: {
    color: '#090D16',
    fontWeight: '700',
  },
  avatarBox: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarLetter: {
    fontWeight: '700',
  },
  dealTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  stageBadge: {
    borderRadius: 6,
  },
  stageBadgeText: {
    fontWeight: '700',
  },
  valueText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  probText: {
    color: '#10B981',
    fontWeight: '600',
  },
  aiInsightBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 229, 255, 0.05)',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(0, 229, 255, 0.2)',
  },
  aiInsightText: {
    color: '#CBD5E1',
    flex: 1,
  },
  secondaryBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 8,
  },
  secondaryBtnText: {
    color: '#E2E8F0',
    fontWeight: '600',
  },
  primaryCyanBtn: {
    flexDirection: 'row',
    backgroundColor: '#00E5FF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#090D16',
    fontWeight: '700',
  },
});
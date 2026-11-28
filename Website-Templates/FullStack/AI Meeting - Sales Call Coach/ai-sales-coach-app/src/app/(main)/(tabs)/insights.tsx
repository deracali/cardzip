import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  SafeAreaView,
} from 'react-native';
import {
  Ionicons,
  Feather,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

export default function InsightsScreen() {
  const { width } = useWindowDimensions();

  // Responsive scaling helper based on standard 375px mobile screen width
  const scale = (size: number) => (width / 375) * size;

  // Selected Time Period Filter
  const [timeFilter, setTimeFilter] = useState<'today' | 'week' | 'month'>('week');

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
          {/* 1. HEADER & TIME FILTER */}
          <View style={[styles.rowBetween, { marginBottom: scale(14)} ]}>
            <View>
              <Text style={[styles.headerTitle, { fontSize: scale(18)} ]}>Call Insights</Text>
              <Text style={[styles.subText, { fontSize: scale(11)} ]}>AI Analysis & Deal Performance</Text>
            </View>

            {/* Time Filter Chips */}
            <View style={[styles.filterContainer, { padding: scale(3)} ]}>
              <TouchableOpacity
                style={[
                  styles.filterChip,
                  timeFilter === 'today' && styles.filterChipActive,
                  { paddingHorizontal: scale(8), paddingVertical: scale(4) },
                ]}
                onPress={() => setTimeFilter('today')}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    timeFilter === 'today' && styles.filterChipTextActive,
                    { fontSize: scale(10) },
                  ]}
                >
                  Today
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.filterChip,
                  timeFilter === 'week' && styles.filterChipActive,
                  { paddingHorizontal: scale(8), paddingVertical: scale(4) },
                ]}
                onPress={() => setTimeFilter('week')}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    timeFilter === 'week' && styles.filterChipTextActive,
                    { fontSize: scale(10) },
                  ]}
                >
                  Week
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.filterChip,
                  timeFilter === 'month' && styles.filterChipActive,
                  { paddingHorizontal: scale(8), paddingVertical: scale(4) },
                ]}
                onPress={() => setTimeFilter('month')}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    timeFilter === 'month' && styles.filterChipTextActive,
                    { fontSize: scale(10) },
                  ]}
                >
                  Month
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 2. TOP METRICS GRID */}
          <View style={[styles.rowBetween, { marginBottom: scale(12)} ]}>
            {/* Metric 1 */}
            <View style={[styles.metricCard, { width: '48%', padding: scale(12)} ]}>
              <View style={styles.rowBetween}>
                <View style={[styles.iconBox, { backgroundColor: 'rgba(0, 229, 255, 0.1)' }]}>
                  <Feather name="mic" size={scale(14)} color="#00E5FF" />
                </View>
                <View style={styles.rowAlign}>
                  <Ionicons name="arrow-up" size={scale(12)} color="#10B981" />
                  <Text style={[styles.trendGreen, { fontSize: scale(10)} ]}>+14%</Text>
                </View>
              </View>
              <Text style={[styles.metricVal, { fontSize: scale(18), marginTop: scale(8)} ]}>18.4 hrs</Text>
              <Text style={[styles.subText, { fontSize: scale(10)} ]}>Total Call Time</Text>
            </View>

            {/* Metric 2 */}
            <View style={[styles.metricCard, { width: '48%', padding: scale(12)} ]}>
              <View style={styles.rowBetween}>
                <View style={[styles.iconBox, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
                  <Ionicons name="heart-outline" size={scale(14)} color="#10B981" />
                </View>
                <View style={styles.rowAlign}>
                  <Ionicons name="arrow-up" size={scale(12)} color="#10B981" />
                  <Text style={[styles.trendGreen, { fontSize: scale(10)} ]}>+6%</Text>
                </View>
              </View>
              <Text style={[styles.metricVal, { fontSize: scale(18), marginTop: scale(8)} ]}>84 / 100</Text>
              <Text style={[styles.subText, { fontSize: scale(10)} ]}>Avg. Buyer Sentiment</Text>
            </View>
          </View>

          <View style={[styles.rowBetween, { marginBottom: scale(14)} ]}>
            {/* Metric 3 */}
            <View style={[styles.metricCard, { width: '48%', padding: scale(12)} ]}>
              <View style={styles.rowBetween}>
                <View style={[styles.iconBox, { backgroundColor: 'rgba(245, 158, 11, 0.1)' }]}>
                  <Ionicons name="alert-circle-outline" size={scale(14)} color="#F59E0B" />
                </View>
                <View style={styles.rowAlign}>
                  <Ionicons name="arrow-down" size={scale(12)} color="#10B981" />
                  <Text style={[styles.trendGreen, { fontSize: scale(10)} ]}>-8%</Text>
                </View>
              </View>
              <Text style={[styles.metricVal, { fontSize: scale(18), marginTop: scale(8)} ]}>12 Flagged</Text>
              <Text style={[styles.subText, { fontSize: scale(10)} ]}>Unresolved Objections</Text>
            </View>

            {/* Metric 4 */}
            <View style={[styles.metricCard, { width: '48%', padding: scale(12)} ]}>
              <View style={styles.rowBetween}>
                <View style={[styles.iconBox, { backgroundColor: 'rgba(168, 85, 247, 0.1)' }]}>
                  <MaterialCommunityIcons name="sparkles" size={scale(14)} color="#A855F7" />
                </View>
                <View style={styles.rowAlign}>
                  <Ionicons name="arrow-up" size={scale(12)} color="#10B981" />
                  <Text style={[styles.trendGreen, { fontSize: scale(10)} ]}>+9%</Text>
                </View>
              </View>
              <Text style={[styles.metricVal, { fontSize: scale(18), marginTop: scale(8)} ]}>92.8%</Text>
              <Text style={[styles.subText, { fontSize: scale(10)} ]}>AI Recommendation Win Rate</Text>
            </View>
          </View>

          {/* 3. TALK vs. LISTEN BREAKDOWN CARD */}
          <View style={[styles.card, { padding: scale(14), marginBottom: scale(14)} ]}>
            <View style={styles.rowBetween}>
              <View style={styles.rowAlign}>
                <Ionicons name="pie-chart-outline" size={scale(16)} color="#00E5FF" style={{ marginRight: scale(6) }} />
                <Text style={[styles.cardTitle, { fontSize: scale(13)} ]}>Talk / Listen Distribution</Text>
              </View>
              <Text style={[styles.subText, { fontSize: scale(10)} ]}>Target: 40/60</Text>
            </View>

            {/* Dual Bar Graphic */}
            <View style={[styles.talkBarWrapper, { marginTop: scale(12), height: scale(12)} ]}>
              <View style={[styles.talkSegment, { width: '38%' }]} />
              <View style={[styles.listenSegment, { width: '62%' }]} />
            </View>

            <View style={[styles.rowBetween, { marginTop: scale(8)} ]}>
              <View style={styles.rowAlign}>
                <View style={[styles.legendDot, { backgroundColor: '#00E5FF' }]} />
                <Text style={[styles.legendText, { fontSize: scale(11)} ]}>You: 38%</Text>
              </View>
              <View style={styles.rowAlign}>
                <View style={[styles.legendDot, { backgroundColor: '#10B981' }]} />
                <Text style={[styles.legendText, { fontSize: scale(11)} ]}>Prospects: 62%</Text>
              </View>
            </View>
          </View>

          {/* 4. TOP OBJECTIONS FREQUENCY */}
          <View style={[styles.card, { padding: scale(14), marginBottom: scale(14)} ]}>
            <View style={[styles.rowBetween, { marginBottom: scale(10)} ]}>
              <View style={styles.rowAlign}>
                <Ionicons name="warning-outline" size={scale(16)} color="#EF4444" style={{ marginRight: scale(6) }} />
                <Text style={[styles.cardTitle, { fontSize: scale(13)} ]}>Top Recurring Objections</Text>
              </View>
              <Text style={[styles.subText, { fontSize: scale(10)} ]}>Frequency</Text>
            </View>

            {/* Objection Item 1 */}
            <View style={[styles.objectionRow, { paddingVertical: scale(8)} ]}>
              <View style={{ flex: 1, marginRight: scale(10) }}>
                <Text style={[styles.objectionName, { fontSize: scale(11)} ]}>Budget / Pricing vs Stack</Text>
                <View style={[styles.objectionProgressBg, { height: scale(4), marginTop: scale(6)} ]}>
                  <View style={[styles.objectionProgressFill, { width: '78%', backgroundColor: '#EF4444' }]} />
                </View>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={[styles.countText, { fontSize: scale(11)} ]}>14 calls</Text>
                <Text style={[styles.impactRedText, { fontSize: scale(9)} ]}>High Impact</Text>
              </View>
            </View>

            {/* Objection Item 2 */}
            <View style={[styles.objectionRow, { paddingVertical: scale(8)} ]}>
              <View style={{ flex: 1, marginRight: scale(10) }}>
                <Text style={[styles.objectionName, { fontSize: scale(11)} ]}>Implementation Timeline (Q4)</Text>
                <View style={[styles.objectionProgressBg, { height: scale(4), marginTop: scale(6)} ]}>
                  <View style={[styles.objectionProgressFill, { width: '52%', backgroundColor: '#F59E0B' }]} />
                </View>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={[styles.countText, { fontSize: scale(11)} ]}>8 calls</Text>
                <Text style={[styles.impactGoldText, { fontSize: scale(9)} ]}>Med Impact</Text>
              </View>
            </View>

            {/* Objection Item 3 */}
            <View style={[styles.objectionRow, { paddingVertical: scale(8)} ]}>
              <View style={{ flex: 1, marginRight: scale(10) }}>
                <Text style={[styles.objectionName, { fontSize: scale(11)} ]}>SOC-2 / Security Approval</Text>
                <View style={[styles.objectionProgressBg, { height: scale(4), marginTop: scale(6)} ]}>
                  <View style={[styles.objectionProgressFill, { width: '30%', backgroundColor: '#00E5FF' }]} />
                </View>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={[styles.countText, { fontSize: scale(11)} ]}>5 calls</Text>
                <Text style={[styles.impactCyanText, { fontSize: scale(9)} ]}>Low Impact</Text>
              </View>
            </View>
          </View>

          {/* 5. AI COACHING RECOMMENDATION */}
          <View style={[styles.card, styles.aiCardBorder, { padding: scale(14)} ]}>
            <View style={styles.rowAlign}>
              <MaterialCommunityIcons name="sparkles" size={scale(16)} color="#00E5FF" style={{ marginRight: scale(6) }} />
              <Text style={[styles.aiCardTitle, { fontSize: scale(13)} ]}>AI Sales Coaching Tip</Text>
            </View>

            <Text style={[styles.aiTipText, { fontSize: scale(11), marginVertical: scale(8), lineHeight: scale(16)} ]}>
              Prospects mentioned pricing concerns in 78% of your calls this week. Consider introducing the <Text style={{ color: '#00E5FF', fontWeight: '700' }}>Quarterly ROI Calculator</Text> early in minute 10 to preempt pricing hesitation.
            </Text>

            <TouchableOpacity style={[styles.actionBtn, { paddingVertical: scale(8)} ]}>
              <Text style={[styles.actionBtnText, { fontSize: scale(11)} ]}>Apply ROI Battlecard</Text>
              <Ionicons name="chevron-forward" size={scale(14)} color="#090D16" />
            </TouchableOpacity>
          </View>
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
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: '#0F172A',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  filterChip: {
    borderRadius: 6,
  },
  filterChipActive: {
    backgroundColor: '#00E5FF',
  },
  filterChipText: {
    color: '#94A3B8',
    fontWeight: '600',
  },
  filterChipTextActive: {
    color: '#090D16',
    fontWeight: '700',
  },
  metricCard: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  iconBox: {
    padding: 6,
    borderRadius: 8,
  },
  trendGreen: {
    color: '#10B981',
    fontWeight: '600',
    marginLeft: 2,
  },
  metricVal: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  cardTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  talkBarWrapper: {
    flexDirection: 'row',
    backgroundColor: '#1E293B',
    borderRadius: 6,
    overflow: 'hidden',
  },
  talkSegment: {
    height: '100%',
    backgroundColor: '#00E5FF',
  },
  listenSegment: {
    height: '100%',
    backgroundColor: '#10B981',
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  legendText: {
    color: '#CBD5E1',
    fontWeight: '600',
  },
  objectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  objectionName: {
    color: '#E2E8F0',
    fontWeight: '600',
  },
  objectionProgressBg: {
    backgroundColor: '#1E293B',
    borderRadius: 2,
    overflow: 'hidden',
  },
  objectionProgressFill: {
    height: '100%',
    borderRadius: 2,
  },
  countText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  impactRedText: {
    color: '#EF4444',
    fontWeight: '600',
  },
  impactGoldText: {
    color: '#F59E0B',
    fontWeight: '600',
  },
  impactCyanText: {
    color: '#00E5FF',
    fontWeight: '600',
  },
  aiCardBorder: {
    borderColor: '#00E5FF',
    backgroundColor: 'rgba(0, 229, 255, 0.03)',
  },
  aiCardTitle: {
    color: '#00E5FF',
    fontWeight: '700',
  },
  aiTipText: {
    color: '#CBD5E1',
  },
  actionBtn: {
    flexDirection: 'row',
    backgroundColor: '#00E5FF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  actionBtnText: {
    color: '#090D16',
    fontWeight: '700',
    marginRight: 4,
  },
});
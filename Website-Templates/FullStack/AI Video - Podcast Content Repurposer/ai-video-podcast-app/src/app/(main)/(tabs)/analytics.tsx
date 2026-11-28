import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  Platform,
  StatusBar,
} from 'react-native';
import {
  Ionicons,
  Feather,
  MaterialCommunityIcons,
  FontAwesome5,
} from '@expo/vector-icons';

export default function AnalyticsScreen() {
  const { width } = useWindowDimensions();

  // Dynamic scaling helper
  const scale = (size: number) => (width / 375) * size;

  // Selected time period filter
  const [selectedTimeframe, setSelectedTimeframe] = useState('7D');

  const timeframes = ['24H', '7D', '30D', '90D', 'ALL'];

  // Key metrics data
  const kpiData = [
    {
      id: 'reach',
      label: 'Est. Total Reach',
      value: '248.5K',
      change: '+18.4%',
      isPositive: true,
      icon: 'eye-outline',
    },
    {
      id: 'repurposed',
      label: 'Assets Created',
      value: '142',
      change: '+32 this week',
      isPositive: true,
      icon: 'sparkles-outline',
    },
    {
      id: 'time_saved',
      label: 'Time Saved',
      value: '38.5 hrs',
      change: '+12.2 hrs',
      isPositive: true,
      icon: 'time-outline',
    },
    {
      id: 'avg_score',
      label: 'Avg. AI Virality Score',
      value: '92/100',
      change: '+4.2 pts',
      isPositive: true,
      icon: 'trending-up-outline',
    },
  ];

  // Performance breakdown by channel
  const channelPerformance = [
    {
      name: 'Shorts & Reels',
      platformIcon: 'logo-youtube',
      color: '#E11D48',
      views: '142.8K',
      share: 58,
    },
    {
      name: 'X (Twitter) Threads',
      platformIcon: 'logo-twitter',
      color: '#1DA1F2',
      views: '64.2K',
      share: 26,
    },
    {
      name: 'LinkedIn Posts',
      platformIcon: 'logo-linkedin',
      color: '#0A66C2',
      views: '28.1K',
      share: 11,
    },
    {
      name: 'Blog & Newsletters',
      platformIcon: 'document-text-outline',
      color: '#10B981',
      views: '13.4K',
      share: 5,
    },
  ];

  // Top performing clips list
  const topClips = [
    {
      id: '1',
      title: 'The secret to viral growth is...',
      score: 98,
      views: '84.2K',
      saves: '3.4K',
      format: 'Short Clip',
    },
    {
      id: '2',
      title: 'Why churn kills SaaS faster than...',
      score: 94,
      views: '52.1K',
      saves: '2.1K',
      format: 'X Thread',
    },
    {
      id: '3',
      title: '5 Key Lessons from $10M ARR',
      score: 91,
      views: '28.9K',
      saves: '1.2K',
      format: 'Blog Post',
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: scale(40) }}
      showsVerticalScrollIndicator={false}
    >
      {/* ---------------- 1. HEADER SECTION ---------------- */}
      <View style={[styles.header, { paddingHorizontal: scale(16) }]}>
        <View>
          <Text style={[styles.pageTitle, { fontSize: scale(20) }]}>Analytics & Reach</Text>
          <Text style={[styles.pageSubtitle, { fontSize: scale(11), marginTop: scale(2) }]}>
            Performance metrics across all repurposed content
          </Text>
        </View>

        <TouchableOpacity style={[styles.exportBtn, { width: scale(36), height: scale(36), borderRadius: scale(10) }]}>
          <Feather name="download" size={scale(16)} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* ---------------- 2. TIMEFRAME SELECTOR ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(16) }}>
        <View style={[styles.timeframeContainer, { padding: scale(4), borderRadius: scale(12) }]}>
          {timeframes.map((tf) => {
            const active = selectedTimeframe === tf;
            return (
              <TouchableOpacity
                key={tf}
                onPress={() => setSelectedTimeframe(tf)}
                style={[
                  styles.timeframeBtn,
                  active ? styles.timeframeActive : null,
                  { flex: 1, paddingVertical: scale(6), borderRadius: scale(8) },
                ]}
              >
                <Text
                  style={{
                    color: active ? '#000' : '#9CA3AF',
                    fontSize: scale(11),
                    fontWeight: active ? 'bold' : '600',
                    textAlign: 'center',
                  }}
                >
                  {tf}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* ---------------- 3. KPI CARDS GRID ---------------- */}
      <View style={{ paddingHorizontal: scale(16), marginTop: scale(16) }}>
        <View style={styles.gridRow}>
          {kpiData.map((kpi) => (
            <View
              key={kpi.id}
              style={[styles.kpiCard, { width: '48.5%', padding: scale(12), borderRadius: scale(14), marginBottom: scale(10) }]}
            >
              <View style={styles.rowBetween}>
                <View style={[styles.kpiIconBox, { width: scale(30), height: scale(30), borderRadius: scale(8) }]}>
                  <Ionicons name={kpi.icon as any} size={scale(16)} color="#F59E0B" />
                </View>
                <View style={[styles.trendBadge, { paddingHorizontal: scale(6), paddingVertical: scale(2), borderRadius: scale(10) }]}>
                  <Feather name="arrow-up-right" size={scale(10)} color="#10B981" />
                  <Text style={{ color: '#10B981', fontSize: scale(9), fontWeight: 'bold', marginLeft: scale(2) }}>
                    {kpi.change}
                  </Text>
                </View>
              </View>

              <Text style={[styles.kpiValue, { fontSize: scale(18), marginTop: scale(12) }]}>{kpi.value}</Text>
              <Text style={[styles.kpiLabel, { fontSize: scale(10), marginTop: scale(2) }]}>{kpi.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* ---------------- 4. VISUAL GROWTH CHART GRAPH ---------------- */}
      <View style={[styles.card, { marginHorizontal: scale(16), marginTop: scale(8), padding: scale(14), borderRadius: scale(16) }]}>
        <View style={styles.rowBetween}>
          <View style={styles.rowCenter}>
            <MaterialCommunityIcons name="chart-bell-curve-cumulative" size={scale(16)} color="#F59E0B" />
            <Text style={{ color: '#FFF', fontSize: scale(13), fontWeight: 'bold', marginLeft: scale(6) }}>
              Reach Trajectory
            </Text>
          </View>
          <Text style={{ color: '#10B981', fontSize: scale(11), fontWeight: 'bold' }}>+18.4% growth</Text>
        </View>

        {/* Custom Bar Graph Visualization */}
        <View style={[styles.chartContainer, { height: scale(130), marginTop: scale(16) }]}>
          {[40, 65, 45, 80, 55, 90, 100].map((heightPct, idx) => {
            const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            const isToday = idx === 6;
            return (
              <View key={idx} style={styles.barColumn}>
                <View style={[styles.barBg, { height: scale(95), borderRadius: scale(6) }]}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        height: `${heightPct}%`,
                        backgroundColor: isToday ? '#F59E0B' : '#2A2F3A',
                        borderRadius: scale(6),
                      },
                    ]}
                  />
                </View>
                <Text style={{ color: isToday ? '#F59E0B' : '#6B7280', fontSize: scale(9), marginTop: scale(6), fontWeight: isToday ? 'bold' : 'normal' }}>
                  {days[idx]}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* ---------------- 5. PLATFORM DISTRIBUTION ---------------- */}
      <View style={[styles.card, { marginHorizontal: scale(16), marginTop: scale(16), padding: scale(14), borderRadius: scale(16) }]}>
        <Text style={[styles.cardTitle, { fontSize: scale(13) }]}>Channel Performance</Text>

        <View style={{ marginTop: scale(12) }}>
          {channelPerformance.map((channel) => (
            <View key={channel.name} style={{ marginBottom: scale(12) }}>
              <View style={styles.rowBetween}>
                <View style={styles.rowCenter}>
                  <Ionicons name={channel.platformIcon as any} size={scale(14)} color={channel.color} />
                  <Text style={{ color: '#FFF', fontSize: scale(11), fontWeight: '600', marginLeft: scale(6) }}>
                    {channel.name}
                  </Text>
                </View>
                <Text style={{ color: '#9CA3AF', fontSize: scale(11), fontWeight: 'bold' }}>
                  {channel.views} views ({channel.share}%)
                </Text>
              </View>

              <View style={[styles.progressBarBg, { height: scale(4), marginTop: scale(6) }]}>
                <View
                  style={[
                    styles.progressBarFill,
                    { width: `${channel.share}%`, backgroundColor: channel.color },
                  ]}
                />
              </View>
            </View>
          ))}
        </View>
      </View>

     {/* ---------------- 6. TOP PERFORMING ASSETS ---------------- */}
<View style={{ paddingHorizontal: scale(16), marginTop: scale(16) }}>
  <View style={styles.rowBetween}>
    <Text style={[styles.sectionTitle, { fontSize: scale(14) }]}>Top Performing Assets</Text>
    <TouchableOpacity>
      <Text style={{ color: '#F59E0B', fontSize: scale(11), fontWeight: '600' }}>View all</Text>
    </TouchableOpacity>
  </View>

  <View style={{ marginTop: scale(10) }}>
    {topClips.map((item, index) => (
      <View
        key={item.id}
        style={[styles.topClipCard, { padding: scale(12), borderRadius: scale(12), marginBottom: scale(8) }]}
      >
        <View style={styles.rowBetween}>
          {/* Constrain left group to flex: 1 so it shrinks and leaves space for the score */}
          <View style={[styles.rowCenter, { flex: 1, marginRight: scale(8) }]}>
            <View style={[styles.rankBadge, { width: scale(22), height: scale(22), borderRadius: scale(6) }]}>
              <Text style={{ color: '#F59E0B', fontSize: scale(10), fontWeight: 'bold' }}>#{index + 1}</Text>
            </View>
            
            <View style={{ marginLeft: scale(10), flex: 1 }}>
              <Text numberOfLines={1} style={{ color: '#FFF', fontSize: scale(12), fontWeight: 'bold' }}>
                {item.title}
              </Text>
              <Text style={{ color: '#6B7280', fontSize: scale(10), marginTop: scale(2) }}>
                {item.format} • {item.views} views
              </Text>
            </View>
          </View>

          {/* Explicit score badge container styling */}
          <View style={[styles.scoreBadge, { paddingHorizontal: scale(8), paddingVertical: scale(4), borderRadius: scale(6) }]}>
            <MaterialCommunityIcons name="rhombus-split" size={scale(10)} color="#F59E0B" />
            <Text style={{ color: '#FFF', fontSize: scale(10), fontWeight: 'bold', marginLeft: scale(3) }}>
              {item.score}
            </Text>
          </View>
        </View>
      </View>
    ))}
  </View>
</View>
    </ScrollView>
  );
}

// ---------------- STYLES ----------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090A0C',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 50,
  },
  pageTitle: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  pageSubtitle: {
    color: '#6B7280',
  },
  exportBtn: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Timeframe selector
  timeframeContainer: {
    backgroundColor: '#121418',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#1F242D',
  },
  timeframeBtn: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeframeActive: {
    backgroundColor: '#F59E0B',
  },

  // KPI Cards
  kpiCard: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
  },
  kpiIconBox: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  trendBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  kpiValue: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  kpiLabel: {
    color: '#6B7280',
  },

  // Card general
  card: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
  },
  cardTitle: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: '#FFF',
    fontWeight: 'bold',
  },

  // Chart
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  barColumn: {
    alignItems: 'center',
    flex: 1,
  },
  barBg: {
    width: '50%',
    backgroundColor: '#1A1D24',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
  },

  // Progress Bar
  progressBarBg: {
    backgroundColor: '#1A1D24',
    borderRadius: 2,
    width: '100%',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
  },

  // Top Clips
  topClipCard: {
    backgroundColor: '#121418',
    borderWidth: 1,
    borderColor: '#1F242D',
  },
  rankBadge: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
 scoreBadge: {
  backgroundColor: '#1A1D24',
  borderWidth: 1,
  borderColor: '#2A2F3A',
  flexDirection: 'row',
  alignItems: 'center',
},
});
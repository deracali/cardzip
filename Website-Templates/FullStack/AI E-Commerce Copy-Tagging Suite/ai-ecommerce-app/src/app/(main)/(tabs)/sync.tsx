import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {
  Ionicons,
  MaterialCommunityIcons,
  Feather,
  Octicons,
} from '@expo/vector-icons';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Scaling utilities using standard mobile baseline (375px)
const scale = (size: number) => (SCREEN_WIDTH / 375) * size;
const isTablet = SCREEN_WIDTH > 600;

export default function SyncAnalyticsPage() {
  // Responsive font sizes & dimensions
  const headerTitleSize = Math.min(scale(22), 26);
  const headerSubtitleSize = Math.min(scale(11), 13);
  const cardTitleSize = Math.min(scale(14), 16);
  const bodyTextSize = Math.min(scale(12), 14);
  const captionTextSize = Math.min(scale(10), 12);

  // Bar chart sample data
  const chartBars = [
    { height: scale(25), active: false, month: 'Dec' },
    { height: scale(32), active: false },
    { height: scale(28), active: false },
    { height: scale(40), active: false },
    { height: scale(36), active: false },
    { height: scale(52), active: false, month: 'Jan' },
    { height: scale(50), active: false },
    { height: scale(72), active: true },
    { height: scale(82), active: true },
    { height: scale(90), active: true, month: 'Feb' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0A090D" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          padding: scale(isTablet ? 24 : 16),
          paddingBottom: scale(40),
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Bar */}
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.headerTitle, { fontSize: headerTitleSize }]}>
              Sync & Analytics
            </Text>
            <Text style={[styles.headerSubtitle, { fontSize: headerSubtitleSize }]}>
              Shopify connection · live queue · SEO impact
            </Text>
          </View>
          <TouchableOpacity style={styles.settingsButton}>
            <Ionicons name="options-outline" size={scale(18)} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Connection & Store Metric Card */}
        <View style={styles.connectionCard}>
          <View style={styles.storeHeader}>
            <View style={styles.shopifyIconContainer}>
              <MaterialCommunityIcons name="bag-personal" size={scale(20)} color="#10B981" />
            </View>
            <View style={styles.storeDetails}>
              <Text style={[styles.storeName, { fontSize: cardTitleSize }]}>
                Urban Thread Co. — Shopify Plus
              </Text>
              <View style={styles.statusRow}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>
                  Connected · API v2026-01 · 42ms
                </Text>
              </View>
            </View>
          </View>

          {/* Quick Metrics */}
          <View style={styles.metricsGrid}>
            <View style={styles.metricBox}>
              <Text style={[styles.metricValue, { fontSize: cardTitleSize }]}>
                3,420
              </Text>
              <Text style={[styles.metricLabel, { fontSize: captionTextSize }]}>
                SKUs live
              </Text>
            </View>

            <View style={styles.metricBox}>
              <Text style={[styles.metricValue, { fontSize: cardTitleSize }]}>
                99.98%
              </Text>
              <Text style={[styles.metricLabel, { fontSize: captionTextSize }]}>
                Push success
              </Text>
            </View>

            <View style={styles.metricBox}>
              <Text style={[styles.metricValueText, { fontSize: cardTitleSize }]}>
                1.2s
              </Text>
              <Text style={[styles.metricLabel, { fontSize: captionTextSize }]}>
                Avg push
              </Text>
            </View>
          </View>
        </View>

        {/* Live Push Queue Card */}
        <View style={styles.queueCard}>
          <View style={styles.queueHeader}>
            <View style={styles.queueHeaderLeft}>
              <View style={styles.liveQueueDot} />
              <Text style={[styles.queueTitle, { fontSize: cardTitleSize }]}>
                Live push queue - 5
              </Text>
            </View>
            <TouchableOpacity>
              <Text style={[styles.historyText, { fontSize: bodyTextSize }]}>
                History
              </Text>
            </TouchableOpacity>
          </View>

          {/* Queue List Items */}
          <View style={styles.queueItem}>
            <Ionicons name="checkmark-circle" size={scale(18)} color="#10B981" />
            <Text style={[styles.queueItemText, { fontSize: bodyTextSize }]}>
              #UDJ-9021 - SEO + alt-text pushed
            </Text>
            <Text style={[styles.timeText, { fontSize: captionTextSize }]}>2m</Text>
          </View>

          <View style={styles.queueItem}>
            <Ionicons name="checkmark-circle" size={scale(18)} color="#10B981" />
            <Text style={[styles.queueItemText, { fontSize: bodyTextSize }]}>
              #UTC-4418 - 12 tags applied
            </Text>
            <Text style={[styles.timeText, { fontSize: captionTextSize }]}>8m</Text>
          </View>

          <View style={styles.queueItem}>
            <MaterialCommunityIcons name="loading" size={scale(18)} color="#A855F7" />
            <Text style={[styles.queueItemTextActive, { fontSize: bodyTextSize }]}>
              #UTS-7730 - pushing meta... 78%
            </Text>
            <Text style={[styles.liveText, { fontSize: captionTextSize }]}>Live</Text>
          </View>

          {/* Active Push Progress Bar */}
          <View style={styles.queueProgressTrack}>
            <View style={[styles.queueProgressFill, { width: '78%' }]} />
          </View>

          {/* Footer Info */}
          <View style={styles.queueFooter}>
            <Ionicons name="time-outline" size={scale(14)} color="#64748B" />
            <Text style={[styles.queueFooterText, { fontSize: captionTextSize }]}>
              2 more queued - auto-retry on
            </Text>
          </View>
        </View>

        {/* SEO Traffic Impact Card */}
        <View style={styles.seoCard}>
          <View style={styles.seoHeader}>
            <Text style={[styles.seoTitle, { fontSize: cardTitleSize }]}>
              SEO traffic impact
            </Text>
            <View style={styles.gainBadge}>
              <Text style={styles.gainBadgeText}>+31% · 30d</Text>
            </View>
          </View>

          {/* Bar Chart Visualization */}
          <View style={styles.chartContainer}>
            <View style={styles.barsRow}>
              {chartBars.map((bar, index) => (
                <View key={index} style={styles.barColumn}>
                  <View
                    style={[
                      styles.barTrack,
                      { height: bar.height },
                      bar.active ? styles.barActive : styles.barInactive,
                    ]}
                  />
                </View>
              ))}
            </View>

            {/* Chart X-Axis Labels */}
            <View style={styles.chartAxisRow}>
              <Text style={[styles.axisText, { fontSize: captionTextSize }]}>Dec</Text>
              <Text style={[styles.axisText, { fontSize: captionTextSize }]}>Jan</Text>
              <Text style={[styles.axisText, { fontSize: captionTextSize }]}>Feb</Text>
            </View>
          </View>

          {/* Impact Stats Grid */}
          <View style={styles.seoStatsGrid}>
            <View style={styles.seoStatBox}>
              <Text style={[styles.seoStatLabel, { fontSize: captionTextSize }]}>
                Organic sessions
              </Text>
              <Text style={[styles.seoStatValue, { fontSize: cardTitleSize }]}>
                48.2K
              </Text>
              <View style={styles.trendRow}>
                <Ionicons name="triangle" size={scale(8)} color="#10B981" />
                <Text style={styles.trendText}>31% vs prior</Text>
              </View>
            </View>

            <View style={styles.seoStatBox}>
              <Text style={[styles.seoStatLabel, { fontSize: captionTextSize }]}>
                CTR from search
              </Text>
              <Text style={[styles.seoStatValue, { fontSize: cardTitleSize }]}>
                4.8%
              </Text>
              <View style={styles.trendRow}>
                <Ionicons name="triangle" size={scale(8)} color="#10B981" />
                <Text style={styles.trendText}>1.2 pts</Text>
              </View>
            </View>
          </View>

          {/* Export Report Action */}
          <TouchableOpacity style={styles.exportButton} activeOpacity={0.8}>
            <Feather name="download" size={scale(16)} color="#FFFFFF" />
            <Text style={[styles.exportButtonText, { fontSize: bodyTextSize }]}>
              Export SEO report
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0A090D',
  },
  container: {
    flex: 1,
    backgroundColor: '#0A090D',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    color: '#64748B',
    marginTop: 2,
    fontWeight: '500',
  },
  settingsButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#1C1A24',
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectionCard: {
    backgroundColor: '#15131C',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#201C2B',
  },
  storeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  shopifyIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#102A24',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  storeDetails: {
    flex: 1,
  },
  storeName: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
    marginRight: 6,
  },
  statusText: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '500',
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  metricBox: {
    flex: 1,
    backgroundColor: '#1C1926',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  metricValue: {
    fontWeight: '800',
    color: '#FFFFFF',
  },
  metricValueText: {
    fontWeight: '800',
    color: '#10B981',
  },
  metricLabel: {
    color: '#64748B',
    marginTop: 4,
  },
  queueCard: {
    backgroundColor: '#15131C',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#201C2B',
  },
  queueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  queueHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  liveQueueDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
  },
  queueTitle: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
  historyText: {
    color: '#A855F7',
    fontWeight: '600',
  },
  queueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  queueItemText: {
    color: '#CBD5E1',
    marginLeft: 10,
    flex: 1,
  },
  queueItemTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
    marginLeft: 10,
    flex: 1,
  },
  timeText: {
    color: '#64748B',
  },
  liveText: {
    color: '#A855F7',
    fontWeight: '700',
  },
  queueProgressTrack: {
    height: 4,
    backgroundColor: '#221E2E',
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 4,
    marginBottom: 12,
  },
  queueProgressFill: {
    height: '100%',
    backgroundColor: '#A855F7',
    borderRadius: 2,
  },
  queueFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  queueFooterText: {
    color: '#64748B',
  },
  seoCard: {
    backgroundColor: '#15131C',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#201C2B',
  },
  seoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seoTitle: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
  gainBadge: {
    backgroundColor: '#102A24',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  gainBadgeText: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '700',
  },
  chartContainer: {
    marginBottom: 16,
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: scale(95),
    paddingHorizontal: 4,
    marginBottom: 8,
  },
  barColumn: {
    alignItems: 'center',
    flex: 1,
  },
  barTrack: {
    width: scale(16),
    borderRadius: 6,
  },
  barInactive: {
    backgroundColor: '#282535',
  },
  barActive: {
    backgroundColor: '#10B981',
  },
  chartAxisRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: scale(10),
  },
  axisText: {
    color: '#64748B',
    fontWeight: '500',
  },
  seoStatsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  seoStatBox: {
    flex: 1,
    backgroundColor: '#1C1926',
    borderRadius: 12,
    padding: 12,
  },
  seoStatLabel: {
    color: '#64748B',
    marginBottom: 4,
  },
  seoStatValue: {
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trendText: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '600',
  },
  exportButton: {
    backgroundColor: '#23202E',
    borderRadius: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  exportButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
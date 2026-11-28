import React, { useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Animated,
  PanResponder,
  useWindowDimensions,
} from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';

// 1. Data Type Definitions
interface SyncItem {
  id: string;
  title: string;
  status: string;
  statusColor: string;
  subtitle: string;
  value: string;
  lastSync: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
}

interface SwipeableSyncCardProps {
  item: SyncItem;
  scaleW: (size: number) => number;
  scaleH: (size: number) => number;
  fontSizeBody: number;
  fontSizeBadge: number;
}

// Sample dashboard sync data
const EHR_SYNC_SYSTEMS: SyncItem[] = [
  {
    id: '1',
    title: 'Dentrix',
    status: 'CONNECTED',
    statusColor: '#00E5BE',
    subtitle: 'PATIENT DATABASES SYNCHRONIZED',
    value: '4,821 Records',
    lastSync: 'Last sync: 2m ago',
    icon: 'cloud-sync-outline',
  },
  {
    id: '2',
    title: 'OpenDental',
    status: 'CONNECTED',
    statusColor: '#00E5BE',
    subtitle: 'CLINICAL PORTALS LINKED',
    value: '2,104 Records',
    lastSync: 'Last sync: 5m ago',
    icon: 'cloud-sync-outline',
  },
];

const FINANCIAL_AUDIT_LOGS: SyncItem[] = [
  {
    id: '3',
    title: 'Stripe Deposit Gateway',
    status: 'ACTIVE',
    statusColor: '#00E5BE',
    subtitle: 'TRANSACTIONS SCANNED TODAY',
    value: '48 Deposits ($4,800)',
    lastSync: 'Last sync: 1m ago',
    icon: 'cloud-sync-outline',
  },
  {
    id: '4',
    title: 'Encrypted Audit Ledger',
    status: 'ACTIVE',
    statusColor: '#00E5BE',
    subtitle: 'TOTAL LOG ENTRIES CAPTURED',
    value: '14,284 Logs',
    lastSync: 'Last sync: 10s ago',
    icon: 'cloud-sync-outline',
  },
];

// 2. Typed Swipeable Sync Card Component
const SwipeableSyncCard: React.FC<SwipeableSyncCardProps> = ({
  item,
  scaleW,
  scaleH,
  fontSizeBody,
  fontSizeBadge,
}) => {
  const pan = useRef(new Animated.Value(0)).current;
  const maxSwipe = scaleW(-110);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dx < 0 && gestureState.dx >= maxSwipe) {
          pan.setValue(gestureState.dx);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < maxSwipe / 2) {
          Animated.spring(pan, {
            toValue: maxSwipe,
            useNativeDriver: false,
            bounciness: 4,
          }).start();
        } else {
          Animated.spring(pan, {
            toValue: 0,
            useNativeDriver: false,
            bounciness: 4,
          }).start();
        }
      },
    })
  ).current;

  return (
    <View style={styles.swipeCardContainer}>
      {/* Hidden Swipe Actions behind Card */}
      <View style={styles.hiddenActionsRow}>
        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#00C49F' }]}>
          <Ionicons name="sync-outline" size={scaleW(18)} color="#060913" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#1E293B' }]}>
          <Feather name="settings" size={scaleW(18)} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Slideable Front Card */}
      <Animated.View
        style={[
          styles.card,
          {
            padding: scaleW(14),
            borderRadius: scaleW(12),
            transform: [{ translateX: pan }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        {/* Top Header Row */}
        <View style={styles.cardHeader}>
          <View style={styles.titleRow}>
            <MaterialCommunityIcons
              name={item.icon}
              size={scaleW(18)}
              color="#00E5BE"
              style={{ marginRight: scaleW(8) }}
            />
            <Text style={[styles.cardTitle, { fontSize: fontSizeBody }]}>{item.title}</Text>
          </View>

          <View style={styles.statusRow}>
            <View
              style={[
                styles.statusDot,
                { backgroundColor: item.statusColor, width: scaleW(6), height: scaleW(6) },
              ]}
            />
            <Text style={[styles.statusText, { fontSize: fontSizeBadge, color: item.statusColor }]}>
              {item.status}
            </Text>
          </View>
        </View>

        {/* Subtitle & Value Bottom Row */}
        <View style={[styles.cardBottomRow, { marginTop: scaleH(12) }]}>
          <View>
            <Text style={[styles.cardSubtitle, { fontSize: fontSizeBadge - 1 }]}>
              {item.subtitle}
            </Text>
            <Text style={[styles.cardValue, { fontSize: fontSizeBody, marginTop: scaleH(2) }]}>
              {item.value}
            </Text>
          </View>

          <Text style={[styles.lastSyncText, { fontSize: fontSizeBadge - 1 }]}>
            {item.lastSync}
          </Text>
        </View>
      </Animated.View>
    </View>
  );
};

// 3. Main Screen Component
export default function PracticeDashboardScreen() {
  const { width, height } = useWindowDimensions();

  // Dynamic responsive scaling factors based on 375x812 design canvas
  const scaleW = (size: number) => (width / 375) * size;
  const scaleH = (size: number) => (height / 812) * size;

  const fontSizeHeader = Math.max(18, Math.min(scaleW(22), 26));
  const fontSizeBody = Math.max(13, Math.min(scaleW(14), 17));
  const fontSizeBadge = Math.max(9, Math.min(scaleW(10), 12));

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#060913" />

      <ScrollView
        contentContainerStyle={[
          styles.scrollContainer,
          { paddingHorizontal: scaleW(16), paddingBottom: scaleH(30) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Title Section */}
        <View style={{ marginTop: scaleH(12), marginBottom: scaleH(12) }}>
          <Text style={[styles.title, { fontSize: fontSizeHeader }]}>Practice Dashboard</Text>
          <Text style={[styles.subtitle, { fontSize: fontSizeBadge, marginTop: scaleH(2) }]}>
            PMS Integration & Compliance Status
          </Text>
        </View>

        {/* Privacy Guardrails Banner */}
        <View
          style={[
            styles.guardrailBanner,
            {
              paddingVertical: scaleH(6),
              paddingHorizontal: scaleW(10),
              borderRadius: scaleW(6),
              marginBottom: scaleH(20),
            },
          ]}
        >
          <Ionicons
            name="shield-checkmark-outline"
            size={scaleW(14)}
            color="#00E5BE"
            style={{ marginRight: scaleW(6) }}
          />
          <Ionicons
            name="flash"
            size={scaleW(10)}
            color="#EAA122"
            style={{ marginRight: scaleW(4) }}
          />
          <Text style={[styles.guardrailText, { fontSize: fontSizeBadge }]}>
            PRIVACY GUARDRAILS ACTIVE
          </Text>
        </View>

        {/* 1. EHR / PMS Sync Systems Section */}
        <Text style={[styles.sectionTitle, { fontSize: fontSizeBadge, marginBottom: scaleH(10) }]}>
          EHR / PMS SYNC SYSTEMS
        </Text>
        {EHR_SYNC_SYSTEMS.map((item) => (
          <View key={item.id} style={{ marginBottom: scaleH(12) }}>
            <SwipeableSyncCard
              item={item}
              scaleW={scaleW}
              scaleH={scaleH}
              fontSizeBody={fontSizeBody}
              fontSizeBadge={fontSizeBadge}
            />
          </View>
        ))}

        {/* 2. Financial & Audit Logs Section */}
        <Text
          style={[
            styles.sectionTitle,
            { fontSize: fontSizeBadge, marginTop: scaleH(12), marginBottom: scaleH(10) },
          ]}
        >
          FINANCIAL & AUDIT LOGS
        </Text>
        {FINANCIAL_AUDIT_LOGS.map((item) => (
          <View key={item.id} style={{ marginBottom: scaleH(12) }}>
            <SwipeableSyncCard
              item={item}
              scaleW={scaleW}
              scaleH={scaleH}
              fontSizeBody={fontSizeBody}
              fontSizeBadge={fontSizeBadge}
            />
          </View>
        ))}

        {/* 3. Certifications & Standards Section */}
        <Text
          style={[
            styles.sectionTitle,
            { fontSize: fontSizeBadge, marginTop: scaleH(12), marginBottom: scaleH(10) },
          ]}
        >
          CERTIFICATIONS & STANDARDS
        </Text>
        <View style={styles.certificationsRow}>
          {/* HIPAA Compliant Card */}
          <View
            style={[
              styles.certCard,
              { paddingVertical: scaleH(10), paddingHorizontal: scaleW(12), borderRadius: scaleW(8) },
            ]}
          >
            <Feather
              name="lock"
              size={scaleW(14)}
              color="#00E5BE"
              style={{ marginRight: scaleW(6) }}
            />
            <Text style={[styles.certText, { fontSize: fontSizeBadge }]}>HIPAA Compliant</Text>
          </View>

          {/* SOC2 Certified Card */}
          <View
            style={[
              styles.certCard,
              { paddingVertical: scaleH(10), paddingHorizontal: scaleW(12), borderRadius: scaleW(8) },
            ]}
          >
            <Ionicons
              name="checkmark-circle-outline"
              size={scaleW(14)}
              color="#00E5BE"
              style={{ marginRight: scaleW(6) }}
            />
            <Text style={[styles.certText, { fontSize: fontSizeBadge }]}>SOC2 Certified</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#060913',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  title: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
  subtitle: {
    color: '#64748B',
    fontWeight: '500',
  },
  guardrailBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#0F2C38',
    backgroundColor: '#091A24',
  },
  guardrailText: {
    color: '#00E5BE',
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  sectionTitle: {
    color: '#64748B',
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  // Swipe Container Styles
  swipeCardContainer: {
    position: 'relative',
    justifyContent: 'center',
  },
  hiddenActionsRow: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: 110,
  },
  actionBtn: {
    width: 44,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginLeft: 6,
  },
  // Card Styling
  card: {
    backgroundColor: '#0E1526',
    borderWidth: 1,
    borderColor: '#172239',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    borderRadius: 6,
    marginRight: 5,
  },
  statusText: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  cardBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardSubtitle: {
    color: '#64748B',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  cardValue: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  lastSyncText: {
    color: '#475569',
    fontWeight: '500',
  },
  // Certifications Row
  certificationsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  certCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A1220',
    borderWidth: 1,
    borderColor: '#0F2C38',
  },
  certText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
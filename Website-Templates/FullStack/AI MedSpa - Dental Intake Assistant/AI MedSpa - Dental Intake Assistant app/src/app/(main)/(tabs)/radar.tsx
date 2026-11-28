import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Switch,
  SafeAreaView,
  StatusBar,
  useWindowDimensions,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

// Sample feed data matching the design
const INBOUND_FEED = [
  {
    id: '1',
    name: 'Alexander Chen',
    service: 'Invisalign Inquiry',
    serviceIcon: 'diamond-outline',
    status: 'Pre-Screened Candidate',
    statusColor: '#EAA122', // Gold/Amber
    estValue: '$4,500',
    valueColor: '#EAA122',
  },
  {
    id: '2',
    name: 'Sophia Martinez',
    service: 'Botox Cosmetic Session',
    serviceIcon: 'diamond-outline',
    status: 'Ready for Intake Booking',
    statusColor: '#00E5BE', // Teal/Cyan
    estValue: '$800',
    valueColor: '#00E5BE',
  },
  {
    id: '3',
    name: 'Marcus Thorne',
    service: 'Dental Implant Diagnostic',
    serviceIcon: 'diamond-outline',
    status: 'Verified Premium Candidate',
    statusColor: '#EAA122',
    estValue: '$5,500',
    valueColor: '#EAA122',
  },
  {
    id: '4',
    name: 'Emma Watson',
    service: 'Professional Teeth Whitening',
    serviceIcon: 'diamond-outline',
    status: 'Insurance Scanned',
    statusColor: '#00E5BE',
    estValue: '$350',
    valueColor: '#00E5BE',
  },
];

export default function PatientTriageScreen() {
  const { width, height } = useWindowDimensions();
  const [aiActive, setAiActive] = useState(true);

  // Responsive scaling calculations based on standard mobile width (375px) and height (812px)
  const scaleW = (size: number) => (width / 375) * size;
  const scaleH = (size: number) => (height / 812) * size;

  // Fluid responsive sizes
  const fontSizeHeader = Math.max(18, Math.min(scaleW(22), 28));
  const fontSizeSub = Math.max(11, Math.min(scaleW(12), 15));
  const fontSizeBody = Math.max(14, Math.min(scaleW(16), 20));
  const fontSizeSmall = Math.max(11, Math.min(scaleW(12), 14));
  const fontSizeBadge = Math.max(9, Math.min(scaleW(10), 12));

  const cardPadding = scaleW(16);
  const cardBorderRadius = scaleW(14);
  const buttonHeight = scaleH(42);
  const actionBtnSize = scaleW(42);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#060913" />

      <ScrollView
        contentContainerStyle={[
          styles.scrollContainer,
          { paddingHorizontal: scaleW(16), paddingBottom: scaleH(40) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={[styles.headerRow, { marginTop: scaleH(12) }]}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.title, { fontSize: fontSizeHeader }]}>
              Glow MedSpa & Dental
            </Text>
            <Text style={[styles.subtitle, { fontSize: fontSizeSub, marginTop: scaleH(2) }]}>
              Patient Triage System
            </Text>
          </View>

          {/* AI Toggle */}
          <View style={styles.aiToggleContainer}>
            <Text
              style={[
                styles.aiActiveText,
                { fontSize: fontSizeBadge, marginRight: scaleW(6) },
              ]}
            >
              AI Active
            </Text>
            <Switch
              value={aiActive}
              onValueChange={setAiActive}
              trackColor={{ false: '#1A2338', true: '#00C49F' }}
              thumbColor="#FFFFFF"
              ios_backgroundColor="#1A2338"
              style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
            />
          </View>
        </View>

        {/* Privacy Guardrails Banner */}
        <View
          style={[
            styles.guardrailBanner,
            {
              paddingVertical: scaleH(6),
              paddingHorizontal: scaleW(10),
              borderRadius: scaleW(6),
              marginTop: scaleH(12),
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

        {/* Section Title */}
        <View style={[styles.sectionHeader, { marginTop: scaleH(24), marginBottom: scaleH(12) }]}>
          <Text style={[styles.sectionTitle, { fontSize: fontSizeBadge }]}>
            INBOUND TRIAGE FEED
          </Text>
          <View style={[styles.pendingBadge, { paddingHorizontal: scaleW(8), paddingVertical: scaleH(3) }]}>
            <Text style={[styles.pendingText, { fontSize: fontSizeBadge }]}>
              4 Pending
            </Text>
          </View>
        </View>

        {/* Triage Cards */}
        {INBOUND_FEED.map((item) => (
          <View
            key={item.id}
            style={[
              styles.card,
              {
                padding: cardPadding,
                borderRadius: cardBorderRadius,
                marginBottom: scaleH(12),
              },
            ]}
          >
            {/* Top Row: Patient Name & Est Value */}
            <View style={styles.cardHeader}>
              <Text style={[styles.patientName, { fontSize: fontSizeBody }]}>
                {item.name}
              </Text>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={[styles.estLabel, { fontSize: fontSizeBadge }]}>
                  EST. VALUE
                </Text>
                <Text
                  style={[
                    styles.estValue,
                    { fontSize: fontSizeBody, color: item.valueColor },
                  ]}
                >
                  {item.estValue}
                </Text>
              </View>
            </View>

            {/* Service Line */}
            <View style={[styles.serviceRow, { marginTop: scaleH(4) }]}>
              <FontAwesome5
                name="gem"
                size={scaleW(10)}
                color="#64748B"
                style={{ marginRight: scaleW(6) }}
              />
              <Text style={[styles.serviceText, { fontSize: fontSizeSmall }]}>
                {item.service}
              </Text>
            </View>

            {/* Status Indicator */}
            <View style={[styles.statusRow, { marginTop: scaleH(10), marginBottom: scaleH(14) }]}>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: item.statusColor, width: scaleW(7), height: scaleW(7) },
                ]}
              />
              <Text
                style={[
                  styles.statusText,
                  { fontSize: fontSizeSmall, color: item.statusColor },
                ]}
              >
                {item.status}
              </Text>
            </View>

            {/* Actions Row */}
            <View style={styles.actionsRow}>
              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.confirmBtn,
                  { height: buttonHeight, borderRadius: scaleW(8) },
                ]}
              >
                <Text style={[styles.confirmBtnText, { fontSize: fontSizeSmall }]}>
                  Confirm Consult
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.iconBtn,
                  {
                    width: actionBtnSize,
                    height: buttonHeight,
                    borderRadius: scaleW(8),
                    marginLeft: scaleW(8),
                  },
                ]}
              >
                <Ionicons name="document-text-outline" size={scaleW(18)} color="#94A3B8" />
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.iconBtn,
                  {
                    width: actionBtnSize,
                    height: buttonHeight,
                    borderRadius: scaleW(8),
                    marginLeft: scaleW(8),
                  },
                ]}
              >
                <Ionicons name="sync-outline" size={scaleW(18)} color="#94A3B8" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#060913', // Deep dark navy theme background
  },
  scrollContainer: {
    flexGrow: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },
  subtitle: {
    color: '#64748B',
    fontWeight: '500',
  },
  aiToggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aiActiveText: {
    color: '#00E5BE',
    fontWeight: '600',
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: '#64748B',
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  pendingBadge: {
    backgroundColor: '#091D26',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#005C53',
  },
  pendingText: {
    color: '#00E5BE',
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#0E1526', // Dark blue card container color
    borderWidth: 1,
    borderColor: '#172239',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  patientName: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
  estLabel: {
    color: '#64748B',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  estValue: {
    fontWeight: '700',
  },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serviceText: {
    color: '#64748B',
    fontWeight: '400',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    borderRadius: 10,
    marginRight: 6,
  },
  statusText: {
    fontWeight: '600',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  confirmBtn: {
    flex: 1,
    backgroundColor: '#00C49F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmBtnText: {
    color: '#060913',
    fontWeight: '700',
  },
  iconBtn: {
    backgroundColor: '#162035',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#23314D',
  },
});
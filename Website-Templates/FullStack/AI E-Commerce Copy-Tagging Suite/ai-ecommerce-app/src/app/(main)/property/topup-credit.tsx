import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Dimensions,
  useWindowDimensions,
  StatusBar,
} from 'react-native';
import {
  Zap,
  ShieldCheck,
  Check,
  ArrowLeft,
  CreditCard,
  Lock,
} from 'lucide-react-native';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function TopUpCreditsScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isTablet = width >= 600;

  // Selected package state ('starter' | 'pro' | 'enterprise')
  const [selectedPlan, setSelectedPlan] = useState('pro');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#080C16" />
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          isTablet && styles.tabletContent,
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header with Back Navigation */}
        <View style={styles.header}>
        <TouchableOpacity 
            style={styles.backBtn} 
            activeOpacity={0.7}
            onPress={() => router.back()} // 3. Wire up router.back()
          >
            <ArrowLeft color="#FFFFFF" size={18} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Top Up Credits</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Current Balance Overview Card */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceRow}>
            <View style={styles.balanceIconBox}>
              <Zap color="#34D399" size={20} fill="#34D399" />
            </View>
            <View style={styles.balanceInfo}>
              <Text style={styles.subtext}>Current Balance</Text>
              <Text style={styles.balanceValue}>2,160 Credits Remaining</Text>
            </View>
          </View>
        </View>

        {/* Section Title */}
        <Text style={styles.sectionTitle}>Select Credit Package</Text>

        {/* Package Option 1: Starter Pack */}
        <TouchableOpacity
          style={[
            styles.planCard,
            selectedPlan === 'starter' && styles.planCardActive,
          ]}
          activeOpacity={0.8}
          onPress={() => setSelectedPlan('starter')}
        >
          <View style={styles.planHeader}>
            <View>
              <Text style={styles.planTitle}>Starter Boost</Text>
              <Text style={styles.planCredits}>1,000 Generation Credits</Text>
            </View>
            <View style={styles.priceContainer}>
              <Text style={styles.planPrice}>$49</Text>
              <Text style={styles.subtext}>one-time</Text>
            </View>
          </View>
          <View style={styles.planRadioRow}>
            <View
              style={[
                styles.radioOuter,
                selectedPlan === 'starter' && styles.radioOuterActive,
              ]}
            >
              {selectedPlan === 'starter' && <View style={styles.radioInner} />}
            </View>
            <Text style={styles.planPerk}>Ideal for small workloads and ad-hoc RFPs</Text>
          </View>
        </TouchableOpacity>

        {/* Package Option 2: Pro Pack (Best Value) */}
        <TouchableOpacity
          style={[
            styles.planCard,
            styles.popularPlanCard,
            selectedPlan === 'pro' && styles.planCardActive,
          ]}
          activeOpacity={0.8}
          onPress={() => setSelectedPlan('pro')}
        >
          <View style={styles.popularBadge}>
            <Text style={styles.popularBadgeText}>MOST POPULAR</Text>
          </View>
          <View style={styles.planHeader}>
            <View>
              <Text style={styles.planTitle}>Professional Vault</Text>
              <Text style={styles.planCredits}>5,000 Generation Credits</Text>
            </View>
            <View style={styles.priceContainer}>
              <Text style={styles.planPrice}>$179</Text>
              <Text style={styles.subtext}>Save 25%</Text>
            </View>
          </View>
          <View style={styles.planRadioRow}>
            <View
              style={[
                styles.radioOuter,
                selectedPlan === 'pro' && styles.radioOuterActive,
              ]}
            >
              {selectedPlan === 'pro' && <View style={styles.radioInner} />}
            </View>
            <Text style={styles.planPerk}>Includes priority AI routing & faster legal diffs</Text>
          </View>
        </TouchableOpacity>

        {/* Package Option 3: Enterprise Pack */}
        <TouchableOpacity
          style={[
            styles.planCard,
            selectedPlan === 'enterprise' && styles.planCardActive,
          ]}
          activeOpacity={0.8}
          onPress={() => setSelectedPlan('enterprise')}
        >
          <View style={styles.planHeader}>
            <View>
              <Text style={styles.planTitle}>Enterprise Scale</Text>
              <Text style={styles.planCredits}>15,000 Generation Credits</Text>
            </View>
            <View style={styles.priceContainer}>
              <Text style={styles.planPrice}>$449</Text>
              <Text style={styles.subtext}>Save 40%</Text>
            </View>
          </View>
          <View style={styles.planRadioRow}>
            <View
              style={[
                styles.radioOuter,
                selectedPlan === 'enterprise' && styles.radioOuterActive,
              ]}
            >
              {selectedPlan === 'enterprise' && <View style={styles.radioInner} />}
            </View>
            <Text style={styles.planPerk}>Dedicated cluster priority & custom compliance logging</Text>
          </View>
        </TouchableOpacity>

        {/* Secure Checkout Button */}
        <TouchableOpacity style={styles.checkoutBtn} activeOpacity={0.8}>
          <CreditCard color="#FFFFFF" size={18} />
          <Text style={styles.checkoutBtnText}>Proceed to Secure Checkout</Text>
        </TouchableOpacity>

        {/* Footer Guarantee */}
        <View style={styles.guaranteeContainer}>
          <ShieldCheck color="#34D399" size={16} />
          <Text style={styles.guaranteeText}>
            Credits never expire and roll over automatically each billing cycle.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080C16',
  },
  scrollContent: {
    paddingHorizontal: SCREEN_WIDTH * 0.04,
    paddingVertical: 12,
    gap: 12,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
    flexGrow: 1,
  },
  tabletContent: {
    maxWidth: 600,
    paddingHorizontal: 24,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  headerSpacer: {
    width: 36,
  },

  /* Balance Card */
  balanceCard: {
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  balanceIconBox: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: '#064E3B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceInfo: {
    flex: 1,
  },
  balanceValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
  },
  subtext: {
    color: '#94A3B8',
    fontSize: 11,
  },

  /* Section Title */
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 4,
    marginBottom: -2,
  },

  /* Plan Card Base */
  planCard: {
    backgroundColor: '#111827',
    borderColor: '#1E293B',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    position: 'relative',
  },
  planCardActive: {
    borderColor: '#059669',
    backgroundColor: '#0D1626',
  },
  popularPlanCard: {
    borderColor: '#059669',
  },
  popularBadge: {
    position: 'absolute',
    top: -10,
    right: 14,
    backgroundColor: '#059669',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  popularBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  planTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  planCredits: {
    color: '#34D399',
    fontSize: 12,
    fontWeight: '600',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  planPrice: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  planRadioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#1E293B',
    paddingTop: 10,
  },
  radioOuter: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#64748B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: '#34D399',
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#34D399',
  },
  planPerk: {
    color: '#94A3B8',
    fontSize: 11,
    flex: 1,
  },

  /* Checkout Button */
  checkoutBtn: {
    backgroundColor: '#059669',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
    marginTop: 4,
  },
  checkoutBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },

  /* Guarantee Footer */
  guaranteeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 12,
    marginTop: 2,
  },
  guaranteeText: {
    color: '#94A3B8',
    fontSize: 10,
    textAlign: 'center',
    flex: 1,
  },
});
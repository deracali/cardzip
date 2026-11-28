import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  useWindowDimensions,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';

export default function UpgradeCheckoutScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const scale = (size: number) => (width / 375) * size;
  const isTablet = width >= 600;

  // Plan Selection State
  const [selectedPlan, setSelectedPlan] = useState<'starter' | 'pro' | 'agency'>('pro');

  // Checkout Form States
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [promoCode, setPromoCode] = useState('');

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: '$29',
      credits: '200 Credits / mo',
      badge: null,
    },
    {
      id: 'pro',
      name: 'Pro Agent',
      price: '$59',
      credits: '600 Credits / mo',
      badge: 'MOST POPULAR',
    },
    {
      id: 'agency',
      name: 'Agency',
      price: '$129',
      credits: '1,500 Credits / mo',
      badge: 'BEST VALUE',
    },
  ];

  const handleCheckout = () => {
    // Perform payment processing logic here
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push('/property/credits');
    }
  };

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
            <Text style={[styles.workspaceText, { fontSize: scale(11) }]}>Upgrade Subscription</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => (router.canGoBack() ? router.back() : router.push('/home'))}
          style={styles.cancelButton}
        >
          <Text style={[styles.cancelText, { fontSize: scale(12) }]}>Cancel</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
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
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Plan Selector Header */}
          <Text style={[styles.sectionTitle, { fontSize: scale(14), marginBottom: scale(12) }]}>
            Select Your Plan
          </Text>

          <View style={{ gap: scale(10), marginBottom: scale(20) }}>
            {plans.map((plan) => {
              const isSelected = selectedPlan === plan.id;
              return (
                <TouchableOpacity
                  key={plan.id}
                  style={[
                    styles.planCard,
                    { padding: scale(14) },
                    isSelected && styles.selectedPlanCard,
                  ]}
                  onPress={() => setSelectedPlan(plan.id as any)}
                  activeOpacity={0.85}
                >
                  <View style={styles.planCardHeader}>
                    <View style={styles.planCardTitleRow}>
                      <Ionicons
                        name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                        size={scale(18)}
                        color={isSelected ? '#0D9488' : '#94A3B8'}
                      />
                      <Text style={[styles.planName, { fontSize: scale(14) }]}>{plan.name}</Text>
                      {plan.badge && (
                        <View style={styles.badge}>
                          <Text style={[styles.badgeText, { fontSize: scale(9) }]}>{plan.badge}</Text>
                        </View>
                      )}
                    </View>
                    <Text style={[styles.planPrice, { fontSize: scale(16) }]}>
                      {plan.price}
                      <Text style={[styles.planPeriod, { fontSize: scale(11) }]}>/mo</Text>
                    </Text>
                  </View>
                  <Text style={[styles.planCredits, { fontSize: scale(11) }]}>{plan.credits}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Payment Details Section */}
          <View style={[styles.card, { padding: scale(16), marginBottom: scale(16) }]}>
            <View style={styles.cardTitleRow}>
              <Feather name="credit-card" size={scale(16)} color="#1E293B" />
              <Text style={[styles.cardTitle, { fontSize: scale(14) }]}>Payment Information</Text>
            </View>

            <View style={{ gap: scale(12), marginTop: scale(14) }}>
              <View>
                <Text style={[styles.inputLabel, { fontSize: scale(11) }]}>Card Number</Text>
                <TextInput
                  style={[styles.textInput, { fontSize: scale(12) }]}
                  value={cardNumber}
                  onChangeText={setCardNumber}
                  keyboardType="numeric"
                  placeholder="4532 •••• •••• 8820"
                  placeholderTextColor="#94A3B8"
                />
              </View>

              <View style={styles.inputRow}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.inputLabel, { fontSize: scale(11) }]}>Expiry Date</Text>
                  <TextInput
                    style={[styles.textInput, { fontSize: scale(12) }]}
                    value={expiry}
                    onChangeText={setExpiry}
                    placeholder="MM/YY"
                    placeholderTextColor="#94A3B8"
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.inputLabel, { fontSize: scale(11) }]}>CVV</Text>
                  <TextInput
                    style={[styles.textInput, { fontSize: scale(12) }]}
                    value={cvv}
                    onChangeText={setCvv}
                    keyboardType="numeric"
                    secureTextEntry
                    placeholder="123"
                    placeholderTextColor="#94A3B8"
                  />
                </View>
              </View>

              <View>
                <Text style={[styles.inputLabel, { fontSize: scale(11) }]}>Promo Code (Optional)</Text>
                <TextInput
                  style={[styles.textInput, { fontSize: scale(12) }]}
                  value={promoCode}
                  onChangeText={setPromoCode}
                  placeholder="REALTYAI20"
                  placeholderTextColor="#94A3B8"
                  autoCapitalize="characters"
                />
              </View>
            </View>
          </View>

          {/* Order Summary */}
          <View style={[styles.card, { padding: scale(16), marginBottom: scale(20) }]}>
            <Text style={[styles.cardTitle, { fontSize: scale(14), marginBottom: scale(10) }]}>
              Order Summary
            </Text>

            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { fontSize: scale(12) }]}>Selected Plan</Text>
              <Text style={[styles.summaryVal, { fontSize: scale(12) }]}>
                {plans.find((p) => p.id === selectedPlan)?.name} Plan
              </Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { fontSize: scale(12) }]}>Monthly Total</Text>
              <Text style={[styles.summaryValBold, { fontSize: scale(14) }]}>
                {plans.find((p) => p.id === selectedPlan)?.price} / mo
              </Text>
            </View>
          </View>

          {/* Checkout CTA */}
          <TouchableOpacity
            style={[styles.checkoutBtn, { height: scale(46), borderRadius: scale(8) }]}
            onPress={handleCheckout}
            activeOpacity={0.85}
          >
            <Feather name="lock" size={scale(16)} color="#FFFFFF" />
            <Text style={[styles.checkoutBtnText, { fontSize: scale(13) }]}>
              Confirm & Complete Checkout
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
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
  cancelButton: { paddingHorizontal: 8, paddingVertical: 4 },
  cancelText: { color: '#64748B', fontWeight: '600' },
  scrollContainer: { paddingTop: 16 },
  sectionTitle: { fontWeight: '700', color: '#0F172A' },
  planCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  selectedPlanCard: { borderColor: '#0D9488', borderWidth: 2, backgroundColor: '#F0FDFA' },
  planCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  planCardTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  planName: { fontWeight: '700', color: '#0F172A' },
  badge: { backgroundColor: '#CCFBF1', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  badgeText: { color: '#0F766E', fontWeight: '700' },
  planPrice: { fontWeight: '800', color: '#0F172A' },
  planPeriod: { fontWeight: '500', color: '#64748B' },
  planCredits: { color: '#64748B', fontWeight: '500', marginTop: 4, marginLeft: 26 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  cardTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardTitle: { fontWeight: '700', color: '#0F172A' },
  inputLabel: { fontWeight: '600', color: '#475569', marginBottom: 4 },
  textInput: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: '#0F172A',
    backgroundColor: '#FFFFFF',
  },
  inputRow: { flexDirection: 'row', gap: 12 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  summaryLabel: { color: '#64748B', fontWeight: '500' },
  summaryVal: { color: '#0F172A', fontWeight: '600' },
  summaryValBold: { color: '#0D9488', fontWeight: '800' },
  divider: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 10 },
  checkoutBtn: {
    backgroundColor: '#0D9488',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  checkoutBtnText: { color: '#FFFFFF', fontWeight: '700' },
});
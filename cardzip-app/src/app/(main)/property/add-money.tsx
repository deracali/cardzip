import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Linking from 'expo-linking';
import { useAppDispatch, useAppSelector } from '../../../store';
import { fetchWalletBalance } from '../../../store/slices/walletSlice';
import KeyboardAwareScrollView from '../../../components/KeyboardAwareScrollView';
import { initializeWalletFundingApi, verifyWalletFundingApi } from '../../../services/api/paymentApi';
import { isDefinitivePaystackFailure, openPaystackCheckout, verifyPaystackUntilSettled } from '../../../services/api/paystackFlow';

const configuredCallbackUrl = process.env.EXPO_PUBLIC_PAYSTACK_CALLBACK_URL?.trim();
const WALLET_FUNDING_PROCESSING_RATE = 0.015;
const WALLET_FUNDING_FIXED_FEE = 100;
const WALLET_FUNDING_FIXED_FEE_WAIVER_THRESHOLD = 2500;
const WALLET_FUNDING_PROCESSING_FEE_CAP = 2000;

export default function AddMoneyScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);
  const [amount, setAmount] = useState('');
  const [reference, setReference] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resultStatus, setResultStatus] = useState<'success' | 'failed' | 'pending' | null>(null);
  const [resultMessage, setResultMessage] = useState('');
  const [successfulAmount, setSuccessfulAmount] = useState(0);
  const numericAmount = Number(amount);
  const hasValidAmount = Number.isSafeInteger(numericAmount) && numericAmount >= 100 && numericAmount <= 5000000;
  const processingFee = hasValidAmount
    ? Math.min(
      Math.round(numericAmount * WALLET_FUNDING_PROCESSING_RATE)
        + (numericAmount < WALLET_FUNDING_FIXED_FEE_WAIVER_THRESHOLD ? 0 : WALLET_FUNDING_FIXED_FEE),
      WALLET_FUNDING_PROCESSING_FEE_CAP,
    )
    : 0;
  const totalAmount = numericAmount + processingFee;

  const verifyPayment = useCallback(async (paymentReference: string, paidAmount: number) => {
    if (!token) throw new Error('Sign in before funding your wallet.');
    await verifyPaystackUntilSettled({
      verify: () => verifyWalletFundingApi(token, paymentReference),
      getStatus: (result) => result.status === 'completed' ? 'completed' : 'pending',
      attempts: 30,
      intervalMs: 2000,
      failureMessage: 'Paystack did not complete this wallet payment.',
      pendingMessage: 'Payment confirmation is taking longer than expected.',
    });
    await dispatch(fetchWalletBalance(token)).unwrap();
    setReference('');
    setAmount('');
    setSuccessfulAmount(paidAmount);
    setResultStatus('success');
    setResultMessage('Paystack confirmed your payment and your wallet has been credited.');
  }, [dispatch, token]);

  const startFunding = async () => {
    const numericAmount = Number(amount);
    if (!token) {
      setError('Sign in before funding your wallet.');
      return;
    }
    if (!Number.isSafeInteger(numericAmount) || numericAmount < 100 || numericAmount > 5000000) {
      setError('Enter a whole-number amount between ₦100 and ₦5,000,000.');
      return;
    }
    setLoading(true);
    setError('');
    let paymentReference = '';
    try {
      const callbackUrl = configuredCallbackUrl || Linking.createURL('payment/callback', { scheme: 'cardzip' });
      const payment = await initializeWalletFundingApi(token, numericAmount, callbackUrl);
      paymentReference = payment.reference;
      setReference(payment.reference);
      await openPaystackCheckout(payment.authorizationUrl, callbackUrl);
      await verifyPayment(payment.reference, numericAmount);
    } catch (paymentError) {
      const message = paymentError instanceof Error ? paymentError.message : 'Could not start Paystack checkout.';
      if (paymentReference) {
        const isPending = !isDefinitivePaystackFailure(paymentError);
        setResultStatus(isPending ? 'pending' : 'failed');
        setResultMessage(message);
        if (!isPending) setReference('');
      } else {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (resultStatus !== 'pending' || !reference || !token || loading) return undefined;
    const retryTimer = setTimeout(() => {
      setLoading(true);
      setError('');
      void verifyPayment(reference, successfulAmount)
        .catch((verificationError) => {
          const message = verificationError instanceof Error ? verificationError.message : 'Could not verify this payment.';
          if (isDefinitivePaystackFailure(verificationError)) {
            setReference('');
            setResultStatus('failed');
          }
          setResultMessage(message);
        })
        .finally(() => setLoading(false));
    }, 4000);
    return () => clearTimeout(retryTimer);
  }, [loading, reference, resultStatus, successfulAmount, token, verifyPayment]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAwareScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()} accessibilityLabel="Go back">
            <Feather name="chevron-left" size={22} color="#12201B" />
          </TouchableOpacity>
          <Text style={styles.title}>Add money</Text>
        </View>

        <View style={styles.intro}>
          <View style={styles.introIcon}>
            <Feather name="briefcase" size={21} color="#087A4C" />
          </View>
          <Text style={styles.eyebrow}>CARDZIP WALLET</Text>
          <Text style={styles.introTitle}>Add funds with confidence</Text>
          <Text style={styles.introText}>Review the amount and fee before continuing to Paystack checkout.</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeadingRow}>
            <View style={styles.cardHeadingIcon}>
              <Feather name="plus" size={18} color="#087A4C" />
            </View>
            <View style={styles.cardHeadingCopy}>
              <Text style={styles.heading}>Choose an amount</Text>
              <Text style={styles.note}>Enter how much you want added to your wallet.</Text>
            </View>
          </View>
          <Text style={styles.label}>AMOUNT</Text>
          <View style={styles.amountField}>
            <Text style={styles.currencyPrefix}>₦</Text>
            <TextInput
              style={styles.amountInput}
              value={amount}
              onChangeText={(value) => {
                setAmount(value.replace(/[^\d]/g, ''));
                setError('');
              }}
              placeholder="0"
              placeholderTextColor="#9AA8A1"
              keyboardType="number-pad"
              accessibilityLabel="Amount in naira"
            />
            <Text style={styles.currencySuffix}>NGN</Text>
          </View>
          <Text style={styles.amountHint}>Minimum ₦100 · Maximum ₦5,000,000</Text>
          {hasValidAmount ? (
            <View style={styles.fundingCosts} accessibilityLiveRegion="polite">
              <View style={styles.fundingCostRow}>
                <Text style={styles.fundingCostLabel}>Amount to wallet</Text>
                <Text style={styles.fundingCostValue}>₦{numericAmount.toLocaleString('en-NG')}</Text>
              </View>
              <View style={styles.fundingCostRow}>
                <Text style={styles.fundingCostLabel}>Processing fee</Text>
                <Text style={styles.fundingCostValue}>₦{processingFee.toLocaleString('en-NG')}</Text>
              </View>
              <View style={[styles.fundingCostRow, styles.fundingTotalRow]}>
                <Text style={styles.fundingTotalLabel}>Total to pay</Text>
                <Text style={styles.fundingTotalValue}>₦{totalAmount.toLocaleString('en-NG')}</Text>
              </View>
            </View>
          ) : null}
          {error ? (
            <View style={styles.errorBanner} accessibilityRole="alert">
              <Feather name="alert-circle" size={17} color="#B42318" />
              <Text style={styles.error}>{error}</Text>
            </View>
          ) : null}
          <TouchableOpacity
            style={[styles.primaryButton, loading && styles.primaryButtonLoading]}
            onPress={() => { void startFunding(); }}
            disabled={loading}
            accessibilityRole="button"
          >
            {loading
              ? <ActivityIndicator color="#FFFFFF" />
              : <>
                <Text style={styles.primaryText}>Continue to Paystack</Text>
                <Feather name="arrow-up-right" size={18} color="#FFFFFF" />
              </>}
          </TouchableOpacity>
          <View style={styles.checkoutHint}>
            <Feather name="lock" size={13} color="#557365" />
            <Text style={styles.checkoutHintText}>You’ll complete payment on Paystack’s checkout page.</Text>
          </View>
          {reference && resultStatus === 'pending' ? (
            <View style={styles.pendingBanner}>
              <Feather name="clock" size={16} color="#9A6700" />
              <Text style={styles.pendingText}>Payment confirmation is pending. Reference: {reference}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.trustCard}>
          <View style={styles.trustIcon}>
            <Feather name="shield" size={19} color="#087A4C" />
          </View>
          <View style={styles.trustCopy}>
            <Text style={styles.trustTitle}>A clear, verified payment flow</Text>
            <Text style={styles.trustText}>Cardzip checks the payment with the server before adding funds to your wallet.</Text>
          </View>
          <Feather name="check-circle" size={17} color="#087A4C" />
        </View>
      </KeyboardAwareScrollView>
      <Modal
        visible={Boolean(resultStatus)}
        transparent
        animationType="fade"
        onRequestClose={() => {
          const wasSuccessful = resultStatus === 'success';
          setResultStatus(null);
          if (wasSuccessful) router.back();
        }}
      >
        <View style={styles.successBackdrop}>
          <View style={styles.successCard}>
            <View style={[styles.successIcon, resultStatus !== 'success' && styles.resultIconNonSuccess]}>
              <Feather name={resultStatus === 'success' ? 'check' : resultStatus === 'pending' ? 'clock' : 'x'} size={27} color="#FFFFFF" />
            </View>
            <Text style={styles.successTitle}>{resultStatus === 'success' ? 'Payment successful' : resultStatus === 'pending' ? 'Payment processing' : 'Payment not completed'}</Text>
            {resultStatus === 'success' ? <Text style={styles.successAmount}>₦{successfulAmount.toLocaleString('en-NG')}</Text> : null}
            <Text style={styles.successMessage}>{resultMessage}</Text>
            {resultStatus === 'pending' && reference ? <Text style={styles.pendingReference}>Reference: {reference}</Text> : null}
            <TouchableOpacity style={styles.successButton} onPress={() => {
              const wasSuccessful = resultStatus === 'success';
              setResultStatus(null);
              if (wasSuccessful) router.back();
            }} activeOpacity={0.85}>
              <Text style={styles.successButtonText}>{resultStatus === 'success' ? 'Done' : 'Close'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F3F7F4' },
  container: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 36, flexGrow: 1 },
  header: { minHeight: 42, position: 'relative', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  backButton: { position: 'absolute', left: 0, width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E4EBE6' },
  title: { color: '#12201B', fontSize: 18, fontWeight: '800' },
  intro: { paddingHorizontal: 4, paddingBottom: 20 },
  introIcon: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: '#DFF3E8', marginBottom: 14 },
  eyebrow: { color: '#087A4C', fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  introTitle: { color: '#12201B', fontSize: 25, fontWeight: '800', letterSpacing: -0.5, marginTop: 5 },
  introText: { color: '#66736D', fontSize: 13, lineHeight: 19, marginTop: 6, maxWidth: 330 },
  card: { padding: 18, borderRadius: 20, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5ECE7', gap: 13, shadowColor: '#173B2A', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.05, shadowRadius: 14, elevation: 2 },
  cardHeadingRow: { flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: 2 },
  cardHeadingIcon: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: '#E9F6EE' },
  cardHeadingCopy: { flex: 1, gap: 3 },
  heading: { color: '#12201B', fontSize: 16, fontWeight: '800' },
  note: { color: '#66736D', fontSize: 12, lineHeight: 17 },
  label: { color: '#52635A', fontSize: 10, fontWeight: '800', letterSpacing: 0.9, marginTop: 5 },
  amountField: { minHeight: 60, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', borderRadius: 14, backgroundColor: '#FAFCFA', borderWidth: 1, borderColor: '#DCE7DF' },
  currencyPrefix: { color: '#12201B', fontSize: 22, fontWeight: '700', marginRight: 9 },
  amountInput: { flex: 1, minHeight: 56, paddingVertical: 0, color: '#12201B', fontSize: 23, fontWeight: '700' },
  currencySuffix: { color: '#7A8980', fontSize: 10, fontWeight: '800', letterSpacing: 0.7, marginLeft: 8 },
  amountHint: { color: '#718078', fontSize: 11, marginTop: -7 },
  fundingCosts: { gap: 12, padding: 15, borderRadius: 14, backgroundColor: '#F5F9F6', borderWidth: 1, borderColor: '#E6EEE8' },
  fundingCostRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  fundingCostLabel: { flex: 1, color: '#66736D', fontSize: 12, fontFamily: 'Poppins' },
  fundingCostValue: { color: '#12201B', fontSize: 12, fontWeight: '600', fontFamily: 'Poppins' },
  fundingTotalRow: { paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#D5DDD8' },
  fundingTotalLabel: { color: '#12201B', fontSize: 13, fontWeight: '800', fontFamily: 'Poppins' },
  fundingTotalValue: { color: '#047857', fontSize: 16, fontWeight: '900', fontFamily: 'Poppins' },
  errorBanner: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, padding: 12, borderRadius: 12, backgroundColor: '#FFF4F2', borderWidth: 1, borderColor: '#F6D8D3' },
  error: { flex: 1, color: '#B42318', fontSize: 12, lineHeight: 18 },
  primaryButton: { minHeight: 54, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, borderRadius: 14, backgroundColor: '#087A4C', shadowColor: '#087A4C', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.18, shadowRadius: 8, elevation: 3 },
  primaryButtonLoading: { opacity: 0.78 },
  primaryText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  checkoutHint: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 7, paddingTop: 1 },
  checkoutHintText: { color: '#557365', fontSize: 11, lineHeight: 16, textAlign: 'center' },
  pendingBanner: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, padding: 12, borderRadius: 12, backgroundColor: '#FFF8E8', borderWidth: 1, borderColor: '#F0E2BE' },
  pendingText: { flex: 1, color: '#795B19', fontSize: 11, lineHeight: 16 },
  trustCard: { flexDirection: 'row', alignItems: 'center', gap: 11, marginTop: 14, padding: 15, borderRadius: 16, backgroundColor: '#E9F5ED', borderWidth: 1, borderColor: '#D9EDE0' },
  trustIcon: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: '#FFFFFF' },
  trustCopy: { flex: 1, gap: 3 },
  trustTitle: { color: '#173B2A', fontSize: 12, fontWeight: '800' },
  trustText: { color: '#587063', fontSize: 11, lineHeight: 16 },
  successBackdrop: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 22, backgroundColor: 'rgba(8, 15, 13, 0.62)' },
  successCard: { width: '100%', maxWidth: 380, alignItems: 'center', padding: 24, borderRadius: 20, backgroundColor: '#FFFFFF' },
  successIcon: { width: 58, height: 58, alignItems: 'center', justifyContent: 'center', borderRadius: 29, backgroundColor: '#059669' },
  resultIconNonSuccess: { backgroundColor: '#B45309' },
  successTitle: { color: '#12201B', fontSize: 20, fontWeight: '800', marginTop: 16 },
  successAmount: { color: '#047857', fontSize: 26, fontWeight: '900', marginTop: 8 },
  successMessage: { color: '#66736D', fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 8 },
  pendingReference: { color: '#64746C', fontSize: 11, marginTop: 10 },
  successButton: { minHeight: 46, width: '100%', alignItems: 'center', justifyContent: 'center', borderRadius: 11, backgroundColor: '#00B856', marginTop: 20 },
  successButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
});

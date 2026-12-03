import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Image, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Linking from 'expo-linking';
import { useRouter } from 'expo-router';
import { fetchAdPlacementsApi, AdPlacement, createAdCampaignApi, createPushAdCampaignApi, fetchMyAdCampaignsApi, fetchMyPushAdCampaignsApi, fetchPushAdPricingApi, PushAdCampaign, uploadAdCreativeApi, payBannerAdWithWalletApi, payPushAdWithWalletApi } from '../../../services/api/advertisementApi';
import { initializeBannerAdPaymentApi, initializePushAdPaymentApi, verifyBannerAdPaymentApi, verifyPushAdPaymentApi } from '../../../services/api/paymentApi';
import { isDefinitivePaystackFailure, openPaystackCheckout, verifyPaystackUntilSettled } from '../../../services/api/paystackFlow';
import { useAppSelector } from '../../../store';
import { formatNaira } from '../../../utils/currency';
import PaymentOptionsSheet from '../../../components/PaymentOptionsSheet';
import { fetchWalletBalanceApi } from '../../../services/api/walletApi';

const callbackUrl = process.env.EXPO_PUBLIC_PAYSTACK_CALLBACK_URL?.trim();

const formatDateInput = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const pushTimeOptions = Array.from({ length: 48 }, (_, index) => {
  const hour = String(Math.floor(index / 2)).padStart(2, '0');
  return `${hour}:${index % 2 ? '30' : '00'}`;
});

export default function AdvertiseScreen() {
  const router = useRouter();
  const { token } = useAppSelector((state) => state.auth);
  const [placements, setPlacements] = useState<AdPlacement[]>([]);
  const [campaigns, setCampaigns] = useState<Awaited<ReturnType<typeof fetchMyAdCampaignsApi>>>([]);
  const [pushCampaigns, setPushCampaigns] = useState<PushAdCampaign[]>([]);
  const [pushAdFee, setPushAdFee] = useState(0);
  const [campaignMode, setCampaignMode] = useState<'banner' | 'push'>('banner');
  const [pushTitle, setPushTitle] = useState('');
  const [pushBody, setPushBody] = useState('');
  const [pushDestinationUrl, setPushDestinationUrl] = useState('');
  const [pushRequestedDate, setPushRequestedDate] = useState('');
  const [pushRequestedTime, setPushRequestedTime] = useState('');
  const [calendarMonth, setCalendarMonth] = useState(() => new Date());
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [timePickerOpen, setTimePickerOpen] = useState(false);
  const [paymentTarget, setPaymentTarget] = useState<'banner' | 'push' | null>(null);
  const [walletBalance, setWalletBalance] = useState(0);
  const [walletAvailable, setWalletAvailable] = useState(false);
  const [pendingBannerCampaignId, setPendingBannerCampaignId] = useState('');
  const [pendingPushCampaignId, setPendingPushCampaignId] = useState('');
  const [selectedKey, setSelectedKey] = useState('');
  const [months, setMonths] = useState<1 | 12>(1);
  const [title, setTitle] = useState('');
  const [copy, setCopy] = useState('');
  const [destinationUrl, setDestinationUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const placement = placements.find((item) => item.key === selectedKey);
  const price = useMemo(() => Number(placement?.durationPrices.find((item) => item.months === months)?.price || 0), [months, placement]);
  const calendarDays = useMemo(() => {
    const firstDay = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1).getDay();
    const count = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
    return [...Array(firstDay).fill(null), ...Array.from({ length: count }, (_, index) => index + 1)];
  }, [calendarMonth]);
  const todayString = formatDateInput(new Date());

  useEffect(() => {
    if (!token) return undefined;
    let active = true;
    Promise.all([fetchAdPlacementsApi(), fetchMyAdCampaignsApi(token), fetchPushAdPricingApi(), fetchMyPushAdCampaignsApi(token)])
      .then(([available, existing, pricing, pushCampaignList]) => {
        if (!active) return;
        const appPlacements = available.filter((item) => item.platform === 'app');
        setPlacements(appPlacements);
        setSelectedKey(appPlacements[0]?.key || '');
        setCampaigns(existing);
        setPushAdFee(Number(pricing.fee) || 0);
        setPushCampaigns(pushCampaignList);
      })
      .catch((requestError: unknown) => setError(requestError instanceof Error ? requestError.message : 'Could not load advertising options.'))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [token]);

  useEffect(() => {
    if (!token) return undefined;
    let active = true;
    fetchWalletBalanceApi(token)
      .then((wallet) => {
        if (!active) return;
        setWalletBalance(Number(wallet.balance) || 0);
        setWalletAvailable(true);
      })
      .catch((walletError: unknown) => {
        if (active) setError(walletError instanceof Error ? walletError.message : 'Could not load your wallet balance.');
      });
    return () => { active = false; };
  }, [token]);

  const chooseImage = async () => {
    if (!token) {
      setError('Sign in to upload a campaign banner.');
      return;
    }
    setError('');
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.85,
    });
    if (result.canceled) return;
    const asset = result.assets[0];
    const mimeType = asset.mimeType || 'image/jpeg';
    setSubmitting(true);
    try {
      const upload = await uploadAdCreativeApi(token, asset.uri, asset.fileName || `banner.${mimeType.split('/')[1]}`, mimeType);
      setImageUrl(upload.url);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Could not upload the banner image.');
    } finally {
      setSubmitting(false);
    }
  };

  const submitCampaign = async (method: 'wallet' | 'paystack') => {
    if (!token || !placement || !imageUrl || submitting) return;
    setSubmitting(true);
    setError('');
    setNotice('');
    try {
      let campaignId = pendingBannerCampaignId;
      if (!campaignId) {
        const reservation = await createAdCampaignApi(token, { placementKey: placement.key, months, title, copy, imageUrl, destinationUrl });
        campaignId = reservation.campaignId;
        setPendingBannerCampaignId(campaignId);
      }
      if (method === 'wallet') {
        const result = await payBannerAdWithWalletApi(token, campaignId);
        setCampaigns((current) => [result.campaign, ...current.filter((item) => item._id !== result.campaign._id)]);
        setWalletBalance(result.balance);
        setPendingBannerCampaignId('');
        setTitle('');
        setCopy('');
        setDestinationUrl('');
        setImageUrl('');
        setNotice('Payment complete. Your banner campaign is waiting for Cardzip review.');
        return;
      }
      const returnUrl = callbackUrl || Linking.createURL('payment/callback', { scheme: 'cardzip' });
      const payment = await initializeBannerAdPaymentApi(token, campaignId, returnUrl);
      await openPaystackCheckout(payment.authorizationUrl, returnUrl);
      const verification = await verifyPaystackUntilSettled({
        verify: () => verifyBannerAdPaymentApi(token, payment.reference),
        getStatus: (result) => result.status === 'completed' && result.campaign ? 'completed' : 'pending',
        failureMessage: 'Paystack did not complete this campaign payment.',
        pendingMessage: 'Campaign payment is still being confirmed. Verify again from your campaigns shortly.',
      });
      setCampaigns((current) => [verification.campaign, ...current]);
      setTitle('');
      setCopy('');
      setDestinationUrl('');
      setImageUrl('');
      setPendingBannerCampaignId('');
      setNotice('Payment confirmed. Your campaign is reserved and awaiting creative review.');
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Could not complete this campaign payment.');
      if (isDefinitivePaystackFailure(submitError)) {
        try { setCampaigns(await fetchMyAdCampaignsApi(token)); } catch (refreshError) { console.error('Could not refresh ad campaigns:', refreshError); }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const submitPushCampaign = async (method: 'wallet' | 'paystack') => {
    if (!token || submitting) return;
    const requestedSendAt = new Date(`${pushRequestedDate}T${pushRequestedTime}:00`);
    if (!Number.isFinite(requestedSendAt.getTime()) || requestedSendAt <= new Date()) {
      setError('Enter a valid future requested date and time.');
      return;
    }
    setSubmitting(true);
    setError('');
    setNotice('');
    try {
      let campaignId = pendingPushCampaignId;
      if (!campaignId) {
        const request = await createPushAdCampaignApi(token, {
          title: pushTitle,
          body: pushBody,
          destinationUrl: pushDestinationUrl,
          requestedSendAt: requestedSendAt.toISOString(),
        });
        campaignId = request.campaignId;
        setPendingPushCampaignId(campaignId);
      }
      if (method === 'wallet') {
        const result = await payPushAdWithWalletApi(token, campaignId);
        setPushCampaigns((current) => [result.campaign, ...current.filter((item) => item._id !== result.campaign._id)]);
        setWalletBalance(result.balance);
        setPendingPushCampaignId('');
        setPushTitle('');
        setPushBody('');
        setPushDestinationUrl('');
        setPushRequestedDate('');
        setPushRequestedTime('');
        setNotice('Payment complete. Your push notification request is waiting for Cardzip review.');
        return;
      }
      const returnUrl = callbackUrl || Linking.createURL('payment/callback', { scheme: 'cardzip' });
      const payment = await initializePushAdPaymentApi(token, campaignId, returnUrl);
      await openPaystackCheckout(payment.authorizationUrl, returnUrl);
      await verifyPaystackUntilSettled({
        verify: () => verifyPushAdPaymentApi(token, payment.reference),
        getStatus: (result) => result.status === 'completed' && result.pushAdCampaign ? 'completed' : 'pending',
        failureMessage: 'Paystack did not complete this push advertisement payment.',
        pendingMessage: 'Payment is still being confirmed. Check your push advertisements shortly.',
      });
      setPushCampaigns(await fetchMyPushAdCampaignsApi(token));
      setPushTitle('');
      setPushBody('');
      setPushDestinationUrl('');
      setPushRequestedDate('');
      setPushRequestedTime('');
      setPendingPushCampaignId('');
      setNotice('Payment confirmed. Your push notification request is waiting for Cardzip review.');
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Could not complete this push advertisement payment.');
      if (isDefinitivePaystackFailure(submitError)) {
        try { setPushCampaigns(await fetchMyPushAdCampaignsApi(token)); } catch (refreshError) { console.error('Could not refresh push ad campaigns:', refreshError); }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <TouchableOpacity style={styles.back} onPress={() => router.back()}><Feather name="arrow-left" size={16} color="#52665A" /><Text style={styles.backText}>Back to market</Text></TouchableOpacity>
        <View style={styles.heading}><Text style={styles.eyebrow}>CARDZIP MOBILE ADVERTISING</Text><Text style={styles.title}>Promote your business</Text><Text style={styles.subtitle}>Choose an app placement, pay securely with your Cardzip wallet or Paystack, and get reviewed before your banner goes live.</Text></View>
        {loading && token ? <ActivityIndicator color="#087A4C" /> : (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Create a campaign</Text>
            <View style={styles.modeRow}>
              <TouchableOpacity style={[styles.modeButton, campaignMode === 'banner' && styles.modeButtonSelected]} onPress={() => setCampaignMode('banner')}><Text style={styles.modeButtonText}>Banner ad</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.modeButton, campaignMode === 'push' && styles.modeButtonSelected]} onPress={() => setCampaignMode('push')}><Text style={styles.modeButtonText}>One-time push</Text></TouchableOpacity>
            </View>
            {campaignMode === 'banner' ? <>
            <Text style={styles.label}>App placement</Text>
            {placements.map((item) => <TouchableOpacity key={item.key} style={[styles.option, selectedKey === item.key && styles.optionSelected]} onPress={() => { setSelectedKey(item.key); setMonths(1); }}><Text style={styles.optionTitle}>{item.name}</Text><Text style={styles.optionHint}>{item.location}</Text><Text style={styles.placementStatus}>{item.active ? 'Placement open' : 'Setup in progress'}</Text></TouchableOpacity>)}
            {placement && <Text style={styles.nextDate}>Next available start: {new Date(placement.nextAvailableAt).toLocaleDateString()}</Text>}
            <Text style={styles.label}>Campaign duration</Text>
            <View style={styles.durationRow}>{([1, 12] as const).map((value) => {
              const durationPrice = placement?.durationPrices.find((item) => item.months === value)?.price;
              return <TouchableOpacity key={value} onPress={() => setMonths(value)} style={[styles.duration, months === value && styles.optionSelected]}><Text style={styles.optionTitle}>{value} {value === 1 ? 'month' : 'months'}</Text><Text style={styles.optionHint}>{durationPrice ? formatNaira(durationPrice) : 'Price being set'}</Text></TouchableOpacity>;
            })}</View>
            {placement && (!placement.active || price < 1) ? <Text style={styles.setupNote}>This location is visible so you can plan your campaign. Cardzip is setting up the placement and pricing before checkout opens.</Text> : null}
            <Text style={styles.label}>Headline</Text><TextInput style={styles.input} value={title} onChangeText={setTitle} maxLength={90} placeholder="A short, memorable headline" />
            <Text style={styles.label}>Description</Text><TextInput style={[styles.input, styles.multiline]} value={copy} onChangeText={setCopy} maxLength={220} multiline placeholder="Tell customers why they should take a look." />
            <Text style={styles.label}>Destination link (optional)</Text><TextInput style={styles.input} value={destinationUrl} onChangeText={setDestinationUrl} autoCapitalize="none" keyboardType="url" placeholder="https://your-business.com" />
            <TouchableOpacity style={styles.uploadButton} disabled={submitting} onPress={() => void chooseImage()}><Feather name="image" size={17} color="#087A4C" /><Text style={styles.uploadText}>{imageUrl ? 'Change banner image' : 'Choose banner image'}</Text></TouchableOpacity>
            {imageUrl && <Image source={{ uri: imageUrl }} style={styles.preview} resizeMode="cover" />}
            {price > 0 && <View style={styles.total}><Text style={styles.totalLabel}>Total campaign cost</Text><Text style={styles.totalPrice}>{formatNaira(price)}</Text></View>}
            {!token || error ? <Text accessibilityRole="alert" style={styles.error}>{token ? error : 'Sign in to create and manage advertising campaigns.'}</Text> : null}
            {notice ? <Text style={styles.success}>{notice}</Text> : null}
            <TouchableOpacity style={[styles.submitButton, (!placement?.active || !price || !imageUrl || title.trim().length < 3 || copy.trim().length < 8 || submitting) && styles.disabled]} disabled={!placement?.active || !price || !imageUrl || title.trim().length < 3 || copy.trim().length < 8 || submitting} onPress={() => setPaymentTarget('banner')}>
              {submitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitText}>Choose payment method</Text>}
            </TouchableOpacity>
            </> : <>
              <Text style={styles.label}>Notification title</Text>
              <TextInput style={styles.input} value={pushTitle} onChangeText={setPushTitle} maxLength={80} placeholder="A short headline" />
              <Text style={styles.label}>Notification message</Text>
              <TextInput style={[styles.input, styles.multiline]} value={pushBody} onChangeText={setPushBody} maxLength={500} multiline placeholder="Write the message Cardzip users will receive." />
              <Text style={styles.label}>Destination link (optional)</Text>
              <TextInput style={styles.input} value={pushDestinationUrl} onChangeText={setPushDestinationUrl} autoCapitalize="none" keyboardType="url" placeholder="https://your-business.com" />
              <Text style={styles.label}>Requested send date and time</Text>
              <View style={styles.dateTimeRow}>
                <TouchableOpacity style={styles.dateTimeButton} onPress={() => { setCalendarMonth(pushRequestedDate ? new Date(`${pushRequestedDate}T12:00:00`) : new Date()); setDatePickerOpen(true); }}>
                  <Feather name="calendar" size={15} color="#087A4C" />
                  <Text style={styles.dateTimeButtonText}>{pushRequestedDate ? new Date(`${pushRequestedDate}T12:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : 'Choose date'}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.dateTimeButton} onPress={() => setTimePickerOpen(true)}>
                  <Feather name="clock" size={15} color="#087A4C" />
                  <Text style={styles.dateTimeButtonText}>{pushRequestedTime || 'Choose time'}</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.setupNote}>Cardzip reviews your paid request and sets the final send time. Delivery is to all users with valid push devices; aggregate results appear below.</Text>
              {pushAdFee > 0
                ? <View style={styles.total}><Text style={styles.totalLabel}>One-time fee</Text><Text style={styles.totalPrice}>{formatNaira(pushAdFee)}</Text></View>
                : <Text style={styles.setupNote}>One-time push advertising is temporarily unavailable while Cardzip configures its fee.</Text>}
              {!token || error ? <Text accessibilityRole="alert" style={styles.error}>{token ? error : 'Sign in to create and manage advertising campaigns.'}</Text> : null}
              {notice ? <Text style={styles.success}>{notice}</Text> : null}
              <TouchableOpacity style={[styles.submitButton, (pushAdFee < 1 || pushTitle.trim().length < 3 || pushBody.trim().length < 8 || !pushRequestedDate || !pushRequestedTime || submitting) && styles.disabled]} disabled={pushAdFee < 1 || pushTitle.trim().length < 3 || pushBody.trim().length < 8 || !pushRequestedDate || !pushRequestedTime || submitting} onPress={() => setPaymentTarget('push')}>
                {submitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitText}>Choose payment method</Text>}
              </TouchableOpacity>
            </>}
          </View>
        )}
        <View style={styles.campaigns}>
          <Text style={styles.sectionTitle}>Your campaigns</Text>
          {campaigns.map((campaign) => {
            const displayStatus = campaign.displayStatus || campaign.status.replaceAll('_', ' ');
            return <View key={campaign._id} style={styles.campaignCard}>
              {campaign.imageUrl ? <Image source={{ uri: campaign.imageUrl }} style={styles.campaignImage} /> : null}
              <View style={styles.campaignCopy}>
                <Text style={styles.campaignTitle}>{campaign.title}</Text>
                <Text style={styles.optionHint}>{campaign.placementName} · {campaign.months} month(s)</Text>
                <Text style={[styles.status, displayStatus === 'expired' && styles.expiredStatus]}>{displayStatus === 'expired' ? 'Expired' : displayStatus}</Text>
                <Text style={styles.optionHint}>Scheduled {new Date(campaign.startAt).toLocaleDateString()} – {new Date(campaign.endAt).toLocaleDateString()}</Text>
                <Text style={styles.analyticsLabel}>ANALYTICS</Text>
                <Text style={styles.performanceMetrics}>{campaign.impressions ?? 0} unique impressions  ·  {campaign.clicks ?? 0} unique clicks  ·  {campaign.clickThroughRate ?? 0}% CTR</Text>
                {campaign.status === 'rejected' ? <Text style={campaign.refundStatus === 'failed' ? styles.error : styles.optionHint}>
                  {campaign.refundStatus === 'completed'
                    ? 'Refund completed.'
                    : campaign.refundStatus === 'pending'
                      ? 'Refund requested and processing.'
                      : campaign.refundStatus === 'failed'
                        ? `Refund needs attention: ${campaign.refundFailureReason || 'Contact Cardzip support.'}`
                        : 'Refund status unavailable. Contact Cardzip support.'}
                  {campaign.refundReference ? ` Reference: ${campaign.refundReference}` : ''}
                </Text> : null}
              </View>
            </View>;
          })}
          {campaigns.length === 0 && (!loading || !token) ? <Text style={styles.optionHint}>Your booked campaigns will appear here.</Text> : null}
        </View>
        <View style={styles.campaigns}>
          <Text style={styles.sectionTitle}>Your one-time push advertisements</Text>
          {pushCampaigns.map((campaign) => (
            <View key={campaign._id} style={styles.pushCampaignCard}>
              <Text style={styles.campaignTitle}>{campaign.title}</Text>
              <Text style={styles.optionHint}>{campaign.body}</Text>
              <Text style={styles.status}>{campaign.status.replaceAll('_', ' ')}</Text>
              <Text style={styles.optionHint}>Requested {new Date(campaign.requestedSendAt).toLocaleString()} · {formatNaira(campaign.amount)}</Text>
              {campaign.scheduledAt ? <Text style={styles.optionHint}>Scheduled {new Date(campaign.scheduledAt).toLocaleString()}</Text> : null}
              {campaign.sentAt ? <Text style={styles.performanceMetrics}>{campaign.accepted || 0} accepted by Expo · {campaign.failed || 0} failed · {campaign.devices || 0} unique devices</Text> : null}
              {campaign.reviewNote ? <Text style={styles.error}>{campaign.reviewNote}</Text> : null}
              {campaign.status === 'rejected' ? <Text style={campaign.refundStatus === 'failed' ? styles.error : styles.optionHint}>
                {campaign.refundStatus === 'completed'
                  ? 'Refund completed.'
                  : campaign.refundStatus === 'pending'
                    ? 'Refund requested and processing.'
                    : campaign.refundStatus === 'failed'
                      ? `Refund needs attention: ${campaign.refundFailureReason || 'Contact Cardzip support.'}`
                      : 'Refund status unavailable. Contact Cardzip support.'}
                {campaign.refundReference ? ` Reference: ${campaign.refundReference}` : ''}
              </Text> : null}
            </View>
          ))}
          {pushCampaigns.length === 0 && (!loading || !token) ? <Text style={styles.optionHint}>Paid requests, review decisions, schedules and delivery totals will appear here.</Text> : null}
        </View>
      </ScrollView>
      <PaymentOptionsSheet
        visible={paymentTarget !== null}
        amount={paymentTarget === 'push' ? pushAdFee : price}
        walletBalance={walletBalance}
        walletEnabled={walletAvailable}
        providerLabel="Pay with Paystack"
        onClose={() => setPaymentTarget(null)}
        onRefreshWallet={() => {
          if (!token) return;
          void fetchWalletBalanceApi(token).then((wallet) => {
            setWalletBalance(Number(wallet.balance) || 0);
            setWalletAvailable(true);
          }).catch((walletError: unknown) => {
            const message = walletError instanceof Error ? walletError.message : 'Could not refresh your wallet balance.';
            setError(message);
            Alert.alert('Wallet balance unavailable', message);
          });
        }}
        onPayFromWallet={paymentTarget ? () => {
          const target = paymentTarget;
          setPaymentTarget(null);
          void (target === 'banner' ? submitCampaign('wallet') : submitPushCampaign('wallet'));
        } : undefined}
        onContinueWithProvider={paymentTarget ? () => {
          const target = paymentTarget;
          setPaymentTarget(null);
          void (target === 'banner' ? submitCampaign('paystack') : submitPushCampaign('paystack'));
        } : undefined}
      />
      <Modal visible={datePickerOpen} transparent animationType="fade" onRequestClose={() => setDatePickerOpen(false)}>
        <Pressable style={styles.pickerBackdrop} onPress={() => setDatePickerOpen(false)}>
          <Pressable style={styles.pickerModal} onPress={(event) => event.stopPropagation()}>
            <View style={styles.pickerHeader}>
              <Text style={styles.pickerTitle}>Choose send date</Text>
              <TouchableOpacity onPress={() => setDatePickerOpen(false)} accessibilityLabel="Close calendar"><Feather name="x" size={20} color="#52665A" /></TouchableOpacity>
            </View>
            <View style={styles.calendarNavigation}>
              <TouchableOpacity style={styles.monthArrow} onPress={() => setCalendarMonth((month) => new Date(month.getFullYear(), month.getMonth() - 1, 1))}><Feather name="chevron-left" size={18} color="#193A29" /></TouchableOpacity>
              <Text style={styles.calendarMonth}>{calendarMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</Text>
              <TouchableOpacity style={styles.monthArrow} onPress={() => setCalendarMonth((month) => new Date(month.getFullYear(), month.getMonth() + 1, 1))}><Feather name="chevron-right" size={18} color="#193A29" /></TouchableOpacity>
            </View>
            <View style={styles.calendarGrid}>
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => <Text key={`${day}-${index}`} style={styles.weekday}>{day}</Text>)}
              {calendarDays.map((day, index) => {
                if (!day) return <View key={`blank-${index}`} style={styles.calendarCell} />;
                const date = formatDateInput(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), day));
                const isPast = date < todayString;
                const selected = date === pushRequestedDate;
                return <TouchableOpacity key={date} style={[styles.calendarCell, selected && styles.calendarSelected]} disabled={isPast} onPress={() => { setPushRequestedDate(date); setDatePickerOpen(false); }}>
                  <Text style={[styles.calendarDay, isPast && styles.calendarDisabled, selected && styles.calendarSelectedText]}>{day}</Text>
                </TouchableOpacity>;
              })}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
      <Modal visible={timePickerOpen} transparent animationType="slide" onRequestClose={() => setTimePickerOpen(false)}>
        <Pressable style={styles.pickerBackdrop} onPress={() => setTimePickerOpen(false)}>
          <Pressable style={styles.timePickerModal} onPress={(event) => event.stopPropagation()}>
            <View style={styles.pickerHeader}>
              <Text style={styles.pickerTitle}>Choose send time</Text>
              <TouchableOpacity onPress={() => setTimePickerOpen(false)} accessibilityLabel="Close time picker"><Feather name="x" size={20} color="#52665A" /></TouchableOpacity>
            </View>
            <ScrollView style={styles.timeOptions} contentContainerStyle={styles.timeOptionsContent}>
              {pushTimeOptions.map((time) => <TouchableOpacity key={time} style={[styles.timeOption, pushRequestedTime === time && styles.timeOptionSelected]} onPress={() => { setPushRequestedTime(time); setTimePickerOpen(false); }}>
                <Text style={[styles.timeOptionText, pushRequestedTime === time && styles.timeOptionTextSelected]}>{new Date(`2000-01-01T${time}`).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}</Text>
              </TouchableOpacity>)}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F6FAF7' },
  container: { padding: 18, paddingBottom: 45, gap: 16 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingVertical: 6 },
  backText: { color: '#52665A', fontSize: 12, fontWeight: '700' },
  heading: { gap: 7, marginBottom: 3 },
  eyebrow: { color: '#087A4C', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  title: { color: '#14251B', fontSize: 27, fontWeight: '800' },
  subtitle: { color: '#68766D', fontSize: 12, lineHeight: 18 },
  card: { gap: 11, padding: 16, borderRadius: 15, borderWidth: 1, borderColor: '#E1E9E3', backgroundColor: '#FFF' },
  modeRow: { flexDirection: 'row', gap: 8 },
  modeButton: { flex: 1, minHeight: 38, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#E0E8E2', borderRadius: 9, backgroundColor: '#FFF' },
  modeButtonSelected: { borderColor: '#07804E', backgroundColor: '#F1FAF4' },
  modeButtonText: { color: '#35493C', fontSize: 10, fontWeight: '800' },
  sectionTitle: { color: '#1C3024', fontSize: 16, fontWeight: '800' },
  label: { marginTop: 3, color: '#35493C', fontSize: 11, fontWeight: '800' },
  option: { padding: 11, borderWidth: 1, borderColor: '#E0E8E2', borderRadius: 10 },
  optionSelected: { borderColor: '#07804E', backgroundColor: '#F1FAF4' },
  optionTitle: { color: '#213328', fontSize: 12, fontWeight: '800' },
  optionHint: { marginTop: 4, color: '#6D7A71', fontSize: 10, lineHeight: 15 },
  placementStatus: { marginTop: 6, color: '#087A4C', fontSize: 9, fontWeight: '800' },
  setupNote: { padding: 10, borderRadius: 8, backgroundColor: '#FFF8E8', color: '#8A671B', fontSize: 10, lineHeight: 15 },
  nextDate: { color: '#087A4C', fontSize: 10, fontWeight: '700' },
  durationRow: { flexDirection: 'row', gap: 8 },
  duration: { flex: 1, padding: 11, borderWidth: 1, borderColor: '#E0E8E2', borderRadius: 10 },
  input: { minHeight: 42, paddingHorizontal: 11, paddingVertical: 9, borderWidth: 1, borderColor: '#DBE5DE', borderRadius: 9, color: '#18281E', fontSize: 12 },
  multiline: { minHeight: 84, textAlignVertical: 'top' },
  uploadButton: { minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderWidth: 1, borderColor: '#CFE2D6', borderRadius: 9, backgroundColor: '#F1FAF4' },
  uploadText: { color: '#087A4C', fontSize: 11, fontWeight: '800' },
  preview: { width: '100%', height: 165, borderRadius: 10 },
  total: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderRadius: 9, backgroundColor: '#F3F8F4' },
  totalLabel: { color: '#617067', fontSize: 11 },
  totalPrice: { color: '#087A4C', fontSize: 17, fontWeight: '800' },
  dateTimeRow: { flexDirection: 'row', gap: 8 },
  dateTimeButton: { flex: 1, minHeight: 42, flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 10, borderWidth: 1, borderColor: '#DBE5DE', borderRadius: 9, backgroundColor: '#FFF' },
  dateTimeButtonText: { color: '#35493C', fontSize: 11, fontWeight: '600' },
  success: { padding: 10, borderRadius: 8, backgroundColor: '#EAF7EE', color: '#087A4C', fontSize: 10, lineHeight: 15 },
  pickerBackdrop: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: 'rgba(2, 6, 23, 0.52)' },
  pickerModal: { padding: 16, borderRadius: 16, backgroundColor: '#FFF' },
  pickerHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 },
  pickerTitle: { color: '#193A29', fontSize: 15, fontWeight: '800' },
  calendarNavigation: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  monthArrow: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center', borderRadius: 8, backgroundColor: '#F1FAF4' },
  calendarMonth: { color: '#193A29', fontSize: 13, fontWeight: '800' },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  weekday: { width: '14.285%', height: 34, textAlign: 'center', textAlignVertical: 'center', color: '#829087', fontSize: 10, fontWeight: '800' },
  calendarCell: { width: '14.285%', height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 8 },
  calendarDay: { color: '#35493C', fontSize: 11, fontWeight: '600' },
  calendarDisabled: { color: '#C2CBC5' },
  calendarSelected: { backgroundColor: '#087A4C' },
  calendarSelectedText: { color: '#FFF', fontWeight: '800' },
  timePickerModal: { maxHeight: '75%', padding: 16, borderTopLeftRadius: 18, borderTopRightRadius: 18, backgroundColor: '#FFF' },
  timeOptions: { maxHeight: 360 },
  timeOptionsContent: { gap: 6, paddingBottom: 8 },
  timeOption: { minHeight: 40, justifyContent: 'center', paddingHorizontal: 12, borderWidth: 1, borderColor: '#E0E8E2', borderRadius: 8 },
  timeOptionSelected: { borderColor: '#07804E', backgroundColor: '#F1FAF4' },
  timeOptionText: { color: '#35493C', fontSize: 12 },
  timeOptionTextSelected: { color: '#087A4C', fontWeight: '800' },
  submitButton: { minHeight: 45, alignItems: 'center', justifyContent: 'center', borderRadius: 9, backgroundColor: '#087A4C' },
  disabled: { opacity: 0.5 },
  submitText: { color: '#FFF', fontSize: 12, fontWeight: '800' },
  error: { color: '#B42318', fontSize: 11, lineHeight: 16 },
  campaigns: { gap: 11, padding: 16, borderRadius: 15, borderWidth: 1, borderColor: '#E1E9E3', backgroundColor: '#FFF' },
  campaignCard: { flexDirection: 'row', gap: 10, padding: 10, borderWidth: 1, borderColor: '#E8EEE9', borderRadius: 10 },
  pushCampaignCard: { gap: 5, padding: 11, borderWidth: 1, borderColor: '#E8EEE9', borderRadius: 10 },
  campaignImage: { width: 65, height: 65, borderRadius: 7 },
  campaignCopy: { flex: 1, gap: 3 },
  campaignTitle: { color: '#1D3024', fontSize: 12, fontWeight: '800' },
  performanceMetrics: { marginTop: 5, color: '#087A4C', fontSize: 10, fontWeight: '700' },
  analyticsLabel: { marginTop: 5, color: '#6D7A71', fontSize: 8, fontWeight: '800', letterSpacing: 0.8 },
  status: { alignSelf: 'flex-start', marginTop: 3, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 20, overflow: 'hidden', backgroundColor: '#FFF6DF', color: '#996C09', fontSize: 9, fontWeight: '800' },
  expiredStatus: { backgroundColor: '#EEF2EF', color: '#57675D' },
});

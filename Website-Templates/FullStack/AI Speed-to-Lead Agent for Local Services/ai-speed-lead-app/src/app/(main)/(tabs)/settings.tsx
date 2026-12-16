import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Dimensions,
  TextInput,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  Ionicons,
  Feather,
  MaterialCommunityIcons,
  FontAwesome5,
} from '@expo/vector-icons';
import { getServicePrices, saveServicePrices } from '../../../services/workspaceStore';
import { DEFAULT_SERVICE_PRICES, SERVICE_CATALOG } from '../../../services/servicePricing';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Responsive scaling utilities
const scaleWidth = (size: number) => (SCREEN_WIDTH / 375) * size;
const scaleHeight = (size: number) => (SCREEN_HEIGHT / 812) * size;
const moderateScale = (size: number, factor = 0.5) =>
  size + (scaleWidth(size) - size) * factor;

export default function IntegrationsChannelsScreen() {
  const router = useRouter();
  const [selectedCarrier, setSelectedCarrier] = useState('MTN');
  const [servicePrices, setServicePrices] = useState(() => Object.fromEntries(
    SERVICE_CATALOG.map(({ label }) => [
      label,
      {
        min: String(DEFAULT_SERVICE_PRICES[label].min),
        max: String(DEFAULT_SERVICE_PRICES[label].max),
      },
    ])
  ));
  const [priceSaving, setPriceSaving] = useState(false);
  const [priceError, setPriceError] = useState('');
  const [priceSaved, setPriceSaved] = useState('');

  const carriers = ['MTN', 'Airtel', 'Verizon', 'AT&T'];

  useEffect(() => {
    let active = true;
    getServicePrices().then((prices) => {
      if (!active) return;
      setServicePrices(Object.fromEntries(SERVICE_CATALOG.map(({ label }) => [
        label,
        {
          min: prices[label]?.min == null ? '' : String(prices[label].min),
          max: prices[label]?.max == null ? '' : String(prices[label].max),
        },
      ])));
    }).catch((loadError) => {
      if (active) setPriceError(loadError instanceof Error ? loadError.message : 'Could not load service prices.');
    });
    return () => { active = false; };
  }, []);

  const savePrices = async () => {
    const prices: Record<string, { min: number | null; max: number | null }> = {};
    for (const { label } of SERVICE_CATALOG) {
      const minText = servicePrices[label].min.trim();
      const maxText = servicePrices[label].max.trim();
      if (!minText && !maxText) {
        prices[label] = { min: null, max: null };
        continue;
      }
      const min = Number(minText);
      const max = Number(maxText);
      if (!minText || !maxText || !Number.isFinite(min) || !Number.isFinite(max) || min <= 0 || max < min) {
        setPriceError(`Enter a valid minimum and maximum for ${label}, or clear both fields.`);
        setPriceSaved('');
        return;
      }
      prices[label] = { min, max };
    }

    setPriceSaving(true);
    setPriceError('');
    setPriceSaved('');
    try {
      await saveServicePrices(prices);
      setPriceSaved('Service price ranges saved.');
    } catch (saveError) {
      setPriceError(saveError instanceof Error ? saveError.message : 'Could not save service prices.');
    } finally {
      setPriceSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0C" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Navigation Bar Header */}
        <View style={styles.navHeader}>
          <TouchableOpacity style={styles.backButton} activeOpacity={0.8}>
            <Ionicons name="arrow-back" size={scaleWidth(18)} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.navTitle}>Integrations & Channels</Text>
        </View>

        {/* Section Title & Badge */}
        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionTitle}>CHANNEL CONNECTIONS</Text>
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>4 Channels</Text>
          </View>
        </View>

        {/* 1. Phone & SMS Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconCircleAmber}>
              <Feather name="phone-call" size={scaleWidth(16)} color="#FF9F0A" />
            </View>
            <View style={styles.headerTextGroup}>
              <Text style={styles.cardTitle}>Phone & SMS</Text>
              <Text style={styles.cardSubtitle}>AI Virtual Number</Text>
            </View>
          </View>

          <View style={styles.statusRow}>
            <View style={styles.greenDot} />
            <Text style={styles.statusTextConnected}>
              Connected — <Text style={styles.statusTextHighlight}>+1 (555) 019-2831</Text>
            </Text>
          </View>

          <View style={styles.codeSnippetBox}>
            <Text style={styles.codeSnippetText} numberOfLines={1}>
              *21*+15550192831#
            </Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Feather name="copy" size={scaleWidth(14)} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          <View style={styles.actionBtnRow}>
            <TouchableOpacity style={styles.btnSecondary} activeOpacity={0.8}>
              <Feather name="copy" size={scaleWidth(13)} color="#FFFFFF" style={styles.btnIcon} />
              <Text style={styles.btnSecondaryText}>Copy Forwarding</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnPrimary} activeOpacity={0.8}>
              <Text style={styles.btnPrimaryText}>+ New Number</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 2. WhatsApp Business Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconCircleGreen}>
              <Ionicons name="logo-whatsapp" size={scaleWidth(18)} color="#10B981" />
            </View>
            <View style={styles.headerTextGroup}>
              <Text style={styles.cardTitle}>WhatsApp Business</Text>
              <Text style={styles.cardSubtitle}>Meta Cloud API</Text>
            </View>
          </View>

          <View style={styles.statusRow}>
            <View style={styles.greenDot} />
            <Text style={styles.statusTextConnected}>Connected</Text>
            <View style={styles.tagBadge}>
              <Text style={styles.tagBadgeText}>META API</Text>
            </View>
          </View>

          <View style={styles.actionBtnRowWithIcon}>
            <TouchableOpacity style={[styles.btnSecondary, { flex: 1 }]} activeOpacity={0.8}>
              <Text style={styles.btnSecondaryText}>Reconnect Account</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingsSquareBtn} activeOpacity={0.8}>
              <Feather name="settings" size={scaleWidth(16)} color="#D1D5DB" />
            </TouchableOpacity>
          </View>
        </View>

        {/* 3. Live Chat & Forms Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconCircleAmber}>
              <MaterialCommunityIcons name="web" size={scaleWidth(18)} color="#FF9F0A" />
            </View>
            <View style={styles.headerTextGroup}>
              <Text style={styles.cardTitle}>Live Chat & Forms</Text>
              <Text style={styles.cardSubtitle}>Website Widget</Text>
            </View>
          </View>

          <View style={styles.statusRow}>
            <View style={styles.greenDot} />
            <Text style={styles.statusTextConnected}>
              Script Active on <Text style={styles.statusTextHighlight}>apexplumbing.com</Text>
            </Text>
          </View>

          <View style={styles.codeSnippetBox}>
            <Text style={styles.codeSnippetText} numberOfLines={1}>
              &lt;script src="https://agent.apex ..."&gt;
            </Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Feather name="copy" size={scaleWidth(14)} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.btnFullSecondary} activeOpacity={0.8}>
            <Text style={styles.btnSecondaryText}>Get Embed Code</Text>
          </TouchableOpacity>
        </View>

        {/* 4. Lead Ad Platforms Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconCircleAmber}>
              <Feather name="trending-up" size={scaleWidth(18)} color="#FF9F0A" />
            </View>
            <View style={styles.headerTextGroup}>
              <Text style={styles.cardTitle}>Lead Ad Platforms</Text>
              <Text style={styles.cardSubtitle}>Meta & Google OAuth</Text>
            </View>
          </View>

          {/* Sub Row 1: Google Local Services */}
          <View style={styles.subIntegrationRow}>
            <View style={styles.subLeftGroup}>
              <View style={styles.brandCircleRed}>
                <Text style={styles.brandTextRed}>G</Text>
              </View>
              <Text style={styles.subItemTitle}>Google Local Services</Text>
            </View>
            <View style={styles.subRightGroup}>
              <View style={styles.activePill}>
                <Text style={styles.activePillText}>ACTIVE</Text>
              </View>
              <Feather name="settings" size={scaleWidth(14)} color="#9CA3AF" />
            </View>
          </View>

          {/* Sub Row 2: Facebook Lead Ads */}
          <View style={styles.subIntegrationRow}>
            <View style={styles.subLeftGroup}>
              <View style={styles.brandCircleBlue}>
                <FontAwesome5 name="facebook-f" size={scaleWidth(10)} color="#3B82F6" />
              </View>
              <Text style={styles.subItemTitle}>Facebook Lead Ads</Text>
            </View>
            <TouchableOpacity style={styles.connectPill} activeOpacity={0.8}>
              <Text style={styles.connectPillText}>CONNECT</Text>
            </TouchableOpacity>
          </View>

          {/* OAuth Buttons */}
          <View style={styles.actionBtnRow}>
            <TouchableOpacity style={[styles.btnSecondary, { flex: 1 }]} activeOpacity={0.8}>
              <Text style={styles.googleIconText}>G</Text>
              <Text style={styles.btnSecondaryText}>Connect Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnBlue} activeOpacity={0.8}>
              <FontAwesome5 name="facebook-f" size={scaleWidth(12)} color="#FFFFFF" style={styles.btnIcon} />
              <Text style={styles.btnBlueText}>Connect Meta</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 5. Quick Setup Wizard Section */}
        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionTitle}>QUICK SETUP WIZARD</Text>
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>Fast Setup</Text>
          </View>
        </View>

        <View style={styles.card}>
          {/* Step Indicator */}
          <View style={styles.stepIndicatorRow}>
            <View style={[styles.stepCircle, styles.stepCircleActive]}>
              <Text style={styles.stepTextActive}>1</Text>
            </View>
            <View style={styles.stepLine} />
            <View style={styles.stepCircle}>
              <Text style={styles.stepText}>2</Text>
            </View>
            <View style={styles.stepLine} />
            <View style={styles.stepCircle}>
              <Text style={styles.stepText}>3</Text>
            </View>
          </View>

          <Text style={styles.stepTitle}>Step 1: Select Your Carrier</Text>

          {/* Carrier Grid */}
          <View style={styles.carrierGrid}>
            {carriers.map((carrier) => {
              const isSelected = selectedCarrier === carrier;
              return (
                <TouchableOpacity
                  key={carrier}
                  style={[
                    styles.carrierBox,
                    isSelected ? styles.carrierBoxSelected : styles.carrierBoxUnselected,
                  ]}
                  onPress={() => setSelectedCarrier(carrier)}
                  activeOpacity={0.8}
                >
                  {isSelected && <View style={styles.selectedAmberDot} />}
                  <Text style={isSelected ? styles.carrierTextSelected : styles.carrierText}>
                    {carrier}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Bullet Steps */}
          <View style={styles.bulletList}>
            <View style={styles.bulletRow}>
              <View style={styles.greyDot} />
              <Text style={styles.bulletText}>Dial Forwarding Code</Text>
            </View>
            <View style={styles.bulletRow}>
              <View style={styles.greyDot} />
              <Text style={styles.bulletText}>Verify Connection</Text>
            </View>
          </View>

          {/* Continue Button */}
          <TouchableOpacity style={styles.btnPrimaryFull} activeOpacity={0.85}>
            <Text style={styles.btnPrimaryFullText}>Continue</Text>
          </TouchableOpacity>

          <Text style={styles.wizardFooterText}>
            Set up call forwarding in under 60 seconds
          </Text>
        </View>

        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionTitle}>SERVICE PRICE ESTIMATES</Text>
          <View style={styles.badgeContainer}><Text style={styles.badgeText}>Editable NGN</Text></View>
        </View>
        <View style={styles.pricingCard}>
          <Text style={styles.pricingNote}>These starter ranges are demo estimates, not market-verified prices. Edit them for your business before quoting customers. Clear both values to require a manual quote.</Text>
          {SERVICE_CATALOG.map(({ label }) => (
            <View key={label} style={styles.priceRow}>
              <Text style={styles.priceService}>{label}</Text>
              <View style={styles.priceInputs}>
                <TextInput
                  value={servicePrices[label]?.min || ''}
                  onChangeText={(value) => {
                    setPriceSaved('');
                    setServicePrices((current) => ({ ...current, [label]: { ...current[label], min: value } }));
                  }}
                  placeholder="Min ₦"
                  placeholderTextColor="#737985"
                  keyboardType="numeric"
                  style={styles.priceInput}
                />
                <Text style={styles.priceRangeDash}>to</Text>
                <TextInput
                  value={servicePrices[label]?.max || ''}
                  onChangeText={(value) => {
                    setPriceSaved('');
                    setServicePrices((current) => ({ ...current, [label]: { ...current[label], max: value } }));
                  }}
                  placeholder="Max ₦"
                  placeholderTextColor="#737985"
                  keyboardType="numeric"
                  style={styles.priceInput}
                />
              </View>
            </View>
          ))}
          {priceError ? <Text style={styles.priceError}>{priceError}</Text> : null}
          {priceSaved ? <Text style={styles.priceSaved}>{priceSaved}</Text> : null}
          <TouchableOpacity style={styles.priceSaveButton} disabled={priceSaving} onPress={() => void savePrices()}>
            <Text style={styles.priceSaveText}>{priceSaving ? 'Saving…' : 'Save service prices'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionTitle}>WORKSPACE</Text>
          <View style={styles.badgeContainer}><Text style={styles.badgeText}>Local demo</Text></View>
        </View>
        <View style={styles.workspaceLinks}>
          {[
            { title: 'AI Dispatch Assistant', subtitle: 'Qualify a request and create a lead', icon: 'sparkles', path: '/assistant' },
            { title: 'Performance Insights', subtitle: 'Review lead and booking metrics', icon: 'bar-chart-outline', path: '/(main)/(tabs)/insights' },
            { title: 'Technician Team', subtitle: 'Manage field staff availability', icon: 'people-outline', path: '/(main)/(tabs)/team' },
            { title: 'Business Profile', subtitle: 'Update contact and service-area details', icon: 'business-outline', path: '/(main)/(tabs)/profile' },
          ].map((item) => (
            <TouchableOpacity key={item.title} style={styles.workspaceLink} onPress={() => router.push(item.path as never)} activeOpacity={0.8}>
              <View style={styles.workspaceLinkIcon}><Ionicons name={item.icon as never} size={scaleWidth(17)} color="#FF9F0A" /></View>
              <View style={styles.workspaceLinkCopy}><Text style={styles.workspaceLinkTitle}>{item.title}</Text><Text style={styles.workspaceLinkSubtitle}>{item.subtitle}</Text></View>
              <Ionicons name="chevron-forward" size={scaleWidth(16)} color="#777E89" />
            </TouchableOpacity>
          ))}
          <Text style={styles.workspaceNote}>Demo data is stored in browser localStorage on web and on-device storage in native apps. Integrations are illustrative and do not connect to live phone or messaging providers.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0C',
  },
  scrollContent: {
    paddingHorizontal: scaleWidth(16),
    paddingTop: scaleHeight(12),
    paddingBottom: scaleHeight(40),
  },
  workspaceLinks: {
    backgroundColor: '#16161B',
    borderRadius: scaleWidth(14),
    borderWidth: 1,
    borderColor: '#22222A',
    paddingHorizontal: scaleWidth(12),
    marginBottom: scaleHeight(18),
  },
  workspaceLink: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: scaleHeight(13),
    borderBottomWidth: 1,
    borderBottomColor: '#282930',
    gap: scaleWidth(10),
  },
  workspaceLinkIcon: {
    width: scaleWidth(34),
    height: scaleWidth(34),
    borderRadius: scaleWidth(9),
    backgroundColor: 'rgba(245,158,11,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  workspaceLinkCopy: { flex: 1 },
  workspaceLinkTitle: { color: '#F3F4F6', fontSize: moderateScale(12), fontWeight: '700' },
  workspaceLinkSubtitle: { color: '#8E949F', fontSize: moderateScale(9.5), marginTop: scaleHeight(3) },
  workspaceNote: {
    color: '#6E747E',
    fontSize: moderateScale(9),
    lineHeight: scaleHeight(14),
    paddingVertical: scaleHeight(12),
  },
  pricingCard: {
    backgroundColor: '#16161B',
    borderRadius: scaleWidth(14),
    borderWidth: 1,
    borderColor: '#22222A',
    padding: scaleWidth(12),
    marginBottom: scaleHeight(18),
  },
  pricingNote: {
    color: '#8E949F',
    fontSize: moderateScale(10),
    lineHeight: scaleHeight(15),
    marginBottom: scaleHeight(8),
  },
  priceRow: {
    paddingVertical: scaleHeight(9),
    borderBottomWidth: 1,
    borderBottomColor: '#282930',
    gap: scaleHeight(7),
  },
  priceService: {
    color: '#E4E6EA',
    fontSize: moderateScale(11),
    fontWeight: '700',
  },
  priceInputs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleWidth(8),
  },
  priceInput: {
    flex: 1,
    height: scaleHeight(38),
    borderRadius: scaleWidth(8),
    borderWidth: 1,
    borderColor: '#30313A',
    backgroundColor: '#0F1014',
    color: '#FFF',
    paddingHorizontal: scaleWidth(10),
    fontSize: moderateScale(11),
  },
  priceRangeDash: {
    color: '#8E949F',
    fontSize: moderateScale(10),
  },
  priceError: {
    color: '#FF8585',
    fontSize: moderateScale(10),
    marginTop: scaleHeight(8),
  },
  priceSaved: {
    color: '#10B981',
    fontSize: moderateScale(10),
    marginTop: scaleHeight(8),
  },
  priceSaveButton: {
    backgroundColor: '#FF9F0A',
    borderRadius: scaleWidth(8),
    alignItems: 'center',
    paddingVertical: scaleHeight(11),
    marginTop: scaleHeight(12),
  },
  priceSaveText: {
    color: '#111',
    fontSize: moderateScale(11),
    fontWeight: '800',
  },
  navHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(20),
  },
  backButton: {
    width: scaleWidth(34),
    height: scaleWidth(34),
    borderRadius: scaleWidth(8),
    backgroundColor: '#16161B',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scaleWidth(12),
    borderWidth: 1,
    borderColor: '#22222A',
  },
  navTitle: {
    fontSize: moderateScale(18),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  sectionTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scaleHeight(12),
    marginTop: scaleHeight(6),
  },
  sectionTitle: {
    color: '#9CA3AF',
    fontSize: moderateScale(11),
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  badgeContainer: {
    backgroundColor: 'rgba(217, 119, 6, 0.15)',
    paddingHorizontal: scaleWidth(8),
    paddingVertical: scaleHeight(3),
    borderRadius: scaleWidth(6),
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.3)',
  },
  badgeText: {
    color: '#F59E0B',
    fontSize: moderateScale(10),
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#16161B',
    borderRadius: scaleWidth(14),
    padding: scaleWidth(14),
    marginBottom: scaleHeight(16),
    borderWidth: 1,
    borderColor: '#22222A',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(12),
  },
  iconCircleAmber: {
    width: scaleWidth(36),
    height: scaleWidth(36),
    borderRadius: scaleWidth(8),
    backgroundColor: 'rgba(245, 158, 11, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scaleWidth(10),
  },
  iconCircleGreen: {
    width: scaleWidth(36),
    height: scaleWidth(36),
    borderRadius: scaleWidth(8),
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scaleWidth(10),
  },
  headerTextGroup: {
    flex: 1,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: moderateScale(14.5),
    fontWeight: '700',
  },
  cardSubtitle: {
    color: '#6B7280',
    fontSize: moderateScale(11),
    marginTop: scaleHeight(1),
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleHeight(12),
  },
  greenDot: {
    width: scaleWidth(6),
    height: scaleWidth(6),
    borderRadius: scaleWidth(3),
    backgroundColor: '#10B981',
    marginRight: scaleWidth(6),
  },
  statusTextConnected: {
    color: '#10B981',
    fontSize: moderateScale(11.5),
    fontWeight: '600',
  },
  statusTextHighlight: {
    color: '#10B981',
    fontWeight: '700',
  },
  tagBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: scaleWidth(6),
    paddingVertical: scaleHeight(2),
    borderRadius: scaleWidth(4),
    marginLeft: scaleWidth(8),
  },
  tagBadgeText: {
    color: '#10B981',
    fontSize: moderateScale(9),
    fontWeight: '800',
  },
  codeSnippetBox: {
    backgroundColor: '#0F0F12',
    borderRadius: scaleWidth(8),
    paddingHorizontal: scaleWidth(12),
    paddingVertical: scaleHeight(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scaleHeight(14),
    borderWidth: 1,
    borderColor: '#1E1E24',
  },
  codeSnippetText: {
    color: '#D1D5DB',
    fontSize: moderateScale(12),
    flex: 1,
    marginRight: scaleWidth(8),
  },
  actionBtnRow: {
    flexDirection: 'row',
    gap: scaleWidth(10),
  },
  actionBtnRowWithIcon: {
    flexDirection: 'row',
    gap: scaleWidth(8),
  },
  btnPrimary: {
    flex: 1,
    backgroundColor: '#FF9F0A',
    borderRadius: scaleWidth(8),
    paddingVertical: scaleHeight(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimaryText: {
    color: '#000000',
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  btnSecondary: {
    flexDirection: 'row',
    backgroundColor: '#22222A',
    borderRadius: scaleWidth(8),
    paddingVertical: scaleHeight(10),
    paddingHorizontal: scaleWidth(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnFullSecondary: {
    backgroundColor: '#22222A',
    borderRadius: scaleWidth(8),
    paddingVertical: scaleHeight(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnSecondaryText: {
    color: '#FFFFFF',
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
  btnIcon: {
    marginRight: scaleWidth(6),
  },
  settingsSquareBtn: {
    width: scaleWidth(38),
    height: scaleWidth(38),
    backgroundColor: '#22222A',
    borderRadius: scaleWidth(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  subIntegrationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: scaleHeight(10),
    borderBottomWidth: 1,
    borderBottomColor: '#22222A',
    marginBottom: scaleHeight(12),
  },
  subLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subRightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleWidth(8),
  },
  brandCircleRed: {
    width: scaleWidth(22),
    height: scaleWidth(22),
    borderRadius: scaleWidth(11),
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scaleWidth(8),
  },
  brandTextRed: {
    color: '#EF4444',
    fontSize: moderateScale(10),
    fontWeight: '800',
  },
  brandCircleBlue: {
    width: scaleWidth(22),
    height: scaleWidth(22),
    borderRadius: scaleWidth(11),
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scaleWidth(8),
  },
  subItemTitle: {
    color: '#E5E7EB',
    fontSize: moderateScale(12.5),
    fontWeight: '600',
  },
  activePill: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: scaleWidth(6),
    paddingVertical: scaleHeight(2),
    borderRadius: scaleWidth(4),
  },
  activePillText: {
    color: '#10B981',
    fontSize: moderateScale(9),
    fontWeight: '800',
  },
  connectPill: {
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    paddingHorizontal: scaleWidth(8),
    paddingVertical: scaleHeight(3),
    borderRadius: scaleWidth(4),
  },
  connectPillText: {
    color: '#FF9F0A',
    fontSize: moderateScale(9.5),
    fontWeight: '800',
  },
  googleIconText: {
    color: '#EF4444',
    fontSize: moderateScale(12),
    fontWeight: '800',
    marginRight: scaleWidth(6),
  },
  btnBlue: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#2563EB',
    borderRadius: scaleWidth(8),
    paddingVertical: scaleHeight(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnBlueText: {
    color: '#FFFFFF',
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  stepIndicatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: scaleHeight(8),
  },
  stepCircle: {
    width: scaleWidth(26),
    height: scaleWidth(26),
    borderRadius: scaleWidth(13),
    backgroundColor: '#22222A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleActive: {
    backgroundColor: '#FF9F0A',
  },
  stepText: {
    color: '#9CA3AF',
    fontSize: moderateScale(11),
    fontWeight: '700',
  },
  stepTextActive: {
    color: '#000000',
    fontSize: moderateScale(11),
    fontWeight: '800',
  },
  stepLine: {
    flex: 1,
    height: scaleHeight(2),
    backgroundColor: '#22222A',
    marginHorizontal: scaleWidth(8),
  },
  stepTitle: {
    color: '#FFFFFF',
    fontSize: moderateScale(13.5),
    fontWeight: '700',
    marginTop: scaleHeight(14),
    marginBottom: scaleHeight(12),
  },
  carrierGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scaleWidth(8),
    marginBottom: scaleHeight(16),
  },
  carrierBox: {
    width: '48%',
    paddingVertical: scaleHeight(10),
    borderRadius: scaleWidth(8),
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderWidth: 1,
  },
  carrierBoxSelected: {
    backgroundColor: '#231D12',
    borderColor: '#FF9F0A',
  },
  carrierBoxUnselected: {
    backgroundColor: '#101014',
    borderColor: '#22222A',
  },
  selectedAmberDot: {
    width: scaleWidth(6),
    height: scaleWidth(6),
    borderRadius: scaleWidth(3),
    backgroundColor: '#FF9F0A',
    marginRight: scaleWidth(6),
  },
  carrierText: {
    color: '#D1D5DB',
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
  carrierTextSelected: {
    color: '#FF9F0A',
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  bulletList: {
    gap: scaleHeight(8),
    marginBottom: scaleHeight(16),
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greyDot: {
    width: scaleWidth(5),
    height: scaleWidth(5),
    borderRadius: scaleWidth(2.5),
    backgroundColor: '#4B5563',
    marginRight: scaleWidth(8),
  },
  bulletText: {
    color: '#6B7280',
    fontSize: moderateScale(11.5),
  },
  btnPrimaryFull: {
    backgroundColor: '#FF9F0A',
    borderRadius: scaleWidth(8),
    paddingVertical: scaleHeight(12),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: scaleHeight(10),
  },
  btnPrimaryFullText: {
    color: '#000000',
    fontSize: moderateScale(13),
    fontWeight: '800',
  },
  wizardFooterText: {
    color: '#6B7280',
    fontSize: moderateScale(10.5),
    textAlign: 'center',
  },
});
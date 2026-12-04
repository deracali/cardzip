import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator,
  Image,
KeyboardAvoidingView,
Modal,
PanResponder,
Pressable,
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  type HostInstance,
  type TextInputInstance,
  useWindowDimensions,
  Platform, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, MaterialCommunityIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import { useAppDispatch, useAppSelector } from '../../../store';
import { fetchGiftCards, submitGiftCardTrade } from '../../../store/slices/giftCardSlice';
import { getGiftCardLogoUrls } from '../../../utils/giftCardLogos';
import FeedbackModal from '../components/FeedbackModal';
import KeyboardAwareScrollView from '../../../components/KeyboardAwareScrollView';

const normalizeCountryName = (country: string) => country
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .trim()
  .toUpperCase()
  .replace(/[^A-Z0-9]/g, '');

const getGiftCardCountryName = (country: string) => country.split('/')[0].trim();

const countryCodes = [
  'AD', 'AE', 'AF', 'AG', 'AI', 'AL', 'AM', 'AO', 'AQ', 'AR', 'AS', 'AT', 'AU', 'AW', 'AX', 'AZ',
  'BA', 'BB', 'BD', 'BE', 'BF', 'BG', 'BH', 'BI', 'BJ', 'BL', 'BM', 'BN', 'BO', 'BQ', 'BR', 'BS',
  'BT', 'BV', 'BW', 'BY', 'BZ', 'CA', 'CC', 'CD', 'CF', 'CG', 'CH', 'CI', 'CK', 'CL', 'CM', 'CN',
  'CO', 'CR', 'CU', 'CV', 'CW', 'CX', 'CY', 'CZ', 'DE', 'DJ', 'DK', 'DM', 'DO', 'DZ', 'EC', 'EE',
  'EG', 'EH', 'ER', 'ES', 'ET', 'FI', 'FJ', 'FK', 'FM', 'FO', 'FR', 'GA', 'GB', 'GD', 'GE', 'GF',
  'GG', 'GH', 'GI', 'GL', 'GM', 'GN', 'GP', 'GQ', 'GR', 'GS', 'GT', 'GU', 'GW', 'GY', 'HK', 'HM',
  'HN', 'HR', 'HT', 'HU', 'ID', 'IE', 'IL', 'IM', 'IN', 'IO', 'IQ', 'IR', 'IS', 'IT', 'JE', 'JM',
  'JO', 'JP', 'KE', 'KG', 'KH', 'KI', 'KM', 'KN', 'KP', 'KR', 'KW', 'KY', 'KZ', 'LA', 'LB', 'LC',
  'LI', 'LK', 'LR', 'LS', 'LT', 'LU', 'LV', 'LY', 'MA', 'MC', 'MD', 'ME', 'MF', 'MG', 'MH', 'MK',
  'ML', 'MM', 'MN', 'MO', 'MP', 'MQ', 'MR', 'MS', 'MT', 'MU', 'MV', 'MW', 'MX', 'MY', 'MZ', 'NA',
  'NC', 'NE', 'NF', 'NG', 'NI', 'NL', 'NO', 'NP', 'NR', 'NU', 'NZ', 'OM', 'PA', 'PE', 'PF', 'PG',
  'PH', 'PK', 'PL', 'PM', 'PN', 'PR', 'PS', 'PT', 'PW', 'PY', 'QA', 'RE', 'RO', 'RS', 'RU', 'RW',
  'SA', 'SB', 'SC', 'SD', 'SE', 'SG', 'SH', 'SI', 'SJ', 'SK', 'SL', 'SM', 'SN', 'SO', 'SR', 'SS',
  'ST', 'SV', 'SX', 'SY', 'SZ', 'TC', 'TD', 'TF', 'TG', 'TH', 'TJ', 'TK', 'TL', 'TM', 'TN', 'TO',
  'TR', 'TT', 'TV', 'TW', 'TZ', 'UA', 'UG', 'UM', 'US', 'UY', 'UZ', 'VA', 'VC', 'VE', 'VG', 'VI',
  'VN', 'VU', 'WF', 'WS', 'XK', 'YE', 'YT', 'ZA', 'ZM', 'ZW', 'EU',
];

const countryFlagAliases: Record<string, string> = {
  UNITEDSTATES: 'us', UNITEDSTATESOFAMERICA: 'us', USA: 'us', US: 'us', USD: 'us',
  UNITEDKINGDOM: 'gb', GREATBRITAIN: 'gb', UK: 'gb', GBP: 'gb',
  CANADA: 'ca', CAN: 'ca', CAD: 'ca',
  AUSTRALIA: 'au', AUS: 'au', AUD: 'au',
  MEXICO: 'mx', MEX: 'mx', MX: 'mx', MXN: 'mx',
  SWITZERLAND: 'ch', CHE: 'ch', CHF: 'ch',
  BRAZIL: 'br', BRA: 'br', BR: 'br', BRL: 'br',
  NEWZEALAND: 'nz', NZL: 'nz', NZD: 'nz',
  JAPAN: 'jp', JPN: 'jp', JPY: 'jp',
  GERMANY: 'de', DEU: 'de',
  AUSTRIA: 'at', AUT: 'at',
  BELGIUM: 'be', BEL: 'be',
  FINLAND: 'fi', FIN: 'fi',
  GREECE: 'gr', GRC: 'gr',
  INDIA: 'in', IND: 'in', INR: 'in',
  INDONESIA: 'id', IDN: 'id', IDR: 'id',
  IRELAND: 'ie', IRL: 'ie',
  ITALY: 'it', ITA: 'it',
  LUXEMBOURG: 'lu', LUX: 'lu',
  MALAYSIA: 'my', MYS: 'my', MYR: 'my',
  NETHERLANDS: 'nl', NLD: 'nl',
  PHILIPPINES: 'ph', PHL: 'ph', PHP: 'ph',
  PORTUGAL: 'pt', PRT: 'pt',
  ROMANIA: 'ro', ROU: 'ro',
  SLOVAKIA: 'sk', SVK: 'sk',
  THAILAND: 'th', THA: 'th', THB: 'th',
  TURKEY: 'tr', TUR: 'tr', TRY: 'tr',
  UNITEDARABEMIRATES: 'ae', UAE: 'ae', ARE: 'ae', AED: 'ae',
  SWEDEN: 'se', SWE: 'se',
  SPAIN: 'es', ESP: 'es',
  FRANCE: 'fr', FRA: 'fr',
  EUROPE: 'eu', EUROPEANUNION: 'eu', EUR: 'eu',
  KOREA: 'kr', SOUTHKOREA: 'kr', KOR: 'kr', KRW: 'kr',
  SINGAPORE: 'sg', SGP: 'sg', SGD: 'sg',
  DENMARK: 'dk', DNK: 'dk', DKK: 'dk',
  SAUDIARABIA: 'sa', SAU: 'sa', SAR: 'sa',
  HONGKONG: 'hk', HKG: 'hk', HKD: 'hk',
  SOUTHAFRICA: 'za', ZAF: 'za', ZAR: 'za',
  NORWAY: 'no', NOR: 'no', NOK: 'no',
  TAIWAN: 'tw', TWN: 'tw', TWD: 'tw',
  POLAND: 'pl', POL: 'pl', PLN: 'pl',
  COLOMBIA: 'co', COL: 'co', COP: 'co',
  CZECHIA: 'cz', CZE: 'cz', CZK: 'cz',
  ISRAEL: 'il', ISR: 'il', ILS: 'il',
  HUNGARY: 'hu', HUN: 'hu', HUF: 'hu',
};

const countryNamesToFlagCodes: Record<string, string> = { ...countryFlagAliases };
const countryDisplayNames = typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function'
  ? new Intl.DisplayNames(['en'], { type: 'region' })
  : null;
if (countryDisplayNames) {
  countryCodes.forEach((code) => {
    const name = countryDisplayNames.of(code);
    if (name) countryNamesToFlagCodes[normalizeCountryName(name)] = code.toLowerCase();
  });
}

const countryLabelAliases: Record<string, string> = {
  USA: 'United States', US: 'United States', USD: 'United States', UNITEDSTATES: 'United States',
  UK: 'United Kingdom', GBP: 'United Kingdom', UNITEDKINGDOM: 'United Kingdom',
  EUR: 'Europe', EU: 'Europe', EUROPE: 'Europe', EUROPEANUNION: 'Europe',
  CAD: 'Canada', CAN: 'Canada', AUD: 'Australia', AUS: 'Australia',
  MX: 'Mexico', MXN: 'Mexico', MEX: 'Mexico', CHF: 'Switzerland', CHE: 'Switzerland',
  BR: 'Brazil', BRL: 'Brazil', BRA: 'Brazil', NZD: 'New Zealand', NZL: 'New Zealand',
  JPY: 'Japan', JPN: 'Japan', KRW: 'South Korea', KOR: 'South Korea',
  SGD: 'Singapore', SGP: 'Singapore', DKK: 'Denmark', DNK: 'Denmark',
  SAR: 'Saudi Arabia', SAU: 'Saudi Arabia', HKD: 'Hong Kong', HKG: 'Hong Kong',
  ZAR: 'South Africa', ZAF: 'South Africa', NOK: 'Norway', NOR: 'Norway',
  TWD: 'Taiwan', TWN: 'Taiwan', PLN: 'Poland', POL: 'Poland',
  COP: 'Colombia', COL: 'Colombia', CZK: 'Czechia', CZE: 'Czechia',
  ILS: 'Israel', ISR: 'Israel', HUF: 'Hungary', HUN: 'Hungary',
  MYR: 'Malaysia', MYS: 'Malaysia', TRY: 'Turkey', TUR: 'Turkey',
  THB: 'Thailand', THA: 'Thailand', PHP: 'Philippines', PHL: 'Philippines',
  INR: 'India', IND: 'India', IDR: 'Indonesia', IDN: 'Indonesia',
  AED: 'United Arab Emirates', UAE: 'United Arab Emirates', ARE: 'United Arab Emirates',
};

const getGiftCardCountryLabel = (country: string) => {
  const baseCountry = getGiftCardCountryName(country);
  const normalized = normalizeCountryName(baseCountry);
  if (countryLabelAliases[normalized]) return countryLabelAliases[normalized];
  const code = countryNamesToFlagCodes[normalized]
    ?? (/^[A-Z]{2}$/.test(normalized) ? normalized.toLowerCase() : '');
  return (code && countryDisplayNames?.of(code.toUpperCase())) || baseCountry;
};

const getCountryFlagUrl = (country: string) => {
  const normalized = normalizeCountryName(getGiftCardCountryName(country));
  const code = countryNamesToFlagCodes[normalized]
    ?? (/^[A-Z]{2}$/.test(normalized) ? normalized.toLowerCase() : '');
  return code ? `https://flagcdn.com/w80/${code}.png` : '';
};

const renderCountryFlag = (country: string) => {
  const flagUrl = getCountryFlagUrl(country);
  return flagUrl
    ? <Image source={{ uri: flagUrl }} style={styles.countryFlagIcon} />
    : (
      <View style={styles.countryFlagPlaceholder}>
        <Feather name="globe" size={14} color="#82918B" />
      </View>
    );
};

type GiftCardAmountRule = { multiple: number; min: number; max: number };
type GiftCardRate = { country: string; currency: string; rate: number };

const getGiftCardAmountRules = (country: string): GiftCardAmountRule[] => {
  const category = country.split('/').slice(1).join('/').trim();
  if (!category) return [];

  const rules: GiftCardAmountRule[] = [];
  const boundedMultiples = /(\d+(?:\.\d+)?)\s*\(\s*(\d+(?:\.\d+)?)\s*~\s*(\d+(?:\.\d+)?)\s*\)/g;
  for (const match of category.matchAll(boundedMultiples)) {
    rules.push({ multiple: Number(match[1]), min: Number(match[2]), max: Number(match[3]) });
  }
  const openMultiples = /(\d+(?:\.\d+)?)\s*\(\s*(\d+(?:\.\d+)?)\s*\+\s*\)/g;
  for (const match of category.matchAll(openMultiples)) {
    rules.push({ multiple: Number(match[1]), min: Number(match[2]), max: Number.POSITIVE_INFINITY });
  }
  const ranges = /(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/g;
  for (const match of category.matchAll(ranges)) {
    rules.push({ multiple: 1, min: Number(match[1]), max: Number(match[2]) });
  }
  const fixedValues = /fixed\s*\(([^)]*)\)/gi;
  for (const match of category.matchAll(fixedValues)) {
    for (const value of match[1].matchAll(/\d+(?:\.\d+)?/g)) {
      const amount = Number(value[0]);
      rules.push({ multiple: 1, min: amount, max: amount });
    }
  }
  const exactValues = /(?:^|[,;])\s*(\d+(?:\.\d+)?)\s*(?=[,;)]|$)/g;
  for (const match of category.matchAll(exactValues)) {
    const value = Number(match[1]);
    rules.push({ multiple: 1, min: value, max: value });
  }

  if (rules.length) return rules;
  const directMultiple = category.match(/multiple\s+(\d+(?:\.\d+)?)/i);
  if (!directMultiple) return [];
  const multiple = Number(directMultiple[1]);
  return [{ multiple, min: multiple, max: Number.POSITIVE_INFINITY }];
};

const getGiftCardRateForAmount = (
  rates: GiftCardRate[],
  country: string,
  requestedAmount: number,
  requestedCardType: 'Physical card' | 'E-code / Digital',
): GiftCardRate | undefined => {
  const countryRates = rates.filter((rate) => (
    getGiftCardCountryName(rate.country).toLowerCase() === country.trim().toLowerCase()
  ));
  if (!countryRates.length) return undefined;
  const rateType = (rate: GiftCardRate) => {
    const category = rate.country.split('/').slice(1).join('/').toLowerCase();
    if (/\bphysical\b/.test(category)) return 'physical';
    if (/\bcode\b|\bdigital\b/.test(category)) return 'digital';
    if (/\ball\b/.test(category)) return 'all';
    return 'general';
  };
  const preferredType = requestedCardType === 'Physical card' ? 'physical' : 'digital';
  const preferredRates = countryRates.filter((rate) => rateType(rate) === preferredType);
  if (!preferredRates.length) return undefined;
  if (!Number.isFinite(requestedAmount) || requestedAmount <= 0) return preferredRates[0];

  const matches = preferredRates.map((rate, index) => {
    const rules = getGiftCardAmountRules(rate.country);
    const matchingRules = rules.filter((rule) => {
      if (requestedAmount < rule.min || requestedAmount > rule.max || rule.multiple <= 0) return false;
      const steps = (requestedAmount - rule.min) / rule.multiple;
      return Math.abs(steps - Math.round(steps)) < 1e-8;
    });
    if (rules.length && !matchingRules.length) return null;
    const category = rate.country.split('/').slice(1).join('/');
    matchingRules.sort((left, right) => (
      right.multiple - left.multiple
      || left.min - right.min
      || (left.max - left.min) - (right.max - right.min)
    ));
    return {
      rate,
      index,
      rule: matchingRules[0],
      hasAmountTier: /\bmultiple\b|\brange\b/i.test(category),
    };
  }).filter((match): match is NonNullable<typeof match> => match !== null);

  const tierMatches = matches.filter((match) => match.hasAmountTier);
  const candidates = tierMatches.length ? tierMatches : matches;
  const comparePhysicalRules = (left: typeof matches[number], right: typeof matches[number]) => {
    const leftRule = left.rule;
    const rightRule = right.rule;
    const leftWidth = leftRule ? leftRule.max - leftRule.min : Number.POSITIVE_INFINITY;
    const rightWidth = rightRule ? rightRule.max - rightRule.min : Number.POSITIVE_INFINITY;
    const leftBoundary = requestedAmount === leftRule?.max ? 2 : requestedAmount === leftRule?.min ? 0 : 1;
    const rightBoundary = requestedAmount === rightRule?.max ? 2 : requestedAmount === rightRule?.min ? 0 : 1;

    return (rightRule?.multiple || 0) - (leftRule?.multiple || 0)
      || (leftRule?.min || 0) - (rightRule?.min || 0)
      || rightBoundary - leftBoundary
      || (leftBoundary === 0 ? rightWidth - leftWidth : leftWidth - rightWidth)
      || left.index - right.index;
  };
  const compareDigitalRules = (left: typeof matches[number], right: typeof matches[number]) => (
    (right.rule?.multiple || 0) - (left.rule?.multiple || 0)
    || left.index - right.index
  );
  candidates.sort((left, right) => (
    preferredType === 'physical'
      ? comparePhysicalRules(left, right)
      : preferredType === 'digital' ? compareDigitalRules(left, right) : left.index - right.index
  ));
  return candidates[0]?.rate;
};

export default function TradeCardsScreen() {
  const { width, height } = useWindowDimensions();
  const params = useLocalSearchParams<{ cardId?: string; cardName?: string; tradeSpeed?: string }>();
  const dispatch = useAppDispatch();
  const { catalog, catalogLoading, catalogError, submittingTrade } = useAppSelector((state) => state.giftCards);
  const token = useAppSelector((state) => state.auth.token);

  // Dynamic scaling factors relative to standard 375x812 mobile screen
  const scale = (size: number) => (width / 375) * size;
  const verticalScale = (size: number) => (height / 812) * size;

  // Slider State
  const minVal = 0;
  const maxVal = 500;
  const [cardAmount, setCardAmount] = useState<number>(0);
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const [selectedRegion, setSelectedRegion] = useState('');
  const [regionPickerVisible, setRegionPickerVisible] = useState(false);
  const [regionSearch, setRegionSearch] = useState('');
  const [cardType, setCardType] = useState<'Physical card' | 'E-code / Digital'>('Physical card');
  const [cardPickerVisible, setCardPickerVisible] = useState(false);
  const [cardSearch, setCardSearch] = useState('');
  const [failedCardLogos, setFailedCardLogos] = useState<Set<string>>(() => new Set());
  const [tradeSpeed, setTradeSpeed] = useState<'fast' | 'slow'>(params.tradeSpeed === 'slow' ? 'slow' : 'fast');
  const [lastTradeSpeedParam, setLastTradeSpeedParam] = useState(params.tradeSpeed);
  const [pickedImages, setPickedImages] = useState<ImagePicker.ImagePickerAsset[]>([]);
  const [feedback, setFeedback] = useState<{ title: string; message: string; tone?: 'success' | 'error' | 'info' } | null>(null);
  const sliderViewRef = useRef<HostInstance>(null);
  const amountInputRef = useRef<TextInputInstance>(null);
  const [sliderWidth, setSliderWidth] = useState(0);
  const [sliderLeft, setSliderLeft] = useState(0);
  const selectedCard = catalog[activeCardIndex]
    ?? catalog.find((card) => card.id === params.cardId || card.name === params.cardName);
  const filteredCatalog = useMemo(() => {
    const query = cardSearch.trim().toLowerCase();
    return query
      ? catalog.filter((card) => `${card.name} ${card.category}`.toLowerCase().includes(query))
      : catalog;
  }, [cardSearch, catalog]);
  const selectedRate = selectedCard
    ? getGiftCardRateForAmount(selectedCard.types, selectedRegion, cardAmount, cardType)
    : undefined;
  const filteredRegions = useMemo(() => {
    const query = regionSearch.trim().toLowerCase();
    const countries = new Map<string, string>();
    (selectedCard?.types ?? []).forEach((rate) => {
      const country = getGiftCardCountryName(rate.country);
      if (country && !countries.has(country.toLowerCase())) countries.set(country.toLowerCase(), country);
    });
    return [...countries.values()].filter((country) => (
      !query
      || country.toLowerCase().includes(query)
      || getGiftCardCountryLabel(country).toLowerCase().includes(query)
    ));
  }, [regionSearch, selectedCard]);
  const routeSelectionKey = `${params.cardId ?? ''}:${params.cardName ?? ''}`;
  const [appliedRouteSelectionKey, setAppliedRouteSelectionKey] = useState('');
  const requestedCardIndex = catalog.findIndex((card) => card.id === params.cardId || card.name === params.cardName);
  const closeCardPicker = () => {
    setCardPickerVisible(false);
    setCardSearch('');
  };
  const closeRegionPicker = () => {
    setRegionPickerVisible(false);
    setRegionSearch('');
  };

  if (requestedCardIndex >= 0 && routeSelectionKey !== appliedRouteSelectionKey) {
    setAppliedRouteSelectionKey(routeSelectionKey);
    setActiveCardIndex(requestedCardIndex);
    setSelectedRegion(getGiftCardCountryName(catalog[requestedCardIndex]?.types[0]?.country ?? ''));
  }

  if (params.tradeSpeed !== lastTradeSpeedParam) {
    setLastTradeSpeedParam(params.tradeSpeed);
    if (params.tradeSpeed === 'fast' || params.tradeSpeed === 'slow') {
      setTradeSpeed(params.tradeSpeed);
    }
  }

  useEffect(() => {
    if (catalog.length === 0 && !catalogLoading) dispatch(fetchGiftCards({ page: 1, limit: 50 }));
  }, [catalog.length, catalogLoading, dispatch]);

  useEffect(() => {
    const countries = selectedCard?.types.map((rate) => getGiftCardCountryName(rate.country)) ?? [];
    if (!countries.some((country) => country.toLowerCase() === selectedRegion.toLowerCase())) {
      setSelectedRegion(countries[0] ?? '');
    }
  }, [selectedCard, selectedRegion]);

  const ratePerUnit = selectedRate?.rate ?? 0;
  const calculatedNaira = cardAmount * ratePerUnit;
  const selectCard = (index: number) => {
    setActiveCardIndex(index);
    setSelectedRegion(getGiftCardCountryName(catalog[index]?.types[0]?.country ?? ''));
  };

  // Calculate percentage filled for the gradient slider track
  const sliderPercentage = Math.min(
    Math.max(((cardAmount - minVal) / (maxVal - minVal)) * 100, 0),
    100
  );
  const updateAmountFromPosition = useCallback((positionX: number) => {
    if (sliderWidth <= 0) return;
    const progress = Math.max(0, Math.min(1, positionX / sliderWidth));
    setCardAmount(Math.round(minVal + progress * (maxVal - minVal)));
  }, [maxVal, minVal, sliderWidth]);
  const sliderResponder = useMemo(() => PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > Math.abs(gesture.dy),
    onPanResponderGrant: (_, gesture) => updateAmountFromPosition(gesture.x0 - sliderLeft),
    onPanResponderMove: (_, gesture) => updateAmountFromPosition(gesture.moveX - sliderLeft),
  }), [sliderLeft, updateAmountFromPosition]);

  const handleSubmitTrade = async () => {
    if (!selectedCard || !selectedRate) {
      setFeedback({ title: 'Gift card unavailable', message: 'Select a gift card with an active rate first.', tone: 'error' });
      return;
    }
    if (!Number.isFinite(cardAmount) || cardAmount <= 0) {
      setFeedback({ title: 'Invalid amount', message: 'Enter a card value greater than zero.', tone: 'error' });
      return;
    }
    if (!token) {
      setFeedback({ title: 'Sign in required', message: 'Sign in before submitting a gift card trade.', tone: 'error' });
      return;
    }

    try {
      await dispatch(submitGiftCardTrade({
        type: `${selectedCard.name} · ${selectedRegion} · ${cardType}`,
        amount: cardAmount,
        currency: selectedRate.currency,
        token,
        catalogCardId: selectedCard.id,
        region: selectedRegion,
        cardType,
        ngnAmount: calculatedNaira,
        exchangeRate: selectedRate.rate,
        tradeSpeed,
        images: pickedImages.map((image) => ({
          uri: image.uri,
          fileName: image.fileName,
          mimeType: image.mimeType,
        })),
      })).unwrap();
      setPickedImages([]);
      setFeedback({ title: 'Trade submitted', message: 'Your gift card trade has been submitted for review.', tone: 'success' });
    } catch (error) {
      setFeedback({ title: 'Trade failed', message: String(error || 'Could not submit this gift card trade.'), tone: 'error' });
    }
  };

  const pickGiftCardImages = async () => {
    if (pickedImages.length >= 5) {
      setFeedback({ title: 'Image limit reached', message: 'You can attach up to 5 images.', tone: 'info' });
      return;
    }
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsMultipleSelection: true,
        selectionLimit: 5 - pickedImages.length,
        quality: 0.85,
      });
      if (!result.canceled) {
        const normalizedImages = await Promise.all(result.assets.map(async (asset, index) => {
          const resize = asset.width >= asset.height
            ? { width: Math.min(asset.width, 2000) }
            : { height: Math.min(asset.height, 2000) };
          const normalized = await ImageManipulator.manipulateAsync(
            asset.uri,
            [{ resize }],
            { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG },
          );
          const originalName = asset.fileName?.replace(/\.[^.]+$/, '') || `gift-card-${index + 1}`;
          return {
            ...asset,
            uri: normalized.uri,
            fileName: `${originalName}.jpg`,
            mimeType: 'image/jpeg',
            width: normalized.width,
            height: normalized.height,
          };
        }));
        setPickedImages((current) => [...current, ...normalizedImages].slice(0, 5));
      }
    } catch (error) {
      setFeedback({
        title: 'Photo processing failed',
        message: error instanceof Error ? error.message : 'Could not prepare the selected photos for upload.',
        tone: 'error',
      });
    }
  };

  const renderCardLogo = (card: (typeof catalog)[number]) => {
    const logoUri = [...new Set([card.logo, ...getGiftCardLogoUrls(card.name)].filter(Boolean))]
      .find((url) => !failedCardLogos.has(`${card.id}:${url}`));
    if (logoUri) {
      return (
        <Image
          source={{ uri: logoUri }}
          style={styles.tradeLogoImage}
          resizeMode="contain"
          onError={() => {
            setFailedCardLogos((current) => new Set(current).add(`${card.id}:${logoUri}`));
          }}
        />
      );
    }
    const brand = card.name.toLowerCase();
    if (brand.includes('amazon')) return <FontAwesome5 name="amazon" size={scale(22)} color="#FF9900" />;
    if (brand.includes('itunes')) return <FontAwesome5 name="itunes" size={scale(22)} color="#FFFFFF" />;
    if (brand.includes('apple')) return <FontAwesome5 name="apple" size={scale(22)} color="#FFFFFF" />;
    if (brand.includes('steam')) return <Ionicons name="logo-steam" size={scale(22)} color="#FFFFFF" />;
    if (brand.includes('foot locker') || brand.includes('footlocker')) return <FontAwesome5 name="shoe-prints" size={scale(20)} color="#E31837" />;
    if (brand.includes('goldrazer') || brand.includes('goldrazor') || brand.includes('gold razor')) return <FontAwesome5 name="coins" size={scale(20)} color="#F4C542" />;
    if (brand.includes('xbox')) return <FontAwesome5 name="xbox" size={scale(22)} color="#107C10" />;
    if (brand.includes('google')) return <Text style={[styles.cardFallbackLogo, styles.googleFallbackLogo]}>G</Text>;
    if (brand.includes('roblox')) return <Text style={[styles.cardFallbackLogo, styles.robloxFallbackLogo]}>R</Text>;
    if (brand.includes('playstation') || brand.includes('psn')) return <FontAwesome5 name="playstation" size={scale(22)} color="#FFFFFF" />;
    if (brand.includes('spotify')) return <FontAwesome5 name="spotify" size={scale(22)} color="#1ED760" />;
    if (brand.includes('nintendo')) return <MaterialCommunityIcons name="nintendo-switch" size={scale(24)} color="#E60012" />;
    if (brand.includes('sephora')) return <Text style={[styles.sephoraIcon, { color: '#111827' }]}>S</Text>;
    const initials = card.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
    return <Text style={styles.cardFallbackLogo}>{initials || '?'}</Text>;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAwareScrollView
        contentContainerStyle={[
          styles.container,
          { paddingHorizontal: scale(16), paddingTop: Platform.OS === 'android' ? verticalScale(12) : 8 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header */}
        <View style={[styles.headerRow, { marginBottom: verticalScale(16) }]}>
          <TouchableOpacity style={styles.backButton} activeOpacity={0.7} onPress={() => router.back()}>
            <Feather name="chevron-left" size={scale(22)} color="#12201B" />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { fontSize: scale(18) }]}>Trade Cards</Text>
          <View style={styles.liveRateBadge}>
            <View style={styles.greenDot} />
            <Text style={[styles.liveRateText, { fontSize: scale(11) }]}>Live rates</Text>
          </View>
        </View>

        <View style={styles.tradeSpeedControl}>
          {(['fast', 'slow'] as const).map((speed) => (
            <TouchableOpacity
              key={speed}
              style={[styles.tradeSpeedOption, tradeSpeed === speed && styles.tradeSpeedOptionSelected]}
              onPress={() => setTradeSpeed(speed)}
            >
              <Text style={[styles.tradeSpeedText, tradeSpeed === speed && styles.tradeSpeedTextSelected]}>
                {speed === 'fast' ? 'Fast trade' : 'Slow trade'}
              </Text>
              {tradeSpeed === speed && <Ionicons name="checkmark-circle" size={scale(15)} color="#00B856" />}
            </TouchableOpacity>
          ))}
        </View>

        <View style={[styles.cardPickerSection, { marginBottom: verticalScale(16) }]}>
          <Text style={[styles.cardPickerLabel, { fontSize: scale(14) }]}>Gift card to sell</Text>
          {catalogLoading && catalog.length === 0 ? (
            <ActivityIndicator color="#00B856" />
          ) : catalog.length === 0 ? (
            <Text style={styles.emptyText}>{catalogError || 'No gift cards are available.'}</Text>
          ) : (
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel={`Selected gift card: ${selectedCard?.name ?? 'None'}. Tap to choose a gift card.`}
              activeOpacity={0.8}
              onPress={() => setCardPickerVisible(true)}
              style={[styles.cardPickerButton, { minHeight: scale(78), padding: scale(14), borderRadius: scale(14) }]}
            >
              <View style={[styles.cardPickerLogo, { backgroundColor: selectedCard?.color ?? '#E9EFEB' }]}>
                {selectedCard ? renderCardLogo(selectedCard) : null}
              </View>
              <View style={styles.cardPickerCopy}>
                <Text style={[styles.cardPickerName, { fontSize: scale(15) }]}>
                  {selectedCard?.name ?? 'Choose a gift card'}
                </Text>
                <Text style={[styles.cardPickerRate, { fontSize: scale(12) }]}>
                  {selectedRate ? `${selectedRegion} · ${selectedRate.currency}` : 'Choose a country and amount'}
                </Text>
              </View>
              <Feather name="chevron-down" size={scale(20)} color="#52615A" />
            </TouchableOpacity>
          )}
          <Text style={[styles.cardPickerHint, { fontSize: scale(11) }]}>Tap to choose the gift card you want to trade.</Text>
        </View>

        <View style={[styles.selectionCard, { padding: scale(15), borderRadius: scale(18), marginBottom: verticalScale(14) }]}>
          <View style={styles.selectionHeader}>
            <Feather name="map-pin" size={scale(16)} color="#087A4C" />
            <Text style={[styles.selectionTitle, { fontSize: scale(14) }]}>Card region</Text>
          </View>
          {selectedCard?.types.length ? (
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel={`Choose card region. Current region: ${getGiftCardCountryLabel(selectedRegion) || 'none'}`}
              accessibilityState={{ expanded: regionPickerVisible }}
              onPress={() => setRegionPickerVisible(true)}
              style={[styles.regionDropdown, { minHeight: scale(46), borderRadius: scale(10), paddingHorizontal: scale(12) }]}
            >
              {renderCountryFlag(selectedRegion)}
              <Text style={[styles.regionDropdownText, { fontSize: scale(12) }]}>
                {selectedRegion ? getGiftCardCountryLabel(selectedRegion) : 'Choose a country'}
              </Text>
              <Feather name="chevron-down" size={scale(17)} color="#52615A" />
            </TouchableOpacity>
          ) : (
            <View style={styles.regionUnavailable}>
              {catalogLoading ? <ActivityIndicator color="#00B856" /> : (
                <Text style={[styles.selectionHint, { fontSize: scale(11) }]}>
                  {catalogError || (selectedCard ? 'No countries are available for this gift card.' : 'Choose a gift card to view its countries.')}
                </Text>
              )}
            </View>
          )}

          <View style={styles.selectionDivider} />
          <View style={styles.selectionHeader}>
            <Feather name="credit-card" size={scale(16)} color="#087A4C" />
            <Text style={[styles.selectionTitle, { fontSize: scale(14) }]}>Card type</Text>
          </View>
          <View style={styles.selectionOptions}>
            {(['Physical card', 'E-code / Digital'] as const).map((option) => {
              const isSelected = cardType === option;
              return (
                <TouchableOpacity
                  key={option}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  onPress={() => setCardType(option)}
                  style={[styles.selectionOption, isSelected && styles.selectionOptionSelected, { minHeight: scale(40), paddingHorizontal: scale(12) }]}
                >
                  <Text style={[styles.selectionOptionText, { fontSize: scale(12) }, isSelected && styles.selectionOptionTextSelected]}>
                    {option}
                  </Text>
                  {isSelected && <Feather name="check" size={scale(14)} color="#087A4C" />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Rate Calculator Section */}
        <View style={[styles.calculatorCard, { borderRadius: scale(20), padding: scale(16) }]}>
          <View style={styles.calcHeader}>
            <Text style={[styles.calcTitle, { fontSize: scale(15) }]}>Rate Calculator</Text>
            <View style={styles.tagBadge}>
              <Text style={[styles.tagText, { fontSize: scale(11) }]}>{selectedCard ? `${selectedCard.name} · ${selectedCard.category}` : 'Select a gift card'}</Text>
            </View>
          </View>

          {/* Amount Display / Input Box */}
          <View style={[styles.amountInputBox, { borderRadius: scale(12), marginVertical: verticalScale(14) }]}>
            <View style={styles.amountInputCopy}>
              <Text style={[styles.inputLabel, { fontSize: scale(12) }]}>Enter the amount on your gift card</Text>
              <Text style={[styles.amountInputHint, { fontSize: scale(10) }]}>Type the value printed on your card.</Text>
            </View>
            <View style={styles.currencyRow}>
              <Text style={[styles.dollarSymbol, { fontSize: scale(12) }]}>{selectedRate?.currency ?? '—'}</Text>
              <TextInput
                ref={amountInputRef}
                value={cardAmount > 0 ? String(cardAmount) : ''}
                onChangeText={(val) => {
                  const parsed = parseInt(val.replace(/[^0-9]/g, ''), 10);
                  setCardAmount(isNaN(parsed) ? 0 : parsed);
                }}
                keyboardType="number-pad"
                selectTextOnFocus
                accessibilityLabel={`Enter gift card amount in ${selectedRate?.currency ?? 'selected currency'}`}
                placeholder="e.g. 100"
                placeholderTextColor="#94A3B8"
                style={[styles.numericInput, { fontSize: scale(18) }]}
              />
            </View>
          </View>

          {/* Range Labels */}
          <View style={styles.rangeLabelsRow}>
            <Text style={[styles.rangeText, { fontSize: scale(11) }]}>{selectedRate?.currency ?? '—'} {minVal}</Text>
            <Text style={[styles.rangeText, { fontSize: scale(11) }]}>{selectedRate?.currency ?? '—'} {maxVal}</Text>
          </View>

          {/* Custom Responsive Gradient Slider */}
          <View
            ref={sliderViewRef}
            style={[styles.sliderTrackContainer, { marginVertical: verticalScale(10) }]}
            onLayout={(event) => {
              setSliderWidth(event.nativeEvent.layout.width);
              sliderViewRef.current?.measureInWindow((left) => setSliderLeft(left));
            }}
            accessibilityRole="adjustable"
            accessibilityValue={{ min: minVal, max: maxVal, now: cardAmount }}
            {...sliderResponder.panHandlers}
          >
            {/* Background Grey Track */}
            <View style={styles.sliderBackgroundTrack} />

            {/* Active Gradient Filled Track */}
            <LinearGradient
              colors={['#2563EB', '#00B856']}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={[styles.sliderGradientTrack, { width: `${sliderPercentage}%` }]}
            />

            {/* Thumb Indicator with Outer Glow */}
            <View
              pointerEvents="none"
              style={[
                styles.sliderThumb,
                styles.thumbGlow,
                { left: `${Math.min(Math.max(sliderPercentage, 2), 96)}%` },
              ]}
            />
          </View>

          {/* Output Card */}
          <View style={[styles.outputBanner, { borderRadius: scale(14), padding: scale(14), marginTop: verticalScale(8) }]}>
            <View>
              <Text style={[styles.outputLabel, { fontSize: scale(11) }]}>You receive</Text>
              <Text style={[styles.outputNaira, { fontSize: scale(22) }]}>
                {selectedRate ? `₦${calculatedNaira.toLocaleString()}` : 'Rate unavailable'}
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={[styles.rateMetaText, { fontSize: scale(11) }]}>
                {selectedRate ? `Rate ₦${selectedRate.rate.toLocaleString()}/${selectedRate.currency}` : 'No active rate'}
              </Text>
              <Text style={[styles.rateMetaText, { fontSize: scale(11) }]}>Fee ₦0 · Instant</Text>
            </View>
          </View>
        </View>

        {/* Scan / Upload Dashed Box */}
        <View style={[styles.uploadBox, { borderRadius: scale(18), padding: scale(16), marginVertical: verticalScale(14) }]}>
          <View style={styles.uploadIconContainer}>
            <MaterialCommunityIcons name="qrcode-scan" size={scale(22)} color="#00B856" />
          </View>
          <Text style={[styles.uploadTitle, { fontSize: scale(14) }]}>Scan or upload card</Text>
          <Text style={[styles.uploadSubtitle, { fontSize: scale(11), marginBottom: verticalScale(12) }]}>
            JPG, PNG, or WEBP up to 10 MB. Google image check runs when available; otherwise your upload is sent for staff review.
          </Text>

          <View style={styles.uploadBtnRow}>
            <TouchableOpacity
              style={[styles.darkUploadBtn, pickedImages.length >= 5 && styles.disabledUploadButton]}
              activeOpacity={0.8}
              onPress={() => { void pickGiftCardImages(); }}
              disabled={pickedImages.length >= 5}
            >
              <Text style={[styles.darkBtnText, { fontSize: scale(12) }]}>Choose photos</Text>
            </TouchableOpacity>
          </View>
          {pickedImages.length > 0 && (
            <>
              <Text style={[styles.selectedImagesLabel, { fontSize: scale(11), marginTop: verticalScale(10) }]}>
                {pickedImages.length} of 5 photos selected
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.imagePreviewRow}>
                {pickedImages.map((image, index) => (
                  <TouchableOpacity
                    key={`${image.uri}-${index}`}
                    activeOpacity={0.85}
                    onPress={() => setPickedImages((current) => current.filter((_, imageIndex) => imageIndex !== index))}
                    accessibilityLabel={`Remove selected photo ${index + 1}`}
                  >
                    <Image source={{ uri: image.uri }} style={styles.imagePreview} />
                    <View style={styles.removeImageBadge}><Ionicons name="close" size={scale(12)} color="#FFFFFF" /></View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </>
          )}
        </View>

        {/* Bottom Continue Button */}
        <TouchableOpacity
          style={[styles.submitButton, { height: scale(48), borderRadius: scale(24), opacity: submittingTrade || !selectedRate ? 0.65 : 1 }]}
          activeOpacity={0.85}
          disabled={submittingTrade || !selectedRate}
          onPress={() => { void handleSubmitTrade(); }}
        >
          <Text style={[styles.submitBtnText, { fontSize: scale(15) }]}>{submittingTrade ? 'Submitting...' : 'Continue to Sell'}</Text>
          <Ionicons name="arrow-forward" size={scale(18)} color="#FFFFFF" style={{ marginLeft: 6 }} />
        </TouchableOpacity>
      </KeyboardAwareScrollView>
      <Modal
        visible={regionPickerVisible}
        transparent
        animationType="fade"
        onRequestClose={closeRegionPicker}
      >
        <KeyboardAvoidingView
          style={styles.regionPickerKeyboard}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 12 : 0}
        >
        <Pressable style={styles.regionPickerBackdrop} onPress={closeRegionPicker} />
        <View style={[styles.regionPickerModal, { height: Math.min(height * 0.64, 520) }]}>
            <ScrollView
              style={styles.regionPickerContent}
              contentContainerStyle={styles.regionPickerContentContainer}
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
              showsVerticalScrollIndicator={false}
            >
            <View style={styles.cardPickerModalHeader}>
              <View>
                <Text style={[styles.cardPickerModalTitle, { fontSize: scale(17) }]}>Choose country</Text>
                <Text style={[styles.cardPickerHint, { fontSize: scale(11) }]}>Rates update when you enter an amount.</Text>
              </View>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Close region selection"
                onPress={closeRegionPicker}
                style={styles.cardPickerClose}
              >
                <Feather name="x" size={scale(20)} color="#52615A" />
              </TouchableOpacity>
            </View>
            <View style={styles.cardPickerSearch}>
              <Feather name="search" size={18} color="#82918B" />
              <TextInput
                accessibilityLabel="Search countries"
                value={regionSearch}
                onChangeText={setRegionSearch}
                placeholder="Search countries"
                placeholderTextColor="#82918B"
                style={styles.cardPickerSearchInput}
                returnKeyType="search"
              />
              {regionSearch.length > 0 && (
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel="Clear region search"
                  onPress={() => setRegionSearch('')}
                  hitSlop={8}
                >
                  <Feather name="x-circle" size={17} color="#82918B" />
                </TouchableOpacity>
              )}
            </View>
              {filteredRegions.length ? filteredRegions.map((country) => {
                const isSelected = selectedRegion.toLowerCase() === country.toLowerCase();
                return (
                  <TouchableOpacity
                    key={country}
                    accessibilityRole="button"
                    accessibilityLabel={`Select ${getGiftCardCountryLabel(country)}`}
                    accessibilityState={{ selected: isSelected }}
                    onPress={() => {
                      setSelectedRegion(country);
                      closeRegionPicker();
                    }}
                    style={[styles.regionOption, isSelected && styles.regionOptionSelected]}
                  >
                    {renderCountryFlag(country)}
                    <Text style={[styles.selectionOptionText, isSelected && styles.selectionOptionTextSelected]}>
                      {getGiftCardCountryLabel(country)}
                    </Text>
                    {isSelected && <Feather name="check" size={16} color="#087A4C" />}
                  </TouchableOpacity>
                );
              }) : <Text style={styles.regionEmpty}>No matching regions.</Text>}
            </ScrollView>
        </View>
        </KeyboardAvoidingView>
      </Modal>
      <Modal
        visible={cardPickerVisible}
        transparent
        animationType="slide"
        onRequestClose={closeCardPicker}
      >
        <KeyboardAvoidingView
          style={styles.cardPickerModalRoot}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 12 : 0}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close gift card selection"
            style={styles.cardPickerBackdrop}
            onPress={closeCardPicker}
          />
          <View style={[styles.cardPickerModal, { maxHeight: height * 0.72 }]}>
            <ScrollView
              style={styles.cardPickerContent}
              contentContainerStyle={styles.cardPickerContentContainer}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
            >
            <View style={styles.cardPickerModalHeader}>
              <View>
                <Text style={[styles.cardPickerModalTitle, { fontSize: scale(18) }]}>Choose a gift card</Text>
                <Text style={[styles.cardPickerHint, { fontSize: scale(12) }]}>Select the card you want to sell.</Text>
              </View>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Close gift card selection"
                onPress={closeCardPicker}
                style={styles.cardPickerClose}
              >
                <Feather name="x" size={scale(20)} color="#52615A" />
              </TouchableOpacity>
            </View>
            <View style={styles.cardPickerSearch}>
              <Feather name="search" size={18} color="#82918B" />
              <TextInput
                accessibilityLabel="Search gift cards"
                value={cardSearch}
                onChangeText={setCardSearch}
                placeholder="Search gift cards"
                placeholderTextColor="#82918B"
                style={styles.cardPickerSearchInput}
                returnKeyType="search"
              />
              {cardSearch.length > 0 && (
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel="Clear gift card search"
                  onPress={() => setCardSearch('')}
                  hitSlop={8}
                >
                  <Feather name="x-circle" size={17} color="#82918B" />
                </TouchableOpacity>
              )}
            </View>
              {filteredCatalog.length ? filteredCatalog.map((card) => {
                const index = catalog.findIndex((item) => item.id === card.id);
                const isSelected = index === activeCardIndex;
                return (
                  <TouchableOpacity
                    key={card.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    activeOpacity={0.75}
                    onPress={() => {
                      selectCard(index);
                      closeCardPicker();
                    }}
                    style={[styles.cardPickerOption, isSelected && styles.cardPickerOptionSelected]}
                  >
                    <View style={[styles.cardPickerLogo, { backgroundColor: card.color }]}>
                      {renderCardLogo(card)}
                    </View>
                    <View style={styles.cardPickerCopy}>
                      <Text style={[styles.cardPickerName, { fontSize: scale(14) }]}>{card.name}</Text>
                    </View>
                    {isSelected && <Ionicons name="checkmark-circle" size={scale(20)} color="#00B856" />}
                  </TouchableOpacity>
                );
              }) : <Text style={styles.cardPickerNoResults}>No gift cards match your search.</Text>}
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
      <FeedbackModal
        visible={feedback !== null}
        title={feedback?.title ?? ''}
        message={feedback?.message ?? ''}
        tone={feedback?.tone}
        onClose={() => setFeedback(null)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F6F5',
  },
  container: {
    paddingBottom: 40,
  },

  /* Header */
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontWeight: '800',
    color: '#12201B',
  },
  tradeSpeedControl: {
    flexDirection: 'row',
    backgroundColor: '#E9EFEB',
    borderRadius: 10,
    padding: 3,
    marginBottom: 14,
  },
  tradeSpeedOption: {
    flex: 1,
    minHeight: 38,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderRadius: 8,
  },
  tradeSpeedOptionSelected: {
    backgroundColor: '#FFFFFF',
  },
  tradeSpeedText: {
    color: '#52615A',
    fontFamily: 'Poppins',
    fontSize: 12,
    fontWeight: '700',
  },
  tradeSpeedTextSelected: {
    color: '#0F261C',
  },
  liveRateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F261C',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    gap: 6,
  },
  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#00B856',
  },
  liveRateText: {
    color: '#00B856',
    fontWeight: '700',
  },

  cardPickerSection: {
    gap: 8,
  },
  cardPickerLabel: {
    color: '#12201B',
    fontWeight: '800',
  },
  cardPickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D9E2DC',
  },
  cardPickerLogo: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  cardPickerCopy: {
    flex: 1,
    gap: 4,
  },
  cardPickerName: {
    color: '#12201B',
    fontWeight: '800',
  },
  cardPickerRate: {
    color: '#52615A',
    fontWeight: '600',
  },
  cardPickerHint: {
    color: '#82918B',
    fontWeight: '500',
  },
  cardPickerModalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  cardPickerBackdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  cardPickerModal: {
    flex: 1,
    backgroundColor: '#F4F6F5',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  cardPickerContent: {
    flex: 1,
  },
  cardPickerContentContainer: {
    flexGrow: 1,
  },
  cardPickerModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  cardPickerModalTitle: {
    color: '#12201B',
    fontWeight: '900',
    marginBottom: 4,
  },
  cardPickerClose: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
  },
  cardPickerSearch: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#D9E2DC',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  cardPickerSearchInput: {
    flex: 1,
    minHeight: 44,
    color: '#12201B',
    fontSize: 14,
  },
  cardPickerNoResults: {
    paddingVertical: 20,
    color: '#82918B',
    fontSize: 13,
    textAlign: 'center',
  },
  cardPickerOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  cardPickerOptionSelected: {
    borderColor: '#00B856',
    backgroundColor: '#F0FDF4',
  },
  carouselSection: {
    gap: 8,
  },
  carouselHint: {
    color: '#52615A',
    fontWeight: '600',
  },
  carouselPosition: {
    color: '#82918B',
    textAlign: 'right',
    fontWeight: '600',
  },
  selectionCard: {
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2EAE4',
    elevation: 1,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
  },
  selectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  selectionTitle: {
    color: '#12201B',
    fontWeight: '800',
  },
  regionDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    borderWidth: 1,
    borderColor: '#D9E2DC',
    backgroundColor: '#FFFFFF',
  },
  regionDropdownText: {
    flex: 1,
    color: '#213328',
    fontWeight: '700',
  },
  regionPickerBackdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(2, 6, 23, 0.52)',
  },
  regionPickerModal: {
    flexGrow: 0,
    width: '100%',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  regionPickerKeyboard: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  regionPickerContent: {
    flex: 1,
  },
  regionPickerContentContainer: {
    flexGrow: 1,
  },
  regionOption: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#E0E8E2',
    borderRadius: 9,
    marginBottom: 7,
  },
  regionOptionSelected: {
    borderColor: '#07804E',
    backgroundColor: '#F1FAF4',
  },
  regionEmpty: {
    paddingVertical: 16,
    color: '#82918B',
    fontSize: 12,
    textAlign: 'center',
  },
  countryFlagIcon: {
    width: 28,
    height: 20,
    borderRadius: 3,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#D9E2DC',
  },
  countryFlagPlaceholder: {
    width: 28,
    height: 20,
    borderRadius: 3,
    backgroundColor: '#E6ECE8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectionOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  selectionOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#D9E2DC',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  selectionOptionSelected: {
    borderColor: '#087A4C',
    backgroundColor: '#EAF6EE',
  },
  selectionOptionText: {
    color: '#52615A',
    fontWeight: '700',
  },
  selectionOptionTextSelected: {
    color: '#087A4C',
  },
  selectionHint: {
    color: '#82918B',
  },
  regionUnavailable: {
    minHeight: 46,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectionDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E5EBE7',
    marginVertical: 2,
  },
  cardItem: {
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  cardItemSelected: {
    borderColor: '#B3F05C',
  },
  cardBrandLogo: {
    fontWeight: '900',
  },
  cardFallbackLogo: {
    fontFamily: 'Poppins',
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    textAlign: 'center',
  },
  googleFallbackLogo: {
    color: '#4285F4',
    fontFamily: 'Poppins',
    fontSize: 22,
  },
  robloxFallbackLogo: {
    color: '#E2231A',
    fontFamily: 'Poppins',
    fontSize: 24,
  },
  sephoraIcon: {
    fontFamily: 'Poppins',
    fontSize: 24,
    fontWeight: '900',
  },
  tradeLogoImage: {
    width: 42,
    height: 42,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  emptyText: {
    color: '#82918B',
    fontFamily: 'Poppins',
    fontSize: 13,
    paddingVertical: 12,
  },
  hotBadge: {
    backgroundColor: '#B3F05C',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginTop: 4,
  },
  hotBadgeText: {
    color: '#0F261C',
    fontWeight: '800',
  },

  /* Rate Calculator */
  calculatorCard: {
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  calcHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  calcTitle: {
    fontWeight: '800',
    color: '#12201B',
  },
  tagBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    color: '#056839',
    fontWeight: '700',
  },

  /* Amount Box */
  amountInputBox: {
    backgroundColor: '#F8FAFC',
    flexDirection: 'column',
    alignItems: 'stretch',
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#D9E2DC',
  },
  amountInputCopy: {
    flex: 1,
    gap: 4,
  },
  inputLabel: {
    color: '#52615A',
    fontWeight: '700',
  },
  amountInputHint: {
    color: '#82918B',
  },
  currencyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    minHeight: 48,
    minWidth: 104,
    justifyContent: 'flex-start',
    marginTop: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  dollarSymbol: {
    fontWeight: '800',
    color: '#12201B',
  },
  numericInput: {
    flex: 1,
    minWidth: 66,
    minHeight: 46,
    paddingVertical: 0,
    textAlign: 'left',
    fontWeight: '800',
    color: '#12201B',
    marginLeft: 2,
  },

  /* Range Labels */
  rangeLabelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rangeText: {
    color: '#82918B',
    fontWeight: '600',
  },

  /* Custom Gradient Slider Track */
  sliderTrackContainer: {
    height: 24,
    justifyContent: 'center',
    position: 'relative',
  },
  sliderBackgroundTrack: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E5E7EB',
  },
  sliderGradientTrack: {
    position: 'absolute',
    left: 0,
    height: 8,
    borderRadius: 4,
  },
  sliderThumb: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    borderWidth: 2.5,
    borderColor: '#00B856',
    top: 1,
    marginLeft: -11,
  },
  thumbGlow: {
    shadowColor: '#00B856',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 4,
  },

  /* Output Banner */
  outputBanner: {
    backgroundColor: '#0F261C',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  outputLabel: {
    color: '#A2B3AC',
    fontWeight: '500',
  },
  outputNaira: {
    color: '#B3F05C',
    fontWeight: '900',
  },
  rateMetaText: {
    color: '#A2B3AC',
    fontWeight: '600',
  },

  /* Upload Box */
  uploadBox: {
    borderWidth: 1.5,
    borderColor: '#86EFAC',
    borderStyle: 'dashed',
    backgroundColor: '#F0FDF4',
    alignItems: 'center',
  },
  uploadIconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  uploadTitle: {
    fontWeight: '800',
    color: '#12201B',
  },
  uploadSubtitle: {
    color: '#82918B',
    fontWeight: '500',
  },
  uploadBtnRow: {
    flexDirection: 'row',
    gap: 10,
  },
  disabledUploadButton: {
    opacity: 0.55,
  },
  selectedImagesLabel: {
    alignSelf: 'flex-start',
    color: '#52615A',
    fontWeight: '700',
  },
  imagePreviewRow: {
    gap: 8,
    paddingTop: 8,
  },
  imagePreview: {
    width: 56,
    height: 56,
    borderRadius: 8,
  },
  removeImageBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#B42318',
    alignItems: 'center',
    justifyContent: 'center',
  },
  darkUploadBtn: {
    backgroundColor: '#0F261C',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  darkBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  /* Submit Button */
  submitButton: {
    backgroundColor: '#00B856',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00B856',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
});

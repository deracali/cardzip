import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';

export const colors = {
  ink: '#14211F',
  muted: '#75817E',
  teal: '#087F72',
  tealDark: '#075F57',
  mint: '#E8F7F1',
  canvas: '#F5F8F6',
  border: '#E5ECE8',
  white: '#FFFFFF',
  amber: '#B7791F',
  red: '#C74C4C',
  navy: '#102622',
};

export function Screen({ children, scroll = true, style, contentStyle }) {
  const content = scroll
    ? <ScrollView contentContainerStyle={[styles.screenContent, contentStyle]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>{children}</ScrollView>
    : <View style={[styles.screenContent, contentStyle]}>{children}</View>;
  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoider}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <SafeAreaView style={[styles.safeArea, style]}>{content}</SafeAreaView>
    </KeyboardAvoidingView>
  );
}

export function BrandMark({ size = 42, dark = false }) {
  return (
    <View style={[styles.brandMark, { width: size, height: size, borderRadius: size * 0.32 }, dark && styles.brandMarkDark]}>
      <Feather name="zap" size={size * 0.46} color={colors.white} />
    </View>
  );
}

export function PageHeader({ title, subtitle, right, back, onBack }) {
  return (
    <View style={styles.pageHeader}>
      <View style={styles.pageHeaderMain}>
        {back && <TouchableOpacity onPress={onBack} style={styles.backButton} accessibilityLabel="Go back"><Feather name="arrow-left" size={19} color={colors.ink} /></TouchableOpacity>}
        <View style={styles.pageHeaderCopy}>
          <Text style={styles.pageTitle}>{title}</Text>
          {!!subtitle && <Text style={styles.pageSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {right}
    </View>
  );
}

export function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function PrimaryButton({ title, onPress, icon, disabled, style, variant = 'primary' }) {
  return (
    <TouchableOpacity activeOpacity={0.82} disabled={disabled} onPress={onPress} style={[
      styles.button,
      variant === 'secondary' && styles.buttonSecondary,
      variant === 'danger' && styles.buttonDanger,
      disabled && styles.buttonDisabled,
      style,
    ]}>
      {!!icon && <Feather name={icon} size={16} color={variant === 'primary' || variant === 'danger' ? colors.white : colors.ink} />}
      <Text style={[styles.buttonText, variant !== 'primary' && variant !== 'danger' && styles.buttonTextSecondary]}>{title}</Text>
    </TouchableOpacity>
  );
}

export function TextField({ label, value, onChangeText, placeholder, multiline, secureTextEntry, keyboardType = 'default', autoCapitalize = 'sentences', style }) {
  return (
    <View style={styles.fieldGroup}>
      {!!label && <Text style={styles.fieldLabel}>{label}</Text>}
      <TextInput
        style={[styles.input, multiline && styles.inputMultiline, style]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#A1ACA8"
        multiline={multiline}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        textAlignVertical={multiline ? 'top' : 'center'}
      />
    </View>
  );
}

export function Badge({ children, tone = 'teal' }) {
  return <View style={[styles.badge, tone === 'amber' && styles.badgeAmber, tone === 'red' && styles.badgeRed, tone === 'gray' && styles.badgeGray]}><Text style={[styles.badgeText, tone === 'amber' && styles.badgeTextAmber, tone === 'red' && styles.badgeTextRed, tone === 'gray' && styles.badgeTextGray]}>{children}</Text></View>;
}

export function ListRow({ icon, title, detail, onPress, trailing, style }) {
  return (
    <TouchableOpacity disabled={!onPress} activeOpacity={0.75} onPress={onPress} style={[styles.listRow, style]}>
      {icon && <View style={styles.listIcon}><Feather name={icon} size={17} color={colors.teal} /></View>}
      <View style={styles.listCopy}>
        <Text style={styles.listTitle}>{title}</Text>
        {!!detail && <Text numberOfLines={2} style={styles.listDetail}>{detail}</Text>}
      </View>
      {trailing || (onPress ? <Feather name="chevron-right" size={17} color="#A1ACA8" /> : null)}
    </TouchableOpacity>
  );
}

export function Notice({ children, tone = 'amber' }) {
  return <View style={[styles.notice, tone === 'red' && styles.noticeRed]}><Feather name={tone === 'red' ? 'alert-circle' : 'info'} size={15} color={tone === 'red' ? colors.red : colors.amber} /><Text style={[styles.noticeText, tone === 'red' && styles.noticeTextRed]}>{children}</Text></View>;
}

export function SectionHeading({ title, action, onAction }) {
  return <View style={styles.sectionHeading}><Text style={styles.sectionTitle}>{title}</Text>{action && <TouchableOpacity onPress={onAction}><Text style={styles.sectionAction}>{action}</Text></TouchableOpacity>}</View>;
}

export const uiStyles = styles;

const styles = StyleSheet.create({
  keyboardAvoider: { flex: 1 },
  safeArea: { flex: 1, backgroundColor: colors.canvas },
  screenContent: { width: '100%', maxWidth: 720, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 36, gap: 18 },
  brandMark: { backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center', shadowColor: colors.teal, shadowOpacity: 0.2, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 4 },
  brandMarkDark: { backgroundColor: colors.navy },
  pageHeader: { minHeight: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 4 },
  pageHeaderMain: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 10 },
  pageHeaderCopy: { flex: 1, minWidth: 0 },
  pageTitle: { color: colors.ink, fontSize: 24, fontWeight: '800', letterSpacing: -0.5 },
  pageSubtitle: { color: colors.muted, fontSize: 13, marginTop: 3, lineHeight: 18 },
  backButton: { width: 38, height: 38, borderRadius: 12, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border },
  card: { backgroundColor: colors.white, borderRadius: 18, borderWidth: 1, borderColor: colors.border, padding: 16, gap: 12 },
  button: { minHeight: 48, borderRadius: 13, backgroundColor: colors.teal, paddingHorizontal: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9 },
  buttonSecondary: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  buttonDanger: { backgroundColor: colors.red },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: colors.white, fontSize: 14, fontWeight: '700' },
  buttonTextSecondary: { color: colors.ink },
  fieldGroup: { gap: 7 },
  fieldLabel: { color: colors.ink, fontSize: 12, fontWeight: '700' },
  input: { minHeight: 48, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 13, color: colors.ink, backgroundColor: colors.white, fontSize: 14 },
  inputMultiline: { minHeight: 120, paddingTop: 12, lineHeight: 20 },
  badge: { alignSelf: 'flex-start', borderRadius: 99, paddingHorizontal: 9, paddingVertical: 5, backgroundColor: colors.mint },
  badgeText: { color: colors.tealDark, fontSize: 10, fontWeight: '800' },
  badgeAmber: { backgroundColor: '#FFF5DE' },
  badgeRed: { backgroundColor: '#FDECEC' },
  badgeGray: { backgroundColor: '#EEF2F0' },
  badgeTextAmber: { color: colors.amber },
  badgeTextRed: { color: colors.red },
  badgeTextGray: { color: colors.muted },
  listRow: { minHeight: 60, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F0F3F1' },
  listIcon: { width: 38, height: 38, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.mint },
  listCopy: { flex: 1, gap: 3 },
  listTitle: { color: colors.ink, fontSize: 13, fontWeight: '700' },
  listDetail: { color: colors.muted, fontSize: 11, lineHeight: 16 },
  notice: { flexDirection: 'row', gap: 8, padding: 12, borderRadius: 12, backgroundColor: '#FFF8E9', alignItems: 'flex-start' },
  noticeRed: { backgroundColor: '#FFF0F0' },
  noticeText: { flex: 1, color: '#76551A', fontSize: 12, lineHeight: 17 },
  noticeTextRed: { color: colors.red },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  sectionTitle: { color: colors.ink, fontSize: 16, fontWeight: '800' },
  sectionAction: { color: colors.teal, fontSize: 12, fontWeight: '700' },
});

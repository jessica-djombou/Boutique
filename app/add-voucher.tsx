import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput,
  TouchableOpacity, FlatList, Animated,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';

const VOUCHERS = [
  { code: 'SHOPPE10', desc: '10% off your order', expires: 'Expires Jun 30', color: Colors.primary },
  { code: 'SUMMER20', desc: '20% off summer items', expires: 'Expires Jul 15', color: '#FF9500' },
  { code: 'NEWUSER',  desc: '$5 off first purchase', expires: 'Expires Dec 31', color: Colors.success },
];

export default function AddVoucherScreen() {
  const [code,    setCode]    = useState('');
  const [applied, setApplied] = useState(false);
  const [error,   setError]   = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  const handleApply = (c?: string) => {
    const target = c || code.toUpperCase();
    if (VOUCHERS.find(v => v.code === target)) {
      setSelected(target);
      setApplied(true);
      setError('');
    } else {
      setError('Code invalide. Vérifie et réessaie.');
    }
  };

  if (applied && selected) {
    const v = VOUCHERS.find(vv => vv.code === selected)!;
    return (
      <SafeAreaView style={styles.safe}>
        {/* ─── Success (Écran 50) ─── */}
        <View style={styles.successWrap}>
          <View style={[styles.successIcon, { backgroundColor: v.color + '22' }]}>
            <Icon family="mci" name="ticket-confirmation-outline" size={56} color={v.color} />
          </View>
          <Text style={styles.successTitle}>Voucher Applied! 🎉</Text>
          <View style={[styles.voucherCard, { borderColor: v.color }]}>
            <Text style={[styles.voucherCode, { color: v.color }]}>{v.code}</Text>
            <Text style={styles.voucherDesc}>{v.desc}</Text>
            <Text style={styles.voucherExp}>{v.expires}</Text>
          </View>
          <TouchableOpacity
            style={[styles.continueBtn, { backgroundColor: v.color }]}
            onPress={() => router.back()}
          >
            <Icon family="ion" name="checkmark-circle" size={20} color={Colors.white} />
            <Text style={styles.continueBtnText}>Continue to Payment</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setApplied(false)} style={{ marginTop: 16 }}>
            <Text style={styles.changeText}>Use a different code</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="close" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Add Voucher</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* ─── Manual input (Écran 49) ─── */}
      <View style={styles.inputSection}>
        <Text style={styles.inputLabel}>Enter your code</Text>
        <View style={styles.inputRow}>
          <Icon family="mci" name="ticket-outline" size={20} color={Colors.primary} />
          <TextInput
            style={styles.input}
            placeholder="e.g. SHOPPE10"
            placeholderTextColor={Colors.mediumGray}
            value={code}
            onChangeText={(t) => { setCode(t); setError(''); }}
            autoCapitalize="characters"
          />
          {code.length > 0 && (
            <TouchableOpacity onPress={() => handleApply()} style={styles.applyInlineBtn}>
              <Text style={styles.applyInlineText}>Apply</Text>
            </TouchableOpacity>
          )}
        </View>
        {!!error && (
          <View style={styles.errorRow}>
            <Icon family="ion" name="alert-circle-outline" size={14} color={Colors.danger} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}
      </View>

      {/* ─── Available vouchers ─── */}
      <Text style={styles.availLabel}>Available Vouchers</Text>
      <FlatList
        data={VOUCHERS}
        keyExtractor={(v) => v.code}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.vRow, { borderLeftColor: item.color }]}
            onPress={() => handleApply(item.code)}
          >
            <View style={[styles.vIconWrap, { backgroundColor: item.color + '1A' }]}>
              <Icon family="mci" name="ticket-percent" size={24} color={item.color} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.vTop}>
                <Text style={[styles.vCode, { color: item.color }]}>{item.code}</Text>
                <Text style={styles.vExp}>{item.expires}</Text>
              </View>
              <Text style={styles.vDesc}>{item.desc}</Text>
            </View>
            <Icon family="ion" name="chevron-forward" size={18} color={Colors.gray} />
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:           { flex: 1, backgroundColor: Colors.white },
  header:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:        { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:          { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  inputSection:   { paddingHorizontal: 20, marginBottom: 24 },
  inputLabel:     { fontFamily: Fonts.semibold, fontSize: 15, color: Colors.black, marginBottom: 10 },
  inputRow:       { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.lightGray, borderRadius: 16, paddingHorizontal: 16, height: 56, gap: 10 },
  input:          { flex: 1, fontFamily: Fonts.medium, fontSize: 16, color: Colors.black, letterSpacing: 1 },
  applyInlineBtn: { backgroundColor: Colors.primary, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
  applyInlineText: { fontFamily: Fonts.bold, fontSize: 13, color: Colors.white },
  errorRow:       { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  errorText:      { fontFamily: Fonts.regular, fontSize: 13, color: Colors.danger },
  availLabel:     { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, paddingHorizontal: 20, marginBottom: 12 },
  list:           { paddingHorizontal: 20, gap: 12 },
  vRow:           { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: Colors.lightGray, borderRadius: 16, padding: 16, borderLeftWidth: 4 },
  vIconWrap:      { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
  vTop:           { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  vCode:          { fontFamily: Fonts.bold, fontSize: 16, letterSpacing: 0.5 },
  vExp:           { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
  vDesc:          { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray, marginTop: 3 },
  // Success
  successWrap:    { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  successIcon:    { width: 110, height: 110, borderRadius: 55, justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  successTitle:   { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black, textAlign: 'center', marginBottom: 24 },
  voucherCard:    { width: '100%', borderWidth: 2, borderRadius: 20, borderStyle: 'dashed', padding: 20, alignItems: 'center', marginBottom: 28 },
  voucherCode:    { fontFamily: Fonts.bold, fontSize: 26, letterSpacing: 2 },
  voucherDesc:    { fontFamily: Fonts.medium, fontSize: 15, color: Colors.black, marginTop: 6 },
  voucherExp:     { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 4 },
  continueBtn:    { flexDirection: 'row', alignItems: 'center', gap: 10, width: '100%', height: 56, borderRadius: 28, justifyContent: 'center' },
  continueBtnText: { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
  changeText:     { fontFamily: Fonts.medium, fontSize: 14, color: Colors.gray, textDecorationLine: 'underline' },
});
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, FlatList,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon }       from '@/components/ui/Icon';
import { useVoucher } from '@/store/VoucherContext';
import { useToast }   from '@/components/ui/Toast';
import { copyText, hapticLight, hapticSuccess } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';

export default function AddVoucherScreen() {
  const { savedVouchers, activeVoucher, applyVoucher, removeVoucher } = useVoucher();
  const toast = useToast();
  const [code, setCode] = useState('');

  const handleApply = () => {
    if (!code.trim()) { toast.error('Code requis', 'Saisis un code promo'); return; }
    const found = savedVouchers.find((v) => v.code.toUpperCase() === code.trim().toUpperCase());
    if (found) {
      applyVoucher(found);
      hapticSuccess();
      toast.success('Code appliqué ! 🎉', `${found.description}`);
      setTimeout(() => router.back(), 900);
    } else {
      hapticSuccess();
      toast.error('Code invalide', 'Ce code promo n\'existe pas ou est expiré');
    }
  };

  const handleApplyDirect = (v: typeof savedVouchers[0]) => {
    hapticSuccess();
    applyVoucher(v);
    toast.success('Voucher appliqué ! 🎉', v.description);
    setTimeout(() => router.back(), 900);
  };

  const handleRemove = () => {
    hapticLight();
    removeVoucher();
    toast.info('Code retiré', 'Le code promo a été retiré');
  };

  // ✅ Copier avec Clipboard réel
  const handleCopy = async (c: string) => {
    await copyText(c);
    toast.success('Copié !', `Code "${c}" copié dans le presse-papier`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="close" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Code promo</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Saisie manuelle */}
      <View style={styles.inputSection}>
        <Text style={styles.inputLabel}>Entrer un code</Text>
        <View style={styles.inputRow}>
          <View style={styles.inputBox}>
            <Icon family="mci" name="ticket-percent-outline" size={20} color={Colors.gray} />
            <TextInput
              style={styles.input}
              placeholder="Ex : SUMMER20"
              placeholderTextColor={Colors.mediumGray}
              value={code}
              onChangeText={(t) => setCode(t.toUpperCase())}
              autoCapitalize="characters"
              returnKeyType="done"
              onSubmitEditing={handleApply}
            />
            {code.length > 0 && (
              <TouchableOpacity onPress={() => setCode('')}>
                <Icon family="ion" name="close-circle" size={18} color={Colors.gray} />
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity style={styles.applyBtn} onPress={handleApply}>
            <Text style={styles.applyBtnText}>Appliquer</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Voucher actif */}
      {activeVoucher && (
        <View style={styles.activeCard}>
          <View style={styles.activeLeft}>
            <Icon family="ion" name="checkmark-circle" size={20} color={Colors.success} />
            <View>
              <Text style={styles.activeCode}>{activeVoucher.code}</Text>
              <Text style={styles.activeSub}>{activeVoucher.description}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.removeBtn} onPress={handleRemove}>
            <Text style={styles.removeText}>Retirer</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Vouchers disponibles */}
      <Text style={styles.listTitle}>Vouchers disponibles ({savedVouchers.length})</Text>
      <FlatList
        data={savedVouchers}
        keyExtractor={(v) => v.code}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item: v }) => {
          const isActive = activeVoucher?.code === v.code;
          return (
            <View style={[styles.vCard, isActive && styles.vCardActive]}>
              {/* Ticket notch */}
              <View style={styles.notchLeft} />
              <View style={styles.notchRight} />
              <View style={styles.vCardBody}>
                <View style={styles.vLeft}>
                  <Icon family="mci" name="ticket-percent-outline" size={28} color={isActive ? Colors.primary : Colors.gray} />
                </View>
                <View style={styles.vInfo}>
                  <View style={styles.vTopRow}>
                    <Text style={[styles.vCode, isActive && { color: Colors.primary }]}>{v.code}</Text>
                    {isActive && (
                      <View style={styles.appliedBadge}>
                        <Text style={styles.appliedText}>Appliqué</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.vDesc}>{v.description}</Text>
                  <Text style={styles.vExpires}>Expire : {v.expires}</Text>
                </View>
                <View style={styles.vActions}>
                  {/* ✅ Copier avec Clipboard */}
                  <TouchableOpacity
                    style={styles.copyBtn}
                    onPress={() => handleCopy(v.code)}
                  >
                    <Icon family="feather" name="copy" size={14} color={Colors.primary} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.useBtn, isActive && styles.useBtnActive]}
                    onPress={() => isActive ? handleRemove() : handleApplyDirect(v)}
                  >
                    <Text style={styles.useBtnText}>
                      {isActive ? 'Retirer' : 'Utiliser'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: Colors.white },
  header:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:       { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:         { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  inputSection:  { paddingHorizontal: 20, marginBottom: 16 },
  inputLabel:    { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black, marginBottom: 10 },
  inputRow:      { flexDirection: 'row', gap: 10 },
  inputBox:      { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.lightGray, borderRadius: 14, paddingHorizontal: 14, height: 50 },
  input:         { flex: 1, fontFamily: Fonts.bold, fontSize: 15, color: Colors.black, letterSpacing: 2 },
  applyBtn:      { backgroundColor: Colors.primary, borderRadius: 14, paddingHorizontal: 18, justifyContent: 'center' },
  applyBtnText:  { fontFamily: Fonts.bold, fontSize: 14, color: Colors.white },
  activeCard:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 20, marginBottom: 16, backgroundColor: Colors.success + '18', borderRadius: 16, padding: 14, borderWidth: 1.5, borderColor: Colors.success },
  activeLeft:    { flexDirection: 'row', alignItems: 'center', gap: 10 },
  activeCode:    { fontFamily: Fonts.bold, fontSize: 15, color: Colors.success },
  activeSub:     { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  removeBtn:     { backgroundColor: Colors.danger + '18', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  removeText:    { fontFamily: Fonts.bold, fontSize: 12, color: Colors.danger },
  listTitle:     { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, paddingHorizontal: 20, marginBottom: 12 },
  list:          { paddingHorizontal: 20, paddingBottom: 40, gap: 14 },
  vCard:         { borderRadius: 18, backgroundColor: Colors.lightGray, overflow: 'hidden', position: 'relative' },
  vCardActive:   { backgroundColor: Colors.primaryLight, borderWidth: 2, borderColor: Colors.primary },
  notchLeft:     { position: 'absolute', left: -10, top: '50%', marginTop: -10, width: 20, height: 20, borderRadius: 10, backgroundColor: Colors.white },
  notchRight:    { position: 'absolute', right: -10, top: '50%', marginTop: -10, width: 20, height: 20, borderRadius: 10, backgroundColor: Colors.white },
  vCardBody:     { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 16, gap: 14 },
  vLeft:         { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center' },
  vInfo:         { flex: 1 },
  vTopRow:       { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 3 },
  vCode:         { fontFamily: Fonts.bold, fontSize: 16, color: Colors.black, letterSpacing: 1 },
  appliedBadge:  { backgroundColor: Colors.primary, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  appliedText:   { fontFamily: Fonts.bold, fontSize: 10, color: Colors.white },
  vDesc:         { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray },
  vExpires:      { fontFamily: Fonts.regular, fontSize: 11, color: Colors.mediumGray, marginTop: 3 },
  vActions:      { alignItems: 'center', gap: 8 },
  copyBtn:       { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center' },
  useBtn:        { backgroundColor: Colors.primary, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 14 },
  useBtnActive:  { backgroundColor: Colors.danger },
  useBtnText:    { fontFamily: Fonts.bold, fontSize: 12, color: Colors.white },
});
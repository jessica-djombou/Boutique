import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon }       from '@/components/ui/Icon';
import { useVoucher } from '@/store/VoucherContext';
import { useToast }   from '@/components/ui/Toast';
import { copyText, hapticLight, hapticSuccess } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';

export default function MyVouchersScreen() {
  const { savedVouchers, activeVoucher, applyVoucher, removeVoucher } = useVoucher();
  const toast = useToast();
  const [tab, setTab] = useState<'available' | 'used'>('available');

  // ✅ Copier + appliquer le voucher
  const handleUse = (v: typeof savedVouchers[0]) => {
    hapticSuccess();
    applyVoucher(v);
    toast.success(`Voucher "${v.code}" appliqué ! ✅`, v.description);
    router.push('/payment');
  };

  // ✅ Copier code avec Clipboard réel
  const handleCopy = async (code: string) => {
    await copyText(code);
    toast.success(`Code "${code}" copié !`, 'Colle-le dans le champ de paiement');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Mes Vouchers</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => { hapticLight(); router.push('/add-voucher'); }}
        >
          <Icon family="ion" name="add" size={22} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {(['available', 'used'] as const).map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, tab === t && styles.tabOn]}
            onPress={() => { hapticLight(); setTab(t); }}
          >
            <Text style={[styles.tabText, tab === t && styles.tabTextOn]}>
              {t === 'available' ? `Disponibles (${savedVouchers.length})` : 'Utilisés (0)'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={tab === 'available' ? savedVouchers : []}
        keyExtractor={(v) => v.code}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🎟️</Text>
            <Text style={styles.emptyText}>
              {tab === 'available' ? 'Aucun voucher disponible' : 'Aucun voucher utilisé'}
            </Text>
            {tab === 'available' && (
              <TouchableOpacity
                style={styles.addVoucherBtn}
                onPress={() => router.push('/add-voucher')}
              >
                <Text style={styles.addVoucherText}>Ajouter un code</Text>
              </TouchableOpacity>
            )}
          </View>
        }
        renderItem={({ item: v }) => {
          const isActive = activeVoucher?.code === v.code;
          return (
            <View style={[styles.vCard, isActive && styles.vCardActive]}>
              {/* Notches */}
              <View style={styles.notchL} />
              <View style={styles.notchR} />

              <View style={styles.vCardTop}>
                <View style={styles.discountCircle}>
                  <Text style={styles.discountNum}>
                    {v.type === 'percent' ? `${v.discount}%` : `$${v.discount}`}
                  </Text>
                  <Text style={styles.discountOff}>OFF</Text>
                </View>
                <View style={styles.vInfo}>
                  <View style={styles.codeRow}>
                    <Text style={styles.vCode}>{v.code}</Text>
                    {isActive && (
                      <View style={styles.activeBadge}>
                        <Text style={styles.activeBadgeText}>Actif</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.vDesc}>{v.description}</Text>
                  <Text style={styles.vExpires}>Expire : {v.expires}</Text>
                </View>
              </View>

              <View style={styles.vDivider} />

              <View style={styles.vActions}>
                {/* ✅ Copier actif */}
                <TouchableOpacity style={styles.copyBtn} onPress={() => handleCopy(v.code)}>
                  <Icon family="feather" name="copy" size={16} color={Colors.gray} />
                  <Text style={styles.copyText}>Copier</Text>
                </TouchableOpacity>

                {/* ✅ Utiliser actif */}
                {isActive ? (
                  <TouchableOpacity
                    style={styles.removeBtn}
                    onPress={() => { hapticLight(); removeVoucher(); toast.info('Voucher retiré'); }}
                  >
                    <Text style={styles.removeBtnText}>Retirer</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity style={styles.useBtn} onPress={() => handleUse(v)}>
                    <Icon family="ion" name="cart-outline" size={15} color={Colors.white} />
                    <Text style={styles.useBtnText}>Utiliser</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:           { flex: 1, backgroundColor: '#F5F5F7' },
  header:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12, backgroundColor: Colors.white },
  backBtn:        { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:          { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  addBtn:         { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  tabs:           { flexDirection: 'row', margin: 16, borderRadius: 14, backgroundColor: Colors.lightGray, padding: 4 },
  tab:            { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 12 },
  tabOn:          { backgroundColor: Colors.white, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 2 },
  tabText:        { fontFamily: Fonts.medium, fontSize: 13, color: Colors.gray },
  tabTextOn:      { color: Colors.primary, fontFamily: Fonts.bold },
  list:           { paddingHorizontal: 16, paddingBottom: 40, gap: 16 },
  vCard:          { backgroundColor: Colors.white, borderRadius: 20, overflow: 'hidden', position: 'relative', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 10, elevation: 3 },
  vCardActive:    { borderWidth: 2, borderColor: Colors.primary },
  notchL:         { position: 'absolute', left: -12, top: '55%', marginTop: -12, width: 24, height: 24, borderRadius: 12, backgroundColor: '#F5F5F7' },
  notchR:         { position: 'absolute', right: -12, top: '55%', marginTop: -12, width: 24, height: 24, borderRadius: 12, backgroundColor: '#F5F5F7' },
  vCardTop:       { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 18 },
  discountCircle: { width: 70, height: 70, borderRadius: 35, backgroundColor: Colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  discountNum:    { fontFamily: Fonts.bold, fontSize: 18, color: Colors.primary },
  discountOff:    { fontFamily: Fonts.bold, fontSize: 10, color: Colors.primary },
  vInfo:          { flex: 1 },
  codeRow:        { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  vCode:          { fontFamily: Fonts.bold, fontSize: 18, color: Colors.black, letterSpacing: 2 },
  activeBadge:    { backgroundColor: Colors.primary, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  activeBadgeText:{ fontFamily: Fonts.bold, fontSize: 10, color: Colors.white },
  vDesc:          { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray },
  vExpires:       { fontFamily: Fonts.regular, fontSize: 11, color: Colors.mediumGray, marginTop: 4 },
  vDivider:       { height: 1, backgroundColor: Colors.lightGray, marginHorizontal: 18, borderStyle: 'dashed' },
  vActions:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 14 },
  copyBtn:        { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, backgroundColor: Colors.lightGray },
  copyText:       { fontFamily: Fonts.medium, fontSize: 13, color: Colors.gray },
  useBtn:         { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: Colors.primary, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 14 },
  useBtnText:     { fontFamily: Fonts.bold, fontSize: 14, color: Colors.white },
  removeBtn:      { backgroundColor: Colors.danger + '18', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 14 },
  removeBtnText:  { fontFamily: Fonts.bold, fontSize: 14, color: Colors.danger },
  empty:          { alignItems: 'center', paddingTop: 60, paddingHorizontal: 40 },
  emptyIcon:      { fontSize: 52, marginBottom: 14 },
  emptyText:      { fontFamily: Fonts.semibold, fontSize: 16, color: Colors.gray, textAlign: 'center', marginBottom: 20 },
  addVoucherBtn:  { backgroundColor: Colors.primary, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 20 },
  addVoucherText: { fontFamily: Fonts.bold, fontSize: 14, color: Colors.white },
});
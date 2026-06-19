import { Icon } from '@/components/ui/Icon';
import { useToast } from '@/components/ui/Toast';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { hapticLight, shareOrder } from '@/utils/actions';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Transaction = {
  id: string; orderNum: string; date: string;
  amount: number; status: 'paid' | 'refunded' | 'pending';
  method: string; items: number;
};

const TRANSACTIONS: Transaction[] = [
  { id: '1', orderNum: '#SH64466', date: '18 Juin 2026',    amount: 124.98, status: 'paid',     method: 'Visa ···· 4242',   items: 3 },
  { id: '2', orderNum: '#SH64200', date: '15 Juin 2026',    amount: 89.50,  status: 'paid',     method: 'Mastercard ···· 5555', items: 2 },
  { id: '3', orderNum: '#SH63981', date: '10 Juin 2026',    amount: 45.00,  status: 'refunded', method: 'Visa ···· 4242',   items: 1 },
  { id: '4', orderNum: '#SH63700', date: '5 Juin 2026',     amount: 210.00, status: 'paid',     method: 'Apple Pay',         items: 4 },
  { id: '5', orderNum: '#SH63201', date: '28 Mai 2026',     amount: 67.49,  status: 'paid',     method: 'Google Pay',        items: 2 },
  { id: '6', orderNum: '#SH62990', date: '20 Mai 2026',     amount: 32.00,  status: 'pending',  method: 'Visa ···· 4242',   items: 1 },
];

const STATUS_CONFIG = {
  paid:     { label: 'Payé',     color: Colors.success, bg: Colors.success + '18',  icon: 'checkmark-circle' },
  refunded: { label: 'Remboursé', color: Colors.warning, bg: Colors.warning + '18', icon: 'refresh-circle'   },
  pending:  { label: 'En attente', color: Colors.danger,  bg: Colors.danger + '18',  icon: 'time'             },
};

export default function PaymentHistoryScreen() {
  const toast = useToast();
  const [filter, setFilter] = useState<'all' | Transaction['status']>('all');

  const filtered = filter === 'all'
    ? TRANSACTIONS
    : TRANSACTIONS.filter((t) => t.status === filter);

  const total = TRANSACTIONS.filter((t) => t.status === 'paid')
    .reduce((s, t) => s + t.amount, 0);

  const handleShare = (t: Transaction) => {
    hapticLight();
    shareOrder(t.orderNum, t.amount);
  };

  const handleDetail = (t: Transaction) => {
    hapticLight();
    router.push('/order-status');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Historique paiements</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Stats */}
      <LinearGradient colors={[Colors.primary, '#6B8EFF']} style={styles.statsCard}>
        <View style={styles.statItem}>
          <Text style={styles.statNum}>{TRANSACTIONS.filter((t) => t.status === 'paid').length}</Text>
          <Text style={styles.statLabel}>Commandes payées</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNum}>${total.toFixed(0)}</Text>
          <Text style={styles.statLabel}>Total dépensé</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNum}>{TRANSACTIONS.filter((t) => t.status === 'refunded').length}</Text>
          <Text style={styles.statLabel}>Remboursements</Text>
        </View>
      </LinearGradient>

      {/* Filtres */}
      <View style={styles.filters}>
        {(['all', 'paid', 'refunded', 'pending'] as const).map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterChip, filter === f && styles.filterOn]}
            onPress={() => { hapticLight(); setFilter(f); }}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextOn]}>
              {f === 'all' ? 'Tous' : STATUS_CONFIG[f].label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Liste */}
      <FlatList
        data={filtered}
        keyExtractor={(t) => t.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item: t }) => {
          const cfg = STATUS_CONFIG[t.status];
          return (
            <TouchableOpacity style={styles.card} onPress={() => handleDetail(t)}>
              <View style={styles.cardTop}>
                <View style={[styles.statusIcon, { backgroundColor: cfg.bg }]}>
                  <Icon family="ion" name={cfg.icon as any} size={20} color={cfg.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.cardRow}>
                    <Text style={styles.cardOrderNum}>{t.orderNum}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: cfg.bg }]}>
                      <Text style={[styles.statusText, { color: cfg.color }]}>{cfg.label}</Text>
                    </View>
                  </View>
                  <Text style={styles.cardDate}>{t.date} · {t.items} article{t.items > 1 ? 's' : ''}</Text>
                  <Text style={styles.cardMethod}>{t.method}</Text>
                </View>
                <Text style={[styles.cardAmount, t.status === 'refunded' && { color: Colors.warning }]}>
                  {t.status === 'refunded' ? '-' : ''}${t.amount.toFixed(2)}
                </Text>
              </View>
              <View style={styles.cardActions}>
                <TouchableOpacity style={styles.detailBtn} onPress={() => handleDetail(t)}>
                  <Icon family="ion" name="receipt-outline" size={14} color={Colors.primary} />
                  <Text style={styles.detailBtnText}>Détails</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.shareBtn} onPress={() => handleShare(t)}>
                  <Icon family="feather" name="share-2" size={14} color={Colors.gray} />
                  <Text style={styles.shareBtnText}>Partager</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: '#F5F5F7' },
  header:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12, backgroundColor: Colors.white },
  backBtn:       { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:         { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  statsCard:     { flexDirection: 'row', marginHorizontal: 16, marginTop: 12, marginBottom: 4, borderRadius: 20, padding: 18, justifyContent: 'space-between', alignItems: 'center' },
  statItem:      { alignItems: 'center', flex: 1 },
  statNum:       { fontFamily: Fonts.bold, fontSize: 22, color: Colors.white },
  statLabel:     { fontFamily: Fonts.regular, fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 4, textAlign: 'center' },
  statDivider:   { width: 1, height: 40, backgroundColor: 'rgba(255,255,255,0.3)' },
  filters:       { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingVertical: 12 },
  filterChip:    { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: Colors.white },
  filterOn:      { backgroundColor: Colors.primary },
  filterText:    { fontFamily: Fonts.medium, fontSize: 13, color: Colors.gray },
  filterTextOn:  { color: Colors.white, fontFamily: Fonts.bold },
  list:          { paddingHorizontal: 16, paddingBottom: 40, gap: 12 },
  card:          { backgroundColor: Colors.white, borderRadius: 18, padding: 16, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, elevation: 2 },
  cardTop:       { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 12 },
  statusIcon:    { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  cardRow:       { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 3 },
  cardOrderNum:  { fontFamily: Fonts.bold, fontSize: 15, color: Colors.black },
  statusBadge:   { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  statusText:    { fontFamily: Fonts.bold, fontSize: 11 },
  cardDate:      { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray },
  cardMethod:    { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  cardAmount:    { fontFamily: Fonts.bold, fontSize: 18, color: Colors.primary },
  cardActions:   { flexDirection: 'row', gap: 10, borderTopWidth: 1, borderTopColor: Colors.lightGray, paddingTop: 12 },
  detailBtn:     { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: Colors.primaryLight, borderRadius: 12, paddingVertical: 10 },
  detailBtnText: { fontFamily: Fonts.bold, fontSize: 13, color: Colors.primary },
  shareBtn:      { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: Colors.lightGray, borderRadius: 12, paddingVertical: 10 },
  shareBtnText:  { fontFamily: Fonts.bold, fontSize: 13, color: Colors.gray },
});
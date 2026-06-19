import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, Image,
  TouchableOpacity, ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';

const TABS = ['My Activity', 'History'] as const;
type Tab = typeof TABS[number];

const ORDERS = [
  { id: '1', img: IMAGES.clothing,  name: 'Floral Midi Dress',   price: '$32.00', status: 'delivered', date: 'Jun 14',  qty: 1 },
  { id: '2', img: IMAGES.shoes,     name: 'Runner Pro Sneakers', price: '$89.00', status: 'in_transit', date: 'Jun 13', qty: 1 },
  { id: '3', img: IMAGES.bags,      name: 'City Leather Bag',    price: '$55.00', status: 'to_pay',    date: 'Jun 12',  qty: 2 },
  { id: '4', img: IMAGES.watches,   name: 'Classic Watch',       price: '$199.00', status: 'delivered', date: 'Jun 8', qty: 1 },
  { id: '5', img: IMAGES.product1,  name: 'Sunglasses Pro',      price: '$17.00', status: 'cancelled', date: 'Jun 5',  qty: 1 },
];

const ACTIVITY = [
  { id: 'a1', type: 'order',   icon: 'receipt',               family: 'mci',  text: 'Order #SH48291 delivered', time: '2h ago',   color: Colors.success },
  { id: 'a2', type: 'review',  icon: 'star',                  family: 'fa5',  text: 'You reviewed Floral Dress', time: '1d ago',   color: '#FFB800' },
  { id: 'a3', type: 'voucher', icon: 'ticket-percent-outline', family: 'mci', text: 'Voucher SUMMER20 applied',  time: '2d ago',   color: Colors.primary },
  { id: 'a4', type: 'wishlist', icon: 'heart',                family: 'ion',  text: 'Classic Watch added to wishlist', time: '3d ago', color: Colors.danger },
  { id: 'a5', type: 'order',   icon: 'cart-outline',          family: 'mci',  text: 'New order #SH47103 placed', time: '1w ago',   color: Colors.primary },
];

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: string; family: string }> = {
  delivered:  { label: 'Delivered',   color: Colors.success, icon: 'checkmark-circle', family: 'ion' },
  in_transit: { label: 'In Transit',  color: Colors.primary, icon: 'truck-outline',    family: 'mci' },
  to_pay:     { label: 'To Pay',      color: Colors.warning, icon: 'time-outline',     family: 'ion' },
  cancelled:  { label: 'Cancelled',   color: Colors.danger,  icon: 'close-circle-outline', family: 'ion' },
};

export default function OrdersScreen() {
  const [activeTab, setActiveTab] = useState<Tab>('My Activity');

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Orders</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <Icon family="ion" name="search-outline" size={22} color={Colors.black} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {TABS.map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, activeTab === t && styles.tabOn]}
            onPress={() => setActiveTab(t)}
          >
            <Text style={[styles.tabText, activeTab === t && styles.tabTextOn]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ── My Activity (Écran 64) ── */}
      {activeTab === 'My Activity' && (
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Stats row */}
          <View style={styles.statsRow}>
            {[
              { label: 'Orders',   val: '12', icon: 'bag-handle-outline',  family: 'ion' },
              { label: 'Reviews',  val: '8',  icon: 'star-outline',         family: 'ion' },
              { label: 'Vouchers', val: '3',  icon: 'ticket-percent-outline', family: 'mci' },
            ].map((s) => (
              <View key={s.label} style={styles.statCard}>
                <Icon family={s.family as any} name={s.icon} size={22} color={Colors.primary} />
                <Text style={styles.statVal}>{s.val}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
          {/* Recent orders */}
          <Text style={styles.sectionTitle}>Recent Orders</Text>
          {ORDERS.slice(0, 3).map((o) => <OrderCard key={o.id} item={o} />)}
          {/* Activity feed */}
          <Text style={styles.sectionTitle}>Activity Feed</Text>
          {ACTIVITY.map((a) => (
            <View key={a.id} style={styles.activityRow}>
              <View style={[styles.activityIcon, { backgroundColor: a.color + '1A' }]}>
                <Icon family={a.family as any} name={a.icon} size={18} color={a.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.activityText}>{a.text}</Text>
                <Text style={styles.activityTime}>{a.time}</Text>
              </View>
            </View>
          ))}
          <View style={{ height: 32 }} />
        </ScrollView>
      )}

      {/* ── History (Écran 65) ── */}
      {activeTab === 'History' && (
        <FlatList
          data={ORDERS}
          keyExtractor={(o) => o.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => <OrderCard item={item} />}
        />
      )}
    </SafeAreaView>
  );
}

function OrderCard({ item }: { item: typeof ORDERS[0] }) {
  const cfg = STATUS_CONFIG[item.status] ?? STATUS_CONFIG.to_pay;
  return (
    <View style={styles.orderCard}>
      <Image source={{ uri: item.img }} style={styles.orderImg} />
      <View style={styles.orderInfo}>
        <Text style={styles.orderName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.orderDate}>{item.date} · Qty: {item.qty}</Text>
        <View style={[styles.statusBadge, { backgroundColor: cfg.color + '1A' }]}>
          <Icon family={cfg.family as any} name={cfg.icon} size={12} color={cfg.color} />
          <Text style={[styles.statusText, { color: cfg.color }]}>{cfg.label}</Text>
        </View>
      </View>
      <View style={styles.orderRight}>
        <Text style={styles.orderPrice}>{item.price}</Text>
        <TouchableOpacity
          style={styles.trackBtn}
          onPress={() => router.push('/order-status')}
        >
          <Text style={styles.trackText}>Track</Text>
          <Icon family="ion" name="chevron-forward" size={13} color={Colors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: Colors.white },
  header:        { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 },
  title:         { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black },
  iconBtn:       { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  tabs:          { flexDirection: 'row', marginHorizontal: 20, backgroundColor: Colors.lightGray, borderRadius: 14, padding: 4, marginBottom: 16 },
  tab:           { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 12 },
  tabOn:         { backgroundColor: Colors.white, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  tabText:       { fontFamily: Fonts.medium, fontSize: 14, color: Colors.gray },
  tabTextOn:     { color: Colors.black, fontFamily: Fonts.bold },
  statsRow:      { flexDirection: 'row', gap: 12, paddingHorizontal: 20, marginBottom: 20 },
  statCard:      { flex: 1, backgroundColor: Colors.lightGray, borderRadius: 16, alignItems: 'center', paddingVertical: 16, gap: 4 },
  statVal:       { fontFamily: Fonts.bold, fontSize: 22, color: Colors.black },
  statLabel:     { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray },
  sectionTitle:  { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, paddingHorizontal: 20, marginBottom: 12 },
  activityRow:   { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 20, marginBottom: 14 },
  activityIcon:  { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  activityText:  { fontFamily: Fonts.medium, fontSize: 14, color: Colors.black },
  activityTime:  { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  list:          { paddingHorizontal: 20, paddingBottom: 32 },
  orderCard:     { flexDirection: 'row', gap: 12, marginBottom: 14, backgroundColor: Colors.lightGray, borderRadius: 18, padding: 12 },
  orderImg:      { width: 72, height: 72, borderRadius: 14, resizeMode: 'cover' },
  orderInfo:     { flex: 1 },
  orderName:     { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  orderDate:     { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 3 },
  statusBadge:   { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, alignSelf: 'flex-start', marginTop: 6 },
  statusText:    { fontFamily: Fonts.semibold, fontSize: 11 },
  orderRight:    { alignItems: 'flex-end', justifyContent: 'space-between' },
  orderPrice:    { fontFamily: Fonts.bold, fontSize: 15, color: Colors.primary },
  trackBtn:      { flexDirection: 'row', alignItems: 'center', gap: 2 },
  trackText:     { fontFamily: Fonts.medium, fontSize: 13, color: Colors.primary },
});
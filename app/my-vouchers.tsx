import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const VOUCHERS = [
  { id: '1', code: 'SUMMER20', disc: '20% OFF', desc: 'Summer items',      exp: 'Expires Jun 15', daysLeft: 3,  color: '#FF9500', used: false },
  { id: '2', code: 'LOYAL10',  disc: '10% OFF', desc: 'All orders',        exp: 'Expires Jul 30', daysLeft: 48, color: Colors.primary, used: false },
  { id: '3', code: 'NEWUSER',  disc: '$5 OFF',  desc: 'First purchase',    exp: 'Expires Dec 31', daysLeft: 202, color: Colors.success, used: false },
  { id: '4', code: 'FLASH50',  disc: '50% OFF', desc: 'Flash sale items',  exp: 'Expired Jun 1',  daysLeft: -11, color: Colors.gray, used: true  },
];

export default function MyVouchersScreen() {
  const [tab, setTab] = useState<'active' | 'used'>('active');

  const active = VOUCHERS.filter(v => !v.used && v.daysLeft > 0);
  const used   = VOUCHERS.filter(v => v.used || v.daysLeft <= 0);
  const data   = tab === 'active' ? active : used;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>My Vouchers</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, tab === 'active' && styles.tabOn]}
          onPress={() => setTab('active')}
        >
          <Text style={[styles.tabText, tab === 'active' && styles.tabTextOn]}>
            Active ({active.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, tab === 'used' && styles.tabOn]}
          onPress={() => setTab('used')}
        >
          <Text style={[styles.tabText, tab === 'used' && styles.tabTextOn]}>
            Used / Expired ({used.length})
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        keyExtractor={(v) => v.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const expiring = item.daysLeft > 0 && item.daysLeft <= 5;
          const expired  = item.daysLeft <= 0;
          return (
            <View style={[styles.card, { borderLeftColor: item.color }, expired && styles.cardExpired]}>
              {/* Écran 83 : expiring warning */}
              {expiring && (
                <View style={styles.expiringBanner}>
                  <Icon family="ion" name="alarm" size={14} color="#FF9500" />
                  <Text style={styles.expiringText}>
                    Expires in {item.daysLeft} days — Use it before it's gone!
                  </Text>
                </View>
              )}
              <View style={styles.cardMain}>
                <View style={[styles.discBox, { backgroundColor: item.color + '18' }]}>
                  <Icon family="mci" name="ticket-percent" size={24} color={item.color} />
                  <Text style={[styles.discText, { color: item.color }]}>{item.disc}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.codeText}>{item.code}</Text>
                  <Text style={styles.descText}>{item.desc}</Text>
                  <Text style={[styles.expText, expiring && { color: '#FF9500' }, expired && { color: Colors.gray }]}>
                    {item.exp}
                  </Text>
                </View>
                {!expired && (
                  <TouchableOpacity
                    style={[styles.useBtn, { backgroundColor: item.color }]}
                    onPress={() => {
                      Alert.alert('Voucher copié!', `Le code ${item.code} a été copié.`);
                    }}
                  >
                    <Text style={styles.useBtnText}>Use</Text>
                  </TouchableOpacity>
                )}
              </View>
              {/* Dashed separator */}
              <View style={styles.dashedLine} />
              <View style={styles.cardFooter}>
                <Icon family="feather" name="copy" size={14} color={Colors.gray} />
                <Text style={styles.copyText}>{item.code}</Text>
                <Text style={styles.tapText}>Tap to copy</Text>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:            { flex: 1, backgroundColor: Colors.white },
  header:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:         { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:           { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  tabs:            { flexDirection: 'row', marginHorizontal: 20, backgroundColor: Colors.lightGray, borderRadius: 14, padding: 4, marginBottom: 16 },
  tab:             { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 12 },
  tabOn:           { backgroundColor: Colors.white, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },
  tabText:         { fontFamily: Fonts.medium, fontSize: 13, color: Colors.gray },
  tabTextOn:       { color: Colors.black, fontFamily: Fonts.bold },
  list:            { paddingHorizontal: 20, gap: 16, paddingBottom: 40 },
  card:            { backgroundColor: Colors.white, borderRadius: 18, borderWidth: 1, borderColor: Colors.border, borderLeftWidth: 5, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 12, elevation: 3 },
  cardExpired:     { opacity: 0.55 },
  expiringBanner:  { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#FFF8EC', paddingHorizontal: 16, paddingVertical: 9 },
  expiringText:    { fontFamily: Fonts.medium, fontSize: 12, color: '#FF9500', flex: 1 },
  cardMain:        { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  discBox:         { width: 70, height: 70, borderRadius: 16, justifyContent: 'center', alignItems: 'center', gap: 3 },
  discText:        { fontFamily: Fonts.bold, fontSize: 14 },
  codeText:        { fontFamily: Fonts.bold, fontSize: 18, color: Colors.black, letterSpacing: 1 },
  descText:        { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray, marginTop: 3 },
  expText:         { fontFamily: Fonts.medium, fontSize: 12, color: Colors.gray, marginTop: 4 },
  useBtn:          { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 12 },
  useBtnText:      { fontFamily: Fonts.bold, fontSize: 13, color: Colors.white },
  dashedLine:      { height: 1, marginHorizontal: 16, borderStyle: 'dashed', borderWidth: 0.8, borderColor: Colors.border },
  cardFooter:      { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, paddingHorizontal: 16 },
  copyText:        { fontFamily: Fonts.bold, fontSize: 14, color: Colors.black, flex: 1, letterSpacing: 1 },
  tapText:         { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray },
});
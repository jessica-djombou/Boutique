import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, FlatList, Image,
  TouchableOpacity, Dimensions, Animated,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';

const { width: W } = Dimensions.get('window');
const ITEM_W = (W - 52) / 2;

const SALE_ITEMS = [
  { id: '1', img: IMAGES.product1,  name: 'Sunglasses Pro',    original: '$45.00',  sale: '$22.00', discount: 51, sold: 234 },
  { id: '2', img: IMAGES.product2,  name: 'Elite Sneakers',    original: '$120.00', sale: '$72.00', discount: 40, sold: 189 },
  { id: '3', img: IMAGES.clothing,  name: 'Floral Dress',      original: '$89.00',  sale: '$44.00', discount: 51, sold: 412 },
  { id: '4', img: IMAGES.bags,      name: 'City Handbag',      original: '$200.00', sale: '$98.00', discount: 51, sold: 76  },
  { id: '5', img: IMAGES.watches,   name: 'Classic Watch',     original: '$350.00', sale: '$175.00',discount: 50, sold: 98  },
  { id: '6', img: IMAGES.hoodies,   name: 'Oversized Hoodie',  original: '$65.00',  sale: '$32.00', discount: 51, sold: 321 },
];

function useTimer(h = 5, m = 30, s = 0) {
  const [time, setTime] = useState({ h, m, s });
  useEffect(() => {
    const id = setInterval(() => {
      setTime((t) => {
        if (t.s > 0) return { ...t, s: t.s - 1 };
        if (t.m > 0) return { ...t, m: t.m - 1, s: 59 };
        if (t.h > 0) return { h: t.h - 1, m: 59, s: 59 };
        return t;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);
  const p = (n: number) => String(n).padStart(2, '0');
  return [p(time.h), p(time.m), p(time.s)];
}

export default function FlashSaleScreen() {
  const [hours, mins, secs] = useTimer(5, 30, 0);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.05, duration: 500, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1,    duration: 500, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Animated.Text style={[styles.headerTitle, { transform: [{ scale: pulseAnim }] }]}>
          Flash Sale 🔥
        </Animated.Text>
        <TouchableOpacity style={styles.filterBtn} onPress={() => router.push('/filter')}>
          <Ionicons name="options-outline" size={22} color={Colors.black} />
        </TouchableOpacity>
      </View>

      {/* Countdown Timer */}
      <LinearGradient
        colors={[Colors.danger, '#CC1A50']}
        style={styles.timerBanner}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text style={styles.timerLabel}>Ends in</Text>
        <View style={styles.timerRow}>
          {[[hours, 'HRS'], [mins, 'MIN'], [secs, 'SEC']].map(([val, lbl], i) => (
            <React.Fragment key={i}>
              <View style={styles.timerBox}>
                <Text style={styles.timerNum}>{val}</Text>
                <Text style={styles.timerUnit}>{lbl}</Text>
              </View>
              {i < 2 && <Text style={styles.timerColon}>:</Text>}
            </React.Fragment>
          ))}
        </View>
      </LinearGradient>

      {/* Products Grid */}
      <FlatList
        data={SALE_ITEMS}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={{ gap: 12 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push('/product')}
            activeOpacity={0.85}
          >
            {/* Badge */}
            <View style={styles.badge}>
              <Text style={styles.badgeText}>-{item.discount}%</Text>
            </View>
            <Image source={{ uri: item.img }} style={styles.cardImg} />
            <View style={styles.cardBody}>
              <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>
              <View style={styles.priceRow}>
                <Text style={styles.salePrice}>{item.sale}</Text>
                <Text style={styles.origPrice}>{item.original}</Text>
              </View>
              {/* Progress bar (sold indicator) */}
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${Math.min(item.sold / 500 * 100, 90)}%` as any }]} />
              </View>
              <Text style={styles.soldText}>🔥 {item.sold} sold</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: Colors.white },
  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:     { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  filterBtn:   { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  timerBanner: { marginHorizontal: 20, borderRadius: 20, paddingVertical: 16, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  timerLabel:  { fontFamily: Fonts.semibold, fontSize: 15, color: 'rgba(255,255,255,0.85)' },
  timerRow:    { flexDirection: 'row', alignItems: 'center', gap: 6 },
  timerBox:    { backgroundColor: 'rgba(0,0,0,0.25)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6, alignItems: 'center' },
  timerNum:    { fontFamily: Fonts.bold, fontSize: 20, color: Colors.white },
  timerUnit:   { fontFamily: Fonts.regular, fontSize: 9, color: 'rgba(255,255,255,0.8)', marginTop: 1 },
  timerColon:  { fontFamily: Fonts.bold, fontSize: 22, color: Colors.white },
  grid:        { paddingHorizontal: 20, paddingBottom: 32 },
  card:        { width: ITEM_W, backgroundColor: Colors.white, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border, marginBottom: 12 },
  badge:       { position: 'absolute', top: 10, left: 10, zIndex: 2, backgroundColor: Colors.danger, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  badgeText:   { fontFamily: Fonts.bold, fontSize: 12, color: Colors.white },
  cardImg:     { width: ITEM_W, height: ITEM_W * 0.9, resizeMode: 'cover' },
  cardBody:    { padding: 10 },
  cardName:    { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.black },
  priceRow:    { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  salePrice:   { fontFamily: Fonts.bold, fontSize: 15, color: Colors.danger },
  origPrice:   { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray, textDecorationLine: 'line-through' },
  progressTrack: { height: 4, backgroundColor: Colors.lightGray, borderRadius: 2, marginTop: 8, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: Colors.danger, borderRadius: 2 },
  soldText:    { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray, marginTop: 4 },
});
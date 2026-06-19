import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, Animated, Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ProductCard } from '@/components/ui/ProductCard';
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { getFlashSale, PRODUCTS } from '@/constants/Products';

const { width: W } = Dimensions.get('window');

const CATEGORIES = ['Tous', 'Vêtements', 'Chaussures', 'Sacs', 'Beauté', 'Montres'];

function useTimer(h = 5, m = 30, s = 0) {
  const [time, setTime] = useState({ h, m, s });
  useEffect(() => {
    const id = setInterval(() => {
      setTime((t) => {
        if (t.s > 0)  return { ...t, s: t.s - 1 };
        if (t.m > 0)  return { ...t, m: t.m - 1, s: 59 };
        if (t.h > 0)  return { h: t.h - 1, m: 59, s: 59 };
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
  const [activecat, setActiveCat] = useState('Tous');
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.06, duration: 500, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1,    duration: 500, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const saleProducts = getFlashSale();

  const filtered =
    activecat === 'Tous'
      ? saleProducts
      : saleProducts.filter(
          (p) =>
            p.category.toLowerCase().includes(activecat.toLowerCase()) ||
            p.subcategory.toLowerCase().includes(activecat.toLowerCase())
        );

  return (
    <SafeAreaView style={styles.safe}>

      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Animated.Text
          style={[styles.headerTitle, { transform: [{ scale: pulseAnim }] }]}
        >
          Flash Sale ⚡
        </Animated.Text>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => router.push('/filter')}
        >
          <Icon family="ion" name="options-outline" size={22} color={Colors.black} />
        </TouchableOpacity>
      </View>

      {/* ── Compte à rebours ── */}
      <LinearGradient
        colors={[Colors.danger, '#CC1A50']}
        style={styles.timerBanner}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <View style={styles.timerLeft}>
          <Text style={styles.timerLabel}>⏱ Se termine dans</Text>
          <Text style={styles.timerSub}>{filtered.length} articles disponibles</Text>
        </View>
        <View style={styles.timerRow}>
          {[
            [hours, 'H'],
            [mins,  'M'],
            [secs,  'S'],
          ].map(([val, lbl], i) => (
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

      {/* ── Filtre catégories ── */}
      <FlatList
        horizontal
        data={CATEGORIES}
        keyExtractor={(c) => c}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cats}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.catChip, activecat === item && styles.catChipOn]}
            onPress={() => setActiveCat(item)}
          >
            <Text
              style={[
                styles.catText,
                activecat === item && styles.catTextOn,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* ── Grille produits — ProductCard partagé ── */}
      <FlatList
        data={filtered}
        numColumns={2}
        keyExtractor={(p) => p.id}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={{ gap: 12 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🏷️</Text>
            <Text style={styles.emptyText}>
              Aucun article en promo dans cette catégorie
            </Text>
            <TouchableOpacity
              onPress={() => setActiveCat('Tous')}
              style={styles.resetBtn}
            >
              <Text style={styles.resetText}>Voir tous les articles</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }) => (
          // ✅ ProductCard gère wishlist + panier + navigation automatiquement
          <ProductCard item={item} showAddCart style={{ marginBottom: 12 }} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: Colors.white },
  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  iconBtn:     { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  timerBanner: { marginHorizontal: 20, borderRadius: 20, paddingVertical: 16, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  timerLeft:   {},
  timerLabel:  { fontFamily: Fonts.semibold, fontSize: 14, color: 'rgba(255,255,255,0.9)' },
  timerSub:    { fontFamily: Fonts.regular, fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 3 },
  timerRow:    { flexDirection: 'row', alignItems: 'center', gap: 5 },
  timerBox:    { backgroundColor: 'rgba(0,0,0,0.25)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6, alignItems: 'center', minWidth: 44 },
  timerNum:    { fontFamily: Fonts.bold, fontSize: 20, color: Colors.white },
  timerUnit:   { fontFamily: Fonts.regular, fontSize: 9, color: 'rgba(255,255,255,0.8)', marginTop: 1 },
  timerColon:  { fontFamily: Fonts.bold, fontSize: 22, color: Colors.white },
  cats:        { paddingHorizontal: 20, gap: 8, paddingBottom: 14 },
  catChip:     { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 20, backgroundColor: Colors.lightGray, borderWidth: 1.5, borderColor: 'transparent' },
  catChipOn:   { backgroundColor: Colors.danger, borderColor: Colors.danger },
  catText:     { fontFamily: Fonts.medium, fontSize: 13, color: Colors.gray },
  catTextOn:   { color: Colors.white, fontFamily: Fonts.bold },
  grid:        { paddingHorizontal: 20, paddingBottom: 40 },
  empty:       { alignItems: 'center', paddingTop: 60, paddingHorizontal: 32 },
  emptyIcon:   { fontSize: 48, marginBottom: 12 },
  emptyText:   { fontFamily: Fonts.semibold, fontSize: 15, color: Colors.gray, textAlign: 'center', marginBottom: 16 },
  resetBtn:    { backgroundColor: Colors.danger, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 20 },
  resetText:   { fontFamily: Fonts.bold, fontSize: 14, color: Colors.white },
});
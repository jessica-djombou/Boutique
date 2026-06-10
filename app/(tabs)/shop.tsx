import { Colors } from '@/constants/Colors';
import { IMAGES } from '@/constants/Images';
import { Fonts, FontSizes } from '@/constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Dimensions,
    FlatList,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: W } = Dimensions.get('window');

const CATEGORIES = [
  { id: '1', label: 'Clothing',  img: IMAGES.clothing, count: 119 },
  { id: '2', label: 'Shoes',     img: IMAGES.shoes,    count: 53  },
  { id: '3', label: 'Bags',      img: IMAGES.bags,     count: 87  },
  { id: '4', label: 'Lingerie',  img: IMAGES.lingerie, count: 218 },
  { id: '5', label: 'Watches',   img: IMAGES.watches,  count: 218 },
  { id: '6', label: 'Hoodies',   img: IMAGES.hoodies,  count: 218 },
];

const TOP_PRODUCTS = [
  { id: '1', img: IMAGES.product1, price: '$29.99' },
  { id: '2', img: IMAGES.product2, price: '$89.00' },
  { id: '3', img: IMAGES.product3, price: '$14.50' },
  { id: '4', img: IMAGES.watches,  price: '$199.00' },
];

export default function ShopScreen() {
  const [search, setSearch] = useState('');

  const filtered = CATEGORIES.filter((c) =>
    c.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ─── Header ─── */}
        <View style={styles.header}>
          <Text style={styles.title}>Shop</Text>
          <View style={styles.searchRow}>
            <View style={styles.searchBox}>
              <Ionicons name="search-outline" size={18} color={Colors.gray} style={{ marginRight: 8 }} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search"
                placeholderTextColor={Colors.mediumGray}
                value={search}
                onChangeText={setSearch}
              />
            </View>
            <TouchableOpacity style={styles.cameraBtn}>
              <Ionicons name="camera-outline" size={22} color={Colors.black} />
            </TouchableOpacity>
          </View>
        </View>

        {/* ─── Big Sale Banner ─── */}
        <View style={styles.bannerWrap}>
          <Image source={{ uri: IMAGES.saleBanner }} style={styles.bannerBg} />
          <View style={styles.bannerOverlay} />
          <View style={styles.bannerContent}>
            <View style={styles.saleBadge}>
              <Text style={styles.saleBadgeText}>Big Sale</Text>
              <Text style={styles.salePercent}>Up to 50%</Text>
            </View>
            <TouchableOpacity style={styles.shopNowBtn}>
              <Text style={styles.shopNowText}>Shop Now</Text>
            </TouchableOpacity>
          </View>
          {/* Dots indicator */}
          <View style={styles.bannerDots}>
            {[0, 1, 2].map((i) => (
              <View key={i} style={[styles.bDot, i === 0 && styles.bDotActive]} />
            ))}
          </View>
        </View>

        {/* ─── Categories ─── */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity style={styles.seeAllBtn}>
            <Text style={styles.seeAllText}>See All</Text>
            <Ionicons name="arrow-forward" size={14} color={Colors.white} />
          </TouchableOpacity>
        </View>
        <View style={styles.catGrid}>
          {filtered.map((cat) => (
            <TouchableOpacity key={cat.id} style={styles.catCard}>
              <Image source={{ uri: cat.img }} style={styles.catImg} />
              <View style={styles.catOverlay} />
              <Text style={styles.catLabel}>{cat.label}</Text>
              <Text style={styles.catCount}>{cat.count}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ─── Top Products ─── */}
        <Text style={[styles.sectionTitle, { paddingHorizontal: 20, marginBottom: 12 }]}>
          Top Products
        </Text>
        <FlatList
          horizontal
          data={TOP_PRODUCTS}
          keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.topList}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.topCard}>
              <Image source={{ uri: item.img }} style={styles.topImg} />
              <Text style={styles.topPrice}>{item.price}</Text>
            </TouchableOpacity>
          )}
        />

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: Colors.white },
  header:        { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  title:         { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black, marginBottom: 12 },
  searchRow:     { flexDirection: 'row', gap: 10, alignItems: 'center' },
  searchBox:     { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.lightGray, borderRadius: 14, paddingHorizontal: 14, height: 48 },
  searchInput:   { flex: 1, fontFamily: Fonts.regular, fontSize: 15, color: Colors.black },
  cameraBtn:     { width: 48, height: 48, borderRadius: 14, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  bannerWrap:    { marginHorizontal: 20, borderRadius: 20, overflow: 'hidden', height: 140, marginBottom: 24 },
  bannerBg:      { ...StyleSheet.absoluteFillObject, resizeMode: 'cover' },
  bannerOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.3)' },
bannerContent: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 },
saleBadge:     { backgroundColor: '#FF9500', borderRadius: 12, padding: 12 },
saleBadgeText: { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
salePercent:   { fontFamily: Fonts.regular, fontSize: 12, color: Colors.white },
shopNowBtn:    { backgroundColor: Colors.white, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
shopNowText:   { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.black },
bannerDots:    { position: 'absolute', bottom: 10, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 5 },
bDot:          { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.5)' },
bDotActive:    { width: 14, backgroundColor: Colors.white },
sectionRow:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 14 },
sectionTitle:  { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black },
seeAllBtn:     { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: Colors.primary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
seeAllText:    { fontFamily: Fonts.semibold, fontSize: 12, color: Colors.white },
catGrid:       { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 10, marginBottom: 24 },
catCard:       { width: (W - 42) / 2, height: 110, borderRadius: 16, overflow: 'hidden', justifyContent: 'flex-end', padding: 12 },
catImg:        { ...StyleSheet.absoluteFillObject, resizeMode: 'cover' },
catOverlay:    { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.35)' },
catLabel:      { fontFamily: Fonts.bold, fontSize: 14, color: Colors.white },
catCount:      { fontFamily: Fonts.regular, fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
topList:       { paddingLeft: 20, paddingRight: 8, paddingBottom: 8, gap: 12 },
topCard:       { width: 100, alignItems: 'center' },
topImg:        { width: 90, height: 90, borderRadius: 45, marginBottom: 8 },
topPrice:      { fontFamily: Fonts.bold, fontSize: 13, color: Colors.black },
});
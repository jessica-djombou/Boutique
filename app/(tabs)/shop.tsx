import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  FlatList, Image, Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ProductCard } from '@/components/ui/ProductCard';
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import {
  PRODUCTS, CATEGORIES_LIST, CATEGORY_IMAGES,
  getFeatured, getTrending, getNew, getSale,
} from '@/constants/Products';

const { width: W } = Dimensions.get('window');

const BANNERS = [
  {
    id: '1',
    gradient: ['#1A3FCC', '#3B5EF8'] as [string, string],
    title: 'Big Sale 🔥',
    sub: "Jusqu'à 50% de réduction",
    img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&q=80',
    route: '/flash-sale',
  },
  {
    id: '2',
    gradient: ['#CC1A50', '#FF2D78'] as [string, string],
    title: 'Nouveautés 🆕',
    sub: 'Dernières arrivées',
    img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=700&q=80',
    route: '/shop-clothing',
  },
  {
    id: '3',
    gradient: ['#1A6B2C', '#2ECC71'] as [string, string],
    title: 'Éco Mode 🌱',
    sub: 'Mode durable',
    img: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=700&q=80',
    route: '/shop-clothing',
  },
];

function SectionHeader({
  title,
  onSeeAll,
}: {
  title: string;
  onSeeAll?: () => void;
}) {
  return (
    <View style={styles.sectionRow}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {onSeeAll && (
        <TouchableOpacity style={styles.seeAllBtn} onPress={onSeeAll}>
          <Text style={styles.seeAllText}>Voir tout</Text>
          <Icon family="ion" name="chevron-forward" size={13} color={Colors.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
}

export default function ShopScreen() {
  const [bannerIdx, setBannerIdx] = useState(0);
  const [activeCat, setActiveCat] = useState('all');

  const featured    = getFeatured().slice(0, 8);
  const trending    = getTrending().slice(0, 8);
  const newArrivals = getNew().slice(0, 8);
  const onSale      = getSale().slice(0, 8);

  return (
    <SafeAreaView style={styles.safe}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greet}>Découvrir</Text>
          <Text style={styles.title}>Shop</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => router.push('/search')}
          >
            <Icon family="ion" name="search-outline" size={22} color={Colors.black} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => router.push('/search')}
          >
            <Icon family="ion" name="camera-outline" size={22} color={Colors.black} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Bannière Carousel ── */}
        <View style={styles.bannerArea}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) =>
              setBannerIdx(
                Math.round(e.nativeEvent.contentOffset.x / (W - 40))
              )
            }
          >
            {BANNERS.map((b) => (
              <TouchableOpacity
                key={b.id}
                style={[styles.banner, { width: W - 40 }]}
                onPress={() => router.push(b.route as any)}
                activeOpacity={0.9}
              >
                <Image source={{ uri: b.img }} style={styles.bannerImg} />
                <LinearGradient
                  colors={[...b.gradient, 'transparent']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.bannerGrad}
                >
                  <Text style={styles.bannerTitle}>{b.title}</Text>
                  <Text style={styles.bannerSub}>{b.sub}</Text>
                  <View style={styles.shopNow}>
                    <Text style={styles.shopNowText}>Acheter</Text>
                    <Icon
                      family="ion"
                      name="arrow-forward"
                      size={14}
                      color={Colors.white}
                    />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <View style={styles.bannerDots}>
            {BANNERS.map((_, i) => (
              <View
                key={i}
                style={[styles.bDot, i === bannerIdx && styles.bDotOn]}
              />
            ))}
          </View>
        </View>

        {/* ── Bannière LIVE ── */}
        <TouchableOpacity
          style={styles.liveBanner}
          onPress={() => router.push('/live')}
        >
          <View style={styles.livePulse} />
          <Text style={styles.liveText}>● LIVE EN COURS</Text>
          <Text style={styles.liveSub}>Shoppe Live • 2.4K spectateurs</Text>
          <Icon
            family="ion"
            name="chevron-forward"
            size={16}
            color={Colors.white}
            style={{ marginLeft: 'auto' }}
          />
        </TouchableOpacity>

        {/* ── Catégories chips ── */}
        <SectionHeader
          title="Catégories"
          onSeeAll={() =>
            router.push({ pathname: '/shop-clothing', params: { category: 'All' } })
          }
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catScroll}
        >
          {CATEGORIES_LIST.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.catChip,
                activeCat === cat.id && styles.catChipOn,
              ]}
              onPress={() => {
                setActiveCat(cat.id);
                if (cat.id !== 'all') {
                  router.push({
                    pathname: '/shop-clothing',
                    params: { category: cat.label },
                  });
                }
              }}
            >
              <Icon
                family={cat.family as any}
                name={cat.icon}
                size={15}
                color={activeCat === cat.id ? Colors.white : Colors.primary}
              />
              <Text
                style={[
                  styles.catChipText,
                  activeCat === cat.id && styles.catChipTextOn,
                ]}
              >
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ── Grille catégories visuelles ── */}
        <View style={styles.catGrid}>
          {Object.entries(CATEGORY_IMAGES).slice(0, 6).map(([key, img]) => (
            <TouchableOpacity
              key={key}
              style={styles.catCard}
              onPress={() =>
                router.push({
                  pathname: '/shop-clothing',
                  params: { category: key },
                })
              }
            >
              <Image source={{ uri: img }} style={styles.catImg} />
              <View style={styles.catOverlay} />
              <Text style={styles.catLabel}>{key}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Featured ── */}
        <SectionHeader
          title="✨ À la Une"
          onSeeAll={() => router.push('/shop-clothing')}
        />
        <FlatList
          horizontal
          data={featured}
          keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item }) => (
            <ProductCard item={item} width={160} />
          )}
        />

        {/* ── Flash Sale countdown ── */}
        <TouchableOpacity
          style={styles.flashBanner}
          onPress={() => router.push('/flash-sale')}
        >
          <View style={styles.flashLeft}>
            <Text style={styles.flashTitle}>⚡ Flash Sale</Text>
            <Text style={styles.flashSub}>
              {onSale.length} articles en promotion
            </Text>
          </View>
          <View style={styles.flashTimer}>
            {['05', '30', '00'].map((v, i) => (
              <React.Fragment key={i}>
                <View style={styles.timerBox}>
                  <Text style={styles.timerNum}>{v}</Text>
                </View>
                {i < 2 && <Text style={styles.timerColon}>:</Text>}
              </React.Fragment>
            ))}
          </View>
          <Icon
            family="ion"
            name="chevron-forward"
            size={18}
            color={Colors.white}
          />
        </TouchableOpacity>

        {/* ── On Sale ── */}
        <SectionHeader
          title="🔥 En Promo"
          onSeeAll={() => router.push('/flash-sale')}
        />
        <FlatList
          horizontal
          data={onSale}
          keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item }) => (
            <ProductCard item={item} width={160} />
          )}
        />

        {/* ── Trending ── */}
        <SectionHeader
          title="📈 Tendances"
          onSeeAll={() =>
            router.push({
              pathname: '/shop-clothing',
              params: { category: 'Trending' },
            })
          }
        />
        <FlatList
          horizontal
          data={trending}
          keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item }) => (
            <ProductCard item={item} width={160} />
          )}
        />

        {/* ── Nouveautés ── */}
        <SectionHeader
          title="🆕 Nouveautés"
          onSeeAll={() =>
            router.push({
              pathname: '/shop-clothing',
              params: { category: 'New' },
            })
          }
        />
        <FlatList
          horizontal
          data={newArrivals}
          keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item }) => (
            <ProductCard item={item} width={160} />
          )}
        />

        {/* ── Explorer tout — grille ── */}
        <SectionHeader
          title="🛍️ Explorer tout"
          onSeeAll={() => router.push('/shop-clothing')}
        />
        <View style={styles.exploreGrid}>
          {PRODUCTS.slice(0, 12).map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: Colors.white },
  header:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 14 },
  greet:        { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray },
  title:        { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black },
  headerRight:  { flexDirection: 'row', gap: 8, marginTop: 4 },
  iconBtn:      { width: 42, height: 42, borderRadius: 21, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  bannerArea:   { marginHorizontal: 20, marginBottom: 12 },
  banner:       { height: 155, borderRadius: 22, overflow: 'hidden', marginRight: 10 },
  bannerImg:    { ...StyleSheet.absoluteFillObject, resizeMode: 'cover' } as any,
  bannerGrad:   { ...StyleSheet.absoluteFillObject, justifyContent: 'center', paddingLeft: 22, paddingRight: '42%' } as any,
  bannerTitle:  { fontFamily: Fonts.bold, fontSize: 20, color: Colors.white, lineHeight: 24 },
  bannerSub:    { fontFamily: Fonts.regular, fontSize: 12, color: 'rgba(255,255,255,0.88)', marginTop: 4 },
  shopNow:      { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 10, backgroundColor: 'rgba(255,255,255,0.22)', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 },
  shopNowText:  { fontFamily: Fonts.semibold, fontSize: 12, color: Colors.white },
  bannerDots:   { flexDirection: 'row', justifyContent: 'center', gap: 5, marginTop: 10 },
  bDot:         { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.lightGray },
  bDotOn:       { width: 18, backgroundColor: Colors.primary },
  liveBanner:   { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 20, backgroundColor: Colors.danger, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, marginBottom: 18 },
  livePulse:    { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.white },
  liveText:     { fontFamily: Fonts.bold, fontSize: 13, color: Colors.white },
  liveSub:      { fontFamily: Fonts.regular, fontSize: 12, color: 'rgba(255,255,255,0.8)' },
  catScroll:    { paddingHorizontal: 20, gap: 8, paddingBottom: 14 },
  catChip:      { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, backgroundColor: Colors.primaryLight, borderWidth: 1.5, borderColor: 'transparent' },
  catChipOn:    { backgroundColor: Colors.primary },
  catChipText:  { fontFamily: Fonts.medium, fontSize: 12, color: Colors.primary },
  catChipTextOn:{ color: Colors.white },
  catGrid:      { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 10, marginBottom: 18 },
  catCard:      { width: (W - 42) / 3, height: 85, borderRadius: 14, overflow: 'hidden', justifyContent: 'flex-end', padding: 8 },
  catImg:       { ...StyleSheet.absoluteFillObject, resizeMode: 'cover' } as any,
  catOverlay:   { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.36)' } as any,
  catLabel:     { fontFamily: Fonts.bold, fontSize: 11, color: Colors.white },
  hList:        { paddingLeft: 20, paddingRight: 8, gap: 12, paddingBottom: 8 },
  flashBanner:  { flexDirection: 'row', alignItems: 'center', gap: 14, marginHorizontal: 20, backgroundColor: Colors.primary, borderRadius: 18, padding: 16, marginBottom: 16 },
  flashLeft:    { flex: 1 },
  flashTitle:   { fontFamily: Fonts.bold, fontSize: 17, color: Colors.white },
  flashSub:     { fontFamily: Fonts.regular, fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  flashTimer:   { flexDirection: 'row', alignItems: 'center', gap: 4 },
  timerBox:     { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 5 },
  timerNum:     { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
  timerColon:   { fontFamily: Fonts.bold, fontSize: 18, color: Colors.white },
  sectionRow:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 12 },
  sectionTitle: { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black },
  seeAllBtn:    { flexDirection: 'row', alignItems: 'center', gap: 3 },
  seeAllText:   { fontFamily: Fonts.medium, fontSize: 13, color: Colors.primary },
  exploreGrid:  { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, gap: 12 },
});
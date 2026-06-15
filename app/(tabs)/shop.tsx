import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import {
  CATEGORIES_LIST, CATEGORY_IMAGES,
  getFeatured,
  getNew, getSale,
  getTrending,
  PRODUCTS,
  type Product,
} from '@/constants/Products';
import { Fonts, FontSizes } from '@/constants/Typography';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  FlatList, Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: W } = Dimensions.get('window');

const BANNERS = [
  { id: '1', gradient: ['#1A3FCC','#3B5EF8'] as [string,string], title: 'Big Sale 🔥', sub: 'Up to 50% off', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&q=80' },
  { id: '2', gradient: ['#CC1A50','#FF2D78'] as [string,string], title: 'New In 🆕',  sub: 'Fresh arrivals',  img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=700&q=80' },
  { id: '3', gradient: ['#1A6B2C','#2ECC71'] as [string,string], title: 'Eco Mode 🌱', sub: 'Sustainable fashion', img: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=700&q=80' },
];

function ProductCard({ item, onPress }: { item: Product; onPress: () => void }) {
  const discount = item.oldPrice ? Math.round((item.oldPrice - item.price) / item.oldPrice * 100) : 0;
  return (
    <TouchableOpacity style={pc.card} onPress={onPress} activeOpacity={0.88}>
      <View style={pc.imgWrap}>
        <Image source={{ uri: item.images[0] }} style={pc.img} />
        {discount > 0 && (
          <View style={pc.discBadge}><Text style={pc.discText}>-{discount}%</Text></View>
        )}
        {item.isNew && !item.isSale && (
          <View style={pc.newBadge}><Text style={pc.newText}>NEW</Text></View>
        )}
        <TouchableOpacity style={pc.favBtn}>
          <Icon family="ion" name="heart-outline" size={16} color={Colors.gray} />
        </TouchableOpacity>
      </View>
      <View style={pc.info}>
        <Text style={pc.brand}>{item.brand}</Text>
        <Text style={pc.name} numberOfLines={2}>{item.name}</Text>
        <View style={pc.priceRow}>
          <Text style={pc.price}>${item.price}</Text>
          {item.oldPrice && <Text style={pc.oldPrice}>${item.oldPrice}</Text>}
        </View>
        <View style={pc.ratingRow}>
          <Icon family="fa5" name="star" size={10} color="#FFB800" />
          <Text style={pc.rating}>{item.rating} ({item.reviews})</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const pc = StyleSheet.create({
  card:     { width: (W - 52) / 2 },
  imgWrap:  { width: '100%', height: (W - 52) / 2 * 1.2, borderRadius: 16, overflow: 'hidden', backgroundColor: Colors.lightGray },
  img:      { width: '100%', height: '100%', resizeMode: 'cover' },
  discBadge:{ position: 'absolute', top: 9, left: 9, backgroundColor: Colors.danger, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8 },
  discText: { fontFamily: Fonts.bold, fontSize: 11, color: Colors.white },
  newBadge: { position: 'absolute', top: 9, left: 9, backgroundColor: Colors.success, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8 },
  newText:  { fontFamily: Fonts.bold, fontSize: 11, color: Colors.white },
  favBtn:   { position: 'absolute', top: 9, right: 9, width: 30, height: 30, borderRadius: 15, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center' },
  info:     { paddingTop: 8 },
  brand:    { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
  name:     { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.black, lineHeight: 17, marginTop: 2 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 5 },
  price:    { fontFamily: Fonts.bold, fontSize: 15, color: Colors.primary },
  oldPrice: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray, textDecorationLine: 'line-through' },
  ratingRow:{ flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 3 },
  rating:   { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
});

export default function ShopScreen() {
  const [activeCat, setActiveCat] = useState('all');
  const [bannerIdx, setBannerIdx] = useState(0);
  const featured  = getFeatured().slice(0, 6);
  const trending  = getTrending().slice(0, 8);
  const newArrivals = getNew().slice(0, 8);
  const onSale    = getSale().slice(0, 8);

  const goProduct = (item: Product) =>
    router.push({ pathname: '/product', params: { id: item.id } });

  return (
    <SafeAreaView style={styles.safe}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greet}>Discover</Text>
          <Text style={styles.title}>Shop</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/search')}>
            <Icon family="ion" name="search-outline" size={22} color={Colors.black} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/search')}>
            <Icon family="ion" name="camera-outline" size={22} color={Colors.black} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Banner Carousel ── */}
        <View style={styles.bannerArea}>
          <ScrollView
            horizontal pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={e => setBannerIdx(Math.round(e.nativeEvent.contentOffset.x / (W - 40)))}
          >
            {BANNERS.map((b) => (
              <TouchableOpacity
                key={b.id}
                style={[styles.banner, { width: W - 40 }]}
                onPress={() => b.id === '1' ? router.push('/flash-sale') : router.push('/shop-clothing')}
                activeOpacity={0.9}
              >
                <Image source={{ uri: b.img }} style={styles.bannerImg} />
                <LinearGradient colors={[...b.gradient, 'transparent']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.bannerGrad}>
                  <Text style={styles.bannerTitle}>{b.title}</Text>
                  <Text style={styles.bannerSub}>{b.sub}</Text>
                  <View style={styles.shopNow}>
                    <Text style={styles.shopNowText}>Shop Now</Text>
                    <Icon family="ion" name="arrow-forward" size={14} color={Colors.white} />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <View style={styles.bannerDots}>
            {BANNERS.map((_, i) => (
              <View key={i} style={[styles.bDot, i === bannerIdx && styles.bDotOn]} />
            ))}
          </View>
        </View>

        {/* ── LIVE Banner ── */}
        <TouchableOpacity style={styles.liveBanner} onPress={() => router.push('/live')}>
          <View style={styles.livePulse} />
          <Text style={styles.liveText}>● LIVE NOW</Text>
          <Text style={styles.liveSub}>Shoppe Live • 2.4K viewers</Text>
          <Icon family="ion" name="chevron-forward" size={16} color={Colors.white} style={{ marginLeft: 'auto' }} />
        </TouchableOpacity>

        {/* ── Catégories ── */}
        <SectionHeader title="Categories" onSeeAll={() => router.push('/shop-clothing')} />
        <ScrollView
          horizontal showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catScroll}
        >
          {CATEGORIES_LIST.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[styles.catChip, activeCat === cat.id && styles.catChipOn]}
              onPress={() => {
                setActiveCat(cat.id);
                if (cat.id !== 'all') {
                  router.push({ pathname: '/shop-clothing', params: { category: cat.label } });
                }
              }}
            >
              <Icon
                family={cat.family as any}
                name={cat.icon}
                size={16}
                color={activeCat === cat.id ? Colors.white : Colors.primary}
              />
              <Text style={[styles.catChipText, activeCat === cat.id && styles.catChipTextOn]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ── Grille Catégories visuelles ── */}
        <View style={styles.catGrid}>
          {Object.entries(CATEGORY_IMAGES).slice(0, 6).map(([key, img]) => (
            <TouchableOpacity
              key={key}
              style={styles.catCard}
              onPress={() => router.push({ pathname: '/shop-clothing', params: { category: key } })}
            >
              <Image source={{ uri: img }} style={styles.catImg} />
              <View style={styles.catOverlay} />
              <Text style={styles.catCardLabel}>{key}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Featured ── */}
        <SectionHeader title="✨ Featured" onSeeAll={() => router.push('/shop-clothing')} />
        <FlatList
          horizontal data={featured} keyExtractor={p => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item }) => (
            <ProductCard item={item} onPress={() => goProduct(item)} />
          )}
        />

        {/* ── Flash Sale countdown ── */}
        <TouchableOpacity style={styles.flashBanner} onPress={() => router.push('/flash-sale')}>
          <View style={styles.flashLeft}>
            <Text style={styles.flashTitle}>⚡ Flash Sale</Text>
            <Text style={styles.flashSub}>{onSale.length} articles en promotion</Text>
          </View>
          <View style={styles.flashTimer}>
            {['05', '30', '00'].map((v, i) => (
              <React.Fragment key={i}>
                <View style={styles.timerBox}><Text style={styles.timerNum}>{v}</Text></View>
                {i < 2 && <Text style={styles.timerColon}>:</Text>}
              </React.Fragment>
            ))}
          </View>
          <Icon family="ion" name="chevron-forward" size={18} color={Colors.white} />
        </TouchableOpacity>

        {/* ── On Sale ── */}
        <SectionHeader title="🔥 On Sale" onSeeAll={() => router.push('/flash-sale')} />
        <FlatList
          horizontal data={onSale} keyExtractor={p => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item }) => (
            <ProductCard item={item} onPress={() => goProduct(item)} />
          )}
        />

        {/* ── Trending ── */}
        <SectionHeader title="📈 Trending" onSeeAll={() => router.push({ pathname: '/shop-clothing', params: { category: 'Trending' } })} />
        <FlatList
          horizontal data={trending} keyExtractor={p => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item }) => (
            <ProductCard item={item} onPress={() => goProduct(item)} />
          )}
        />

        {/* ── New Arrivals ── */}
        <SectionHeader title="🆕 New Arrivals" onSeeAll={() => router.push({ pathname: '/shop-clothing', params: { category: 'New' } })} />
        <FlatList
          horizontal data={newArrivals} keyExtractor={p => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item }) => (
            <ProductCard item={item} onPress={() => goProduct(item)} />
          )}
        />

        {/* ── Grille "Explore All" ── */}
        <SectionHeader title="🛍️ Explore All" onSeeAll={() => router.push('/shop-clothing')} />
        <View style={styles.exploreGrid}>
          {PRODUCTS.slice(0, 12).map((item) => (
            <ProductCard key={item.id} item={item} onPress={() => goProduct(item)} />
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function SectionHeader({ title, onSeeAll }: { title: string; onSeeAll?: () => void }) {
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

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: Colors.white },
  header:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 14 },
  greet:        { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray },
  title:        { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black },
  headerRight:  { flexDirection: 'row', gap: 8, marginTop: 4 },
  iconBtn:      { width: 42, height: 42, borderRadius: 21, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  bannerArea:   { marginHorizontal: 20, marginBottom: 12 },
  banner:       { height: 155, borderRadius: 22, overflow: 'hidden', marginRight: 10 },
  bannerImg:    { ...StyleSheet.absoluteFillObject as any, resizeMode: 'cover' },
  bannerGrad:   { ...StyleSheet.absoluteFillObject as any, justifyContent: 'center', paddingLeft: 22, paddingRight: '45%' },
  bannerTitle:  { fontFamily: Fonts.bold, fontSize: 22, color: Colors.white, lineHeight: 26 },
  bannerSub:    { fontFamily: Fonts.regular, fontSize: 13, color: 'rgba(255,255,255,0.88)', marginTop: 4 },
  shopNow:      { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 10, backgroundColor: 'rgba(255,255,255,0.22)', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 },
  shopNowText:  { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.white },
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
  catChipText:  { fontFamily: Fonts.medium, fontSize: 13, color: Colors.primary },
  catChipTextOn:{ color: Colors.white },
  catGrid:      { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 10, marginBottom: 18 },
  catCard:      { width: (W - 42) / 3, height: 85, borderRadius: 14, overflow: 'hidden', justifyContent: 'flex-end', padding: 8 },
  catImg:       { ...StyleSheet.absoluteFillObject as any, resizeMode: 'cover' },
  catOverlay:   { ...StyleSheet.absoluteFillObject as any, backgroundColor: 'rgba(0,0,0,0.36)' },
  catCardLabel: { fontFamily: Fonts.bold, fontSize: 11, color: Colors.white },
  hList:        { paddingLeft: 20, paddingRight: 8, gap: 12 },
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
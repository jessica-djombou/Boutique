import { Colors } from '@/constants/Colors';
import { IMAGES } from '@/constants/Images';
import { Fonts, FontSizes } from '@/constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Dimensions,
    Image, ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: W } = Dimensions.get('window');

const IMGS    = [IMAGES.product1, IMAGES.product2, IMAGES.clothing, IMAGES.story1];
const SIZES   = ['XS', 'S', 'M', 'L', 'XL'];
const COLORS  = ['#2C2C2E', '#FF2D78', '#3B5EF8', '#34C759'];
const REVIEWS = [
  { id: '1', user: 'Sarah K.',  rating: 5, text: 'Amazing quality! Exactly as pictured.', avatar: IMAGES.recent1, date: '2 days ago' },
  { id: '2', user: 'Emma L.',   rating: 4, text: 'Great product, fast delivery.',         avatar: IMAGES.recent2, date: '1 week ago' },
  { id: '3', user: 'Maria D.',  rating: 5, text: 'Absolutely love it! Will buy again.', avatar: IMAGES.recent3, date: '2 weeks ago' },
];

export default function ProductScreen() {
  const [imgIdx,    setImgIdx]    = useState(0);
  const [size,      setSize]      = useState('M');
  const [color,     setColor]     = useState(COLORS[0]);
  const [qty,       setQty]       = useState(1);
  const [fav,       setFav]       = useState(false);
  const [tab,       setTab]       = useState<'desc' | 'reviews'>('desc');

  const price = 32;
  const total = (price * qty).toFixed(2);

  return (
    <View style={styles.container}>
      {/* ─── Image Carousel ─── */}
      <View style={styles.imgArea}>
        <Image source={{ uri: IMGS[imgIdx] }} style={styles.mainImg} />
        <LinearGradient
          colors={['rgba(0,0,0,0.25)', 'transparent']}
          style={styles.imgGrad}
        />
        {/* Controls */}
        <SafeAreaView style={styles.imgTop}>
          <TouchableOpacity style={styles.circBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={20} color={Colors.black} />
          </TouchableOpacity>
          <View style={styles.imgTopRight}>
            <TouchableOpacity style={styles.circBtn}>
              <Ionicons name="share-outline" size={20} color={Colors.black} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.circBtn} onPress={() => setFav(!fav)}>
              <Ionicons
                name={fav ? 'heart' : 'heart-outline'}
                size={20}
                color={fav ? Colors.danger : Colors.black}
              />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
        {/* Thumbnails */}
        <View style={styles.thumbs}>
          {IMGS.map((img, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.thumb, i === imgIdx && styles.thumbActive]}
              onPress={() => setImgIdx(i)}
            >
              <Image source={{ uri: img }} style={styles.thumbImg} />
            </TouchableOpacity>
          ))}
        </View>
        {/* Dots */}
        <View style={styles.dots}>
          {IMGS.map((_, i) => (
            <View key={i} style={[styles.dot, i === imgIdx && styles.dotActive]} />
          ))}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
        {/* ─── Info ─── */}
        <View style={styles.infoRow}>
          <View style={{ flex: 1, marginRight: 12 }}>
            <Text style={styles.brand}>Shoppe Original</Text>
            <Text style={styles.name}>Summer Collection Dress</Text>
            <View style={styles.stars}>
              {[1,2,3,4,5].map((s) => (
                <Ionicons key={s} name="star" size={13} color="#FFB800" />
              ))}
              <Text style={styles.starsText}>4.8 (325)</Text>
            </View>
          </View>
          <View>
            <Text style={styles.price}>${price}.00</Text>
            <Text style={styles.oldPrice}>$45.00</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* ─── Colors ─── */}
        <Text style={styles.label}>Color</Text>
        <View style={styles.colorRow}>
          {COLORS.map((c) => (
            <TouchableOpacity
              key={c}
              style={[
                styles.colorDot,
                { backgroundColor: c },
                color === c && styles.colorSel,
                c === '#FFFFFF' && { borderColor: Colors.border, borderWidth: 1.5 },
              ]}
              onPress={() => setColor(c)}
            >
              {color === c && <Ionicons name="checkmark" size={14} color={c === '#FFFFFF' ? Colors.black : Colors.white} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* ─── Sizes ─── */}
        <Text style={styles.label}>Size</Text>
        <View style={styles.sizeRow}>
          {SIZES.map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.sizeBtn, size === s && styles.sizeBtnOn]}
              onPress={() => setSize(s)}
            >
              <Text style={[styles.sizeText, size === s && styles.sizeTextOn]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ─── Quantity ─── */}
        <View style={styles.qtyRow}>
          <Text style={styles.label}>Quantity</Text>
          <View style={styles.qtyCtrl}>
            <TouchableOpacity style={styles.qBtn} onPress={() => setQty(Math.max(1, qty - 1))}>
              <Ionicons name="remove" size={18} color={Colors.black} />
            </TouchableOpacity>
            <Text style={styles.qNum}>{qty}</Text>
            <TouchableOpacity style={[styles.qBtn, styles.qBtnOn]} onPress={() => setQty(qty + 1)}>
              <Ionicons name="add" size={18} color={Colors.white} />
            </TouchableOpacity>
          </View>
        </View>

        {/* ─── Description / Reviews Tabs ─── */}
        <View style={styles.tabs}>
          {(['desc', 'reviews'] as const).map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.tab, tab === t && styles.tabOn]}
              onPress={() => setTab(t)}
            >
              <Text style={[styles.tabText, tab === t && styles.tabTextOn]}>
                {t === 'desc' ? 'Description' : `Reviews (${REVIEWS.length})`}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {tab === 'desc' ? (
          <Text style={styles.desc}>
            Beautiful summer dress made from 100% organic cotton. Perfect for warm occasions.
            Features a flattering A-line silhouette, adjustable straps, and a stunning floral print.
            Available in multiple sizes and colors. Machine washable at 30°C.
            {'\n\n'}Material: 100% Organic Cotton{'\n'}Care: Machine wash 30°C{'\n'}Made in: Portugal
          </Text>
        ) : (
          <View>
            {REVIEWS.map((r) => (
              <View key={r.id} style={styles.reviewCard}>
                <View style={styles.reviewTop}>
                  <Image source={{ uri: r.avatar }} style={styles.reviewAvatar} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.reviewUser}>{r.user}</Text>
                    <View style={styles.reviewStars}>
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Ionicons key={i} name="star" size={12} color="#FFB800" />
                      ))}
                    </View>
                  </View>
                  <Text style={styles.reviewDate}>{r.date}</Text>
                </View>
                <Text style={styles.reviewText}>{r.text}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* ─── Bottom Bar ─── */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.cartIconBtn}>
          <Ionicons name="bag-outline" size={22} color={Colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buyBtn}
          onPress={() => router.push('/search')}
        >
          <Text style={styles.buyText}>Add to Cart — ${total}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:  { flex: 1, backgroundColor: Colors.white },
  imgArea:    { height: W * 1.05 },
  mainImg:    { width: W, height: W * 1.05, resizeMode: 'cover' },
  imgGrad:    { position: 'absolute', top: 0, left: 0, right: 0, height: 100 },
  imgTop:     { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16 },
  imgTopRight: { flexDirection: 'row', gap: 8 },
  circBtn:    { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6, elevation: 3 },
  thumbs:     { position: 'absolute', bottom: 16, right: 12, gap: 8 },
  thumb:      { width: 50, height: 50, borderRadius: 10, overflow: 'hidden', borderWidth: 2, borderColor: 'transparent' },
  thumbActive: { borderColor: Colors.primary },
  thumbImg:   { width: '100%', height: '100%', resizeMode: 'cover' },
  dots:       { position: 'absolute', bottom: 16, left: 0, right: 60, flexDirection: 'row', justifyContent: 'center', gap: 5 },
  dot:        { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.5)' },
  dotActive:  { width: 16, backgroundColor: Colors.white },
  body:       { paddingHorizontal: 20, paddingTop: 20 },
  infoRow:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  brand:      { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginBottom: 4 },
  name:       { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black, lineHeight: 24 },
  stars:      { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 6 },
  starsText:  { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray },
  price:      { fontFamily: Fonts.bold, fontSize: FontSizes.xl, color: Colors.primary },
  oldPrice:   { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray, textDecorationLine: 'line-through', textAlign: 'right' },
  divider:    { height: 1, backgroundColor: Colors.border, marginVertical: 16 },
  label:      { fontFamily: Fonts.semibold, fontSize: 15, color: Colors.black, marginBottom: 12 },
  colorRow:   { flexDirection: 'row', gap: 12, marginBottom: 20 },
  colorDot:   { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: 'transparent' },
  colorSel:   { borderColor: Colors.primary },
  sizeRow:    { flexDirection: 'row', gap: 10, marginBottom: 20 },
  sizeBtn:    { width: 52, height: 52, borderRadius: 14, borderWidth: 1.5, borderColor: Colors.border, justifyContent: 'center', alignItems: 'center' },
  sizeBtnOn:  { borderColor: Colors.primary, backgroundColor: Colors.primary },
  sizeText:   { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  sizeTextOn: { color: Colors.white },
  qtyRow:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  qtyCtrl:    { flexDirection: 'row', alignItems: 'center', gap: 16 },
  qBtn:       { width: 36, height: 36, borderRadius: 12, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  qBtnOn:     { backgroundColor: Colors.primary },
  qNum:       { fontFamily: Fonts.bold, fontSize: 18, color: Colors.black, minWidth: 24, textAlign: 'center' },
  tabs:       { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: Colors.border, marginBottom: 16 },
  tab:        { flex: 1, paddingVertical: 12, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabOn:      { borderBottomColor: Colors.primary },
  tabText:    { fontFamily: Fonts.medium, fontSize: 14, color: Colors.gray },
  tabTextOn:  { color: Colors.primary, fontFamily: Fonts.bold },
  desc:       { fontFamily: Fonts.regular, fontSize: 14, color: Colors.charcoal, lineHeight: 22 },
  reviewCard: { marginBottom: 14, padding: 14, backgroundColor: Colors.lightGray, borderRadius: 16 },
  reviewTop:  { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 10 },
  reviewAvatar: { width: 36, height: 36, borderRadius: 18 },
  reviewUser: { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  reviewStars: { flexDirection: 'row', gap: 2, marginTop: 2 },
  reviewDate: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
  reviewText: { fontFamily: Fonts.regular, fontSize: 13, color: Colors.charcoal, lineHeight: 20 },
  bottomBar:  { flexDirection: 'row', gap: 12, paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 32, backgroundColor: Colors.white, borderTopWidth: 1, borderTopColor: Colors.border },
  cartIconBtn: { width: 56, height: 56, borderRadius: 16, borderWidth: 2, borderColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  buyBtn:     { flex: 1, height: 56, borderRadius: 16, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', shadowColor: Colors.primary, shadowOpacity: 0.3, shadowOffset: { width: 0, height: 8 }, shadowRadius: 16, elevation: 6 },
  buyText:    { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
});
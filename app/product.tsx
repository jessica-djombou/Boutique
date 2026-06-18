import { Icon } from '@/components/ui/Icon';
import { useToast } from '@/components/ui/Toast';
import { Colors } from '@/constants/Colors';
import { PRODUCTS } from '@/constants/Products';
import { Fonts } from '@/constants/Typography';
import { useCart } from '@/store/CartContext';
import { useWishlist } from '@/store/WishlistContext';
import { hapticLight, hapticSuccess, shareProduct } from '@/utils/actions';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Image, ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: W } = Dimensions.get('window');

// Produit demo par défaut
const DEFAULT_PRODUCT = PRODUCTS[0];

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const product = PRODUCTS.find(p => p.id === id) ?? DEFAULT_PRODUCT;

  const { addItem, items }   = useCart();
  const { has, toggle }      = useWishlist();
  const toast                = useToast();

  const [imgIdx,  setImgIdx]  = useState(0);
  const [size,    setSize]    = useState(product.sizes[1] ?? product.sizes[0]);
  const [color,   setColor]   = useState(product.colors[0]);
  const [qty,     setQty]     = useState(1);
  const [tab,     setTab]     = useState<'desc' | 'reviews'>('desc');

  const isFav      = has(product.id);
  const cartCount  = items.reduce((s, i) => s + i.qty, 0);
  const scaleAnim  = useRef(new Animated.Value(1)).current;

  const animateBtn = (cb: () => void) => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.94, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1,    duration: 80, useNativeDriver: true }),
    ]).start(cb);
  };

  // ── Wishlist ──────────────────────────────────────────
  const handleWishlist = () => {
    hapticLight();
    const added = toggle(product);
    added
      ? toast.success('Ajouté aux favoris ❤️', product.name)
      : toast.info('Retiré des favoris', product.name);
  };

  // ── Ajouter au panier ─────────────────────────────────
  const handleAddToCart = () => {
    animateBtn(() => {
      hapticSuccess();
      addItem({
        id: `${product.id}-${color}-${size}`,
        name: product.name,
        img: product.images[0],
        price: product.price,
        size,
        color,
        qty,
      });
      toast.success('Ajouté au panier 🛒', `${qty}x ${product.name} — Taille ${size}`, );
    });
  };

  // ── Acheter maintenant ────────────────────────────────
  const handleBuyNow = () => {
    hapticSuccess();
    addItem({
      id: `${product.id}-${color}-${size}`,
      name: product.name,
      img: product.images[0],
      price: product.price,
      size,
      color,
      qty,
    });
    router.push('/payment');
  };

  // ── Partage ───────────────────────────────────────────
  const handleShare = () => {
    hapticLight();
    shareProduct(product.name, product.price);
  };

  const total = (product.price * qty).toFixed(2);
  const discount = product.oldPrice
    ? Math.round((product.oldPrice - product.price) / product.oldPrice * 100)
    : 0;

  return (
    <View style={styles.container}>
      {/* ── Images ── */}
      <View style={{ height: W * 1.05 }}>
        <ScrollView
          horizontal pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={e =>
            setImgIdx(Math.round(e.nativeEvent.contentOffset.x / W))
          }
        >
          {product.images.map((img, i) => (
            <Image key={i} source={{ uri: img }} style={{ width: W, height: W * 1.05, resizeMode: 'cover' }} />
          ))}
        </ScrollView>

        <LinearGradient colors={['rgba(0,0,0,0.3)', 'transparent']} style={styles.imgTop} />

        {/* Boutons top actifs */}
        <SafeAreaView style={styles.imgTopBtns}>
          <TouchableOpacity style={styles.circBtn} onPress={() => { hapticLight(); router.back(); }}>
            <Icon name="arrow-back" size={20} color={Colors.black} />
          </TouchableOpacity>
          <View style={styles.imgTopRight}>
            <TouchableOpacity style={styles.circBtn} onPress={handleShare}>
              <Icon family="feather" name="share-2" size={18} color={Colors.black} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.circBtn} onPress={handleWishlist}>
              <Icon
                family="ion"
                name={isFav ? 'heart' : 'heart-outline'}
                size={20}
                color={isFav ? Colors.danger : Colors.black}
              />
            </TouchableOpacity>
            {cartCount > 0 && (
              <TouchableOpacity style={styles.circBtn} onPress={() => router.push('/(tabs)/cart')}>
                <Icon family="ion" name="bag-outline" size={20} color={Colors.black} />
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartCount}</Text>
                </View>
              </TouchableOpacity>
            )}
          </View>
        </SafeAreaView>

        {/* Thumbnails actifs */}
        <View style={styles.thumbs}>
          {product.images.map((img, i) => (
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
          {product.images.map((_, i) => (
            <TouchableOpacity key={i} onPress={() => setImgIdx(i)}>
              <View style={[styles.dot, i === imgIdx && styles.dotActive]} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Badge discount */}
        {discount > 0 && (
          <View style={styles.discBadge}>
            <Text style={styles.discText}>-{discount}%</Text>
          </View>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>

        {/* ── Infos ── */}
        <View style={styles.infoRow}>
          <View style={{ flex: 1, marginRight: 12 }}>
            <Text style={styles.brand}>{product.brand}</Text>
            <Text style={styles.name}>{product.name}</Text>
            {/* Stars cliquables → avis */}
            <TouchableOpacity
              style={styles.stars}
              onPress={() => router.push('/reviews')}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Icon key={i} family="fa5" name="star" size={12}
                  color={i < Math.round(product.rating) ? '#FFB800' : Colors.border} />
              ))}
              <Text style={styles.starsText}>
                {product.rating} ({product.reviews} avis)
              </Text>
              <Icon family="ion" name="chevron-forward" size={13} color={Colors.gray} />
            </TouchableOpacity>
            <Text style={styles.soldText}>🔥 {product.sold.toLocaleString()} vendus</Text>
          </View>
          <View style={styles.priceBlock}>
            <Text style={styles.price}>${product.price}</Text>
            {product.oldPrice && <Text style={styles.oldPrice}>${product.oldPrice}</Text>}
          </View>
        </View>

        {/* Stock */}
        <View style={[styles.stockRow, product.stock < 10 && { backgroundColor: '#FFF0F0' }]}>
          <Icon
            family="ion"
            name={product.stock > 0 ? 'checkmark-circle' : 'close-circle'}
            size={16}
            color={product.stock > 10 ? Colors.success : product.stock > 0 ? Colors.warning : Colors.danger}
          />
          <Text style={styles.stockText}>
            {product.stock > 10 ? 'En stock'
              : product.stock > 0 ? `⚡ Plus que ${product.stock} en stock !`
              : 'Rupture de stock'}
          </Text>
        </View>

        <View style={styles.divider} />

        {/* ── Couleurs actives ── */}
        <View style={styles.sectionRow}>
          <Text style={styles.label}>Couleur</Text>
          <Text style={styles.selected}>{color}</Text>
        </View>
        <View style={styles.colorRow}>
          {product.colors.map((c) => (
            <TouchableOpacity
              key={c}
              style={[
                styles.colorDot,
                { backgroundColor: c },
                color === c && styles.colorSel,
                c === '#FFFFFF' && { borderWidth: 1.5, borderColor: Colors.border },
              ]}
              onPress={() => { hapticLight(); setColor(c); }}
            >
              {color === c && (
                <Icon family="ion" name="checkmark" size={14}
                  color={c === '#FFFFFF' || c === '#F5DEB3' ? Colors.black : Colors.white} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Tailles actives ── */}
        <View style={styles.sectionRow}>
          <Text style={styles.label}>Taille</Text>
          <TouchableOpacity onPress={() => router.push('/size-guide')}>
            <Text style={styles.guideLink}>Guide des tailles →</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.sizeRow}>
          {product.sizes.map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.sizeBtn, size === s && styles.sizeBtnOn]}
              onPress={() => { hapticLight(); setSize(s); }}
            >
              <Text style={[styles.sizeText, size === s && styles.sizeTextOn]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Quantité active ── */}
        <View style={styles.qtyRow}>
          <Text style={styles.label}>Quantité</Text>
          <View style={styles.qtyCtrl}>
            <TouchableOpacity
              style={[styles.qBtn, qty <= 1 && { opacity: 0.4 }]}
              disabled={qty <= 1}
              onPress={() => { hapticLight(); setQty(q => q - 1); }}
            >
              <Icon family="feather" name="minus" size={16} color={Colors.black} />
            </TouchableOpacity>
            <Text style={styles.qNum}>{qty}</Text>
            <TouchableOpacity
              style={[styles.qBtn, styles.qBtnOn, qty >= product.stock && { opacity: 0.4 }]}
              disabled={qty >= product.stock}
              onPress={() => { hapticLight(); setQty(q => q + 1); }}
            >
              <Icon family="feather" name="plus" size={16} color={Colors.white} />
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Tabs Desc / Reviews ── */}
        <View style={styles.tabs}>
          {(['desc', 'reviews'] as const).map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.tab, tab === t && styles.tabOn]}
              onPress={() => { hapticLight(); setTab(t); }}
            >
              <Text style={[styles.tabText, tab === t && styles.tabTextOn]}>
                {t === 'desc' ? 'Description' : `Avis (${product.reviews})`}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {tab === 'desc' ? (
          <View>
            <Text style={styles.desc}>{product.description}</Text>
            <View style={styles.tagWrap}>
              {product.tags.map(tag => (
                <TouchableOpacity
                  key={tag}
                  style={styles.tag}
                  onPress={() => router.push({ pathname: '/search', params: { q: tag } })}
                >
                  <Text style={styles.tagText}>#{tag}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : (
          <TouchableOpacity style={styles.reviewsLink} onPress={() => router.push('/reviews')}>
            <Icon family="fa5" name="star" size={16} color="#FFB800" />
            <Text style={styles.reviewsLinkText}>Voir tous les avis ({product.reviews})</Text>
            <Icon family="ion" name="chevron-forward" size={16} color={Colors.primary} />
          </TouchableOpacity>
        )}

        {/* ── Produits similaires ── */}
        <View style={styles.sectionRow}>
          <Text style={styles.label}>Articles similaires</Text>
          <TouchableOpacity onPress={() =>
            router.push({ pathname: '/shop-clothing', params: { category: product.category } })}>
            <Text style={styles.guideLink}>Voir tout →</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
          {PRODUCTS.filter(p => p.category === product.category && p.id !== product.id)
            .slice(0, 5)
            .map(p => (
              <TouchableOpacity
                key={p.id}
                style={styles.relatedCard}
                onPress={() => router.push({ pathname: '/product', params: { id: p.id } })}
              >
                <Image source={{ uri: p.images[0] }} style={styles.relatedImg} />
                <Text style={styles.relatedName} numberOfLines={1}>{p.name}</Text>
                <Text style={styles.relatedPrice}>${p.price}</Text>
              </TouchableOpacity>
            ))
          }
        </ScrollView>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* ── Bottom CTA ── */}
      <View style={styles.bottomBar}>
        {/* Wishlist */}
        <TouchableOpacity
          style={[styles.wishBtn, isFav && { backgroundColor: Colors.danger + '18', borderColor: Colors.danger }]}
          onPress={handleWishlist}
        >
          <Icon family="ion" name={isFav ? 'heart' : 'heart-outline'} size={22}
            color={isFav ? Colors.danger : Colors.primary} />
        </TouchableOpacity>

        {/* Ajouter au panier */}
        <Animated.View style={[{ flex: 1 }, { transform: [{ scale: scaleAnim }] }]}>
          <TouchableOpacity
            style={[styles.cartBtn, product.stock === 0 && { opacity: 0.5 }]}
            onPress={handleAddToCart}
            disabled={product.stock === 0}
          >
            <Icon family="mci" name="cart-plus" size={18} color={Colors.white} />
            <Text style={styles.cartBtnText}>
              {product.stock === 0 ? 'Rupture' : `Panier — $${total}`}
            </Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Acheter maintenant */}
        <TouchableOpacity style={styles.buyBtn} onPress={handleBuyNow}>
          <Icon family="ion" name="flash" size={18} color={Colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: Colors.white },
  imgTop:       { position: 'absolute', top: 0, left: 0, right: 0, height: 100 },
  imgTopBtns:   { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16 },
  imgTopRight:  { flexDirection: 'row', gap: 8 },
  circBtn:      { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6, elevation: 3 },
  cartBadge:    { position: 'absolute', top: -2, right: -2, width: 16, height: 16, borderRadius: 8, backgroundColor: Colors.danger, justifyContent: 'center', alignItems: 'center' },
  cartBadgeText:{ fontFamily: Fonts.bold, fontSize: 9, color: Colors.white },
  thumbs:       { position: 'absolute', bottom: 16, right: 12, gap: 6 },
  thumb:        { width: 48, height: 48, borderRadius: 10, overflow: 'hidden', borderWidth: 2, borderColor: 'transparent' },
  thumbActive:  { borderColor: Colors.primary },
  thumbImg:     { width: '100%', height: '100%', resizeMode: 'cover' },
  dots:         { position: 'absolute', bottom: 16, left: 0, right: 70, flexDirection: 'row', justifyContent: 'center', gap: 5 },
  dot:          { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.5)' },
  dotActive:    { width: 16, backgroundColor: Colors.white },
  discBadge:    { position: 'absolute', top: 60, left: 16, backgroundColor: Colors.danger, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12 },
  discText:     { fontFamily: Fonts.bold, fontSize: 13, color: Colors.white },
  body:         { paddingHorizontal: 20, paddingTop: 18 },
  infoRow:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  brand:        { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginBottom: 3 },
  name:         { fontFamily: Fonts.bold, fontSize: 20, color: Colors.black, lineHeight: 26 },
  stars:        { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 6 },
  starsText:    { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginLeft: 4 },
  soldText:     { fontFamily: Fonts.medium, fontSize: 12, color: Colors.warning, marginTop: 4 },
  priceBlock:   { alignItems: 'flex-end' },
  price:        { fontFamily: Fonts.bold, fontSize: 24, color: Colors.primary },
  oldPrice:     { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray, textDecorationLine: 'line-through' },
  stockRow:     { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: Colors.lightGray, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, marginBottom: 12 },
  stockText:    { fontFamily: Fonts.medium, fontSize: 13, color: Colors.black },
  divider:      { height: 1, backgroundColor: Colors.border, marginVertical: 14 },
  sectionRow:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  label:        { fontFamily: Fonts.semibold, fontSize: 15, color: Colors.black },
  selected:     { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray },
  guideLink:    { fontFamily: Fonts.medium, fontSize: 13, color: Colors.primary },
  colorRow:     { flexDirection: 'row', gap: 10, marginBottom: 18 },
  colorDot:     { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: 'transparent' },
  colorSel:     { borderColor: Colors.primary },
  sizeRow:      { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 18 },
  sizeBtn:      { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, borderWidth: 1.5, borderColor: Colors.border },
  sizeBtnOn:    { borderColor: Colors.primary, backgroundColor: Colors.primary },
  sizeText:     { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  sizeTextOn:   { color: Colors.white },
  qtyRow:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  qtyCtrl:      { flexDirection: 'row', alignItems: 'center', gap: 14 },
  qBtn:         { width: 36, height: 36, borderRadius: 12, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  qBtnOn:       { backgroundColor: Colors.primary },
  qNum:         { fontFamily: Fonts.bold, fontSize: 18, color: Colors.black, minWidth: 28, textAlign: 'center' },
  tabs:         { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: Colors.border, marginBottom: 14 },
  tab:          { flex: 1, paddingVertical: 12, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabOn:        { borderBottomColor: Colors.primary },
  tabText:      { fontFamily: Fonts.medium, fontSize: 14, color: Colors.gray },
  tabTextOn:    { color: Colors.primary, fontFamily: Fonts.bold },
  desc:         { fontFamily: Fonts.regular, fontSize: 14, color: Colors.charcoal, lineHeight: 22, marginBottom: 14 },
  tagWrap:      { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  tag:          { backgroundColor: Colors.primaryLight, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  tagText:      { fontFamily: Fonts.medium, fontSize: 12, color: Colors.primary },
  reviewsLink:  { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.lightGray, borderRadius: 14, padding: 16, marginBottom: 20 },
  reviewsLinkText: { flex: 1, fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  relatedCard:  { width: 120 },
  relatedImg:   { width: 120, height: 140, borderRadius: 14, resizeMode: 'cover', marginBottom: 6 },
  relatedName:  { fontFamily: Fonts.medium, fontSize: 12, color: Colors.black },
  relatedPrice: { fontFamily: Fonts.bold, fontSize: 13, color: Colors.primary, marginTop: 2 },
  bottomBar:    { flexDirection: 'row', gap: 10, paddingHorizontal: 20, paddingVertical: 14, paddingBottom: 32, backgroundColor: Colors.white, borderTopWidth: 1, borderTopColor: Colors.border },
  wishBtn:      { width: 52, height: 52, borderRadius: 15, borderWidth: 2, borderColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  cartBtn:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: Colors.primary, height: 52, borderRadius: 15, shadowColor: Colors.primary, shadowOpacity: 0.3, shadowOffset: { width: 0, height: 6 }, shadowRadius: 12, elevation: 5 },
  cartBtnText:  { fontFamily: Fonts.bold, fontSize: 15, color: Colors.white },
  buyBtn:       { width: 52, height: 52, borderRadius: 15, backgroundColor: Colors.charcoal, justifyContent: 'center', alignItems: 'center' },
});
import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, Image, TouchableOpacity,
  Animated, Dimensions, TouchableWithoutFeedback,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon }        from '@/components/ui/Icon';
import { useWishlist } from '@/store/WishlistContext';
import { useCart }     from '@/store/CartContext';
import { useToast }    from '@/components/ui/Toast';
import { shareApp, hapticLight, hapticSuccess } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';
import { PRODUCTS } from '@/constants/Products';

const { width: W, height: H } = Dimensions.get('window');
const DURATION = 5000;

const STORIES = [
  { id: '1', img: IMAGES.story1,      user: 'Shoppe',      time: '2h',  product: null },
  { id: '2', img: IMAGES.story2,      user: 'Flash Sale',  time: '1h',  product: PRODUCTS[0] },
  { id: '3', img: IMAGES.story3,      user: 'Tendances',   time: '45m', product: PRODUCTS[2] },
  { id: '4', img: IMAGES.onboarding1, user: 'Nouveautés',  time: '20m', product: PRODUCTS[4] },
  { id: '5', img: IMAGES.story5,      user: 'Live Shopping',time: '5m', product: PRODUCTS[1] },
];

export default function StoryScreen() {
  const { has, toggle } = useWishlist();
  const { addItem }     = useCart();
  const toast           = useToast();

  const [idx,    setIdx]    = useState(0);
  const [paused, setPaused] = useState(false);
  const [liked,  setLiked]  = useState<Set<string>>(new Set());

  const progress = useRef(new Animated.Value(0)).current;
  const anim     = useRef<Animated.CompositeAnimation | null>(null);
  const heartAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    startProgress();
    return () => anim.current?.stop();
  }, [idx]);

  useEffect(() => {
    if (paused) anim.current?.stop();
    else        startProgress();
  }, [paused]);

  const startProgress = () => {
    progress.setValue(0);
    anim.current = Animated.timing(progress, {
      toValue: 1, duration: DURATION, useNativeDriver: false,
    });
    anim.current.start(({ finished }) => { if (finished) goNext(); });
  };

  const goNext = () => { if (idx < STORIES.length - 1) setIdx((i) => i + 1); else router.back(); };
  const goPrev = () => { if (idx > 0) setIdx((i) => i - 1); };

  const current = STORIES[idx];

  // ✅ Like actif
  const handleLike = () => {
    hapticSuccess();
    const newLiked = new Set(liked);
    if (newLiked.has(current.id)) newLiked.delete(current.id);
    else newLiked.add(current.id);
    setLiked(newLiked);
    Animated.sequence([
      Animated.timing(heartAnim, { toValue: 1.4, duration: 100, useNativeDriver: true }),
      Animated.timing(heartAnim, { toValue: 1,   duration: 150, useNativeDriver: true }),
    ]).start();
  };

  // ✅ Wishlist produit actif
  const handleWishlistProduct = () => {
    if (!current.product) return;
    hapticLight();
    const added = toggle(current.product);
    added
      ? toast.success('Ajouté aux favoris ❤️', current.product.name)
      : toast.info('Retiré des favoris', current.product.name);
  };

  // ✅ Ajouter au panier actif
  const handleAddCart = () => {
    if (!current.product) return;
    hapticSuccess();
    addItem({
      productId: current.product.id,
      name:  current.product.name,
      img:   current.product.images[0],
      price: current.product.price,
      size:  current.product.sizes[0],
      color: current.product.colors[0],
      qty:   1,
    });
    toast.success('Ajouté au panier 🛒', current.product.name);
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: current.img }} style={styles.bg} />
      <LinearGradient colors={['rgba(0,0,0,0.55)', 'transparent', 'rgba(0,0,0,0.65)']} style={StyleSheet.absoluteFill} />

      {/* Progress bars */}
      <View style={styles.progressRow}>
        {STORIES.map((_, i) => (
          <View key={i} style={styles.track}>
            <Animated.View
              style={[styles.fill, {
                width: i < idx ? '100%'
                  : i === idx
                  ? progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] })
                  : '0%',
              }]}
            />
          </View>
        ))}
      </View>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userRow}>
          <Image source={{ uri: IMAGES.avatar }} style={styles.avatar} />
          <Text style={styles.userName}>{current.user}</Text>
          <Text style={styles.timeAgo}>{current.time}</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerBtn}>
            <Icon family="ion" name="ellipsis-horizontal" size={20} color={Colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerBtn} onPress={() => router.back()}>
            <Icon family="ion" name="close" size={22} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Zones de tap */}
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
        <View style={styles.tapRow}>
          <TouchableWithoutFeedback
            onPress={goPrev}
            onLongPress={() => setPaused(true)}
            onPressOut={() => setPaused(false)}
          >
            <View style={styles.tapLeft} />
          </TouchableWithoutFeedback>
          <TouchableWithoutFeedback
            onPress={goNext}
            onLongPress={() => setPaused(true)}
            onPressOut={() => setPaused(false)}
          >
            <View style={styles.tapRight} />
          </TouchableWithoutFeedback>
        </View>
      </View>

      {/* Carte produit */}
      {current.product && (
        <TouchableOpacity
          style={styles.productCard}
          onPress={() => router.push({ pathname: '/product', params: { id: current.product!.id } })}
          activeOpacity={0.9}
        >
          <Image source={{ uri: current.product.images[0] }} style={styles.productImg} />
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{current.product.name}</Text>
            <Text style={styles.productPrice}>${current.product.price}</Text>
          </View>
          <View style={styles.productActions}>
            {/* ✅ Wishlist produit actif */}
            <TouchableOpacity onPress={handleWishlistProduct} style={styles.productActionBtn}>
              <Icon
                family="ion"
                name={has(current.product.id) ? 'heart' : 'heart-outline'}
                size={18}
                color={has(current.product.id) ? Colors.danger : Colors.gray}
              />
            </TouchableOpacity>
            {/* ✅ Panier actif */}
            <TouchableOpacity onPress={handleAddCart} style={[styles.productActionBtn, styles.cartBtn]}>
              <Icon family="mci" name="cart-plus" size={16} color={Colors.white} />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      )}

      {/* Actions bottom */}
      <View style={styles.bottomRow}>
        {/* ✅ Like actif */}
        <Animated.View style={{ transform: [{ scale: heartAnim }] }}>
          <TouchableOpacity style={styles.actionBtn} onPress={handleLike}>
            <Icon
              family="ion"
              name={liked.has(current.id) ? 'heart' : 'heart-outline'}
              size={26}
              color={liked.has(current.id) ? Colors.danger : Colors.white}
            />
          </TouchableOpacity>
        </Animated.View>

        {/* ✅ Chat actif */}
        <TouchableOpacity style={styles.actionBtn} onPress={() => { hapticLight(); router.push('/chat'); }}>
          <Icon family="ion" name="chatbubble-outline" size={24} color={Colors.white} />
        </TouchableOpacity>

        {/* ✅ Share actif */}
        <TouchableOpacity style={styles.actionBtn} onPress={() => { hapticLight(); shareApp(); }}>
          <Icon family="ion" name="share-outline" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: '#000' },
  bg:           { ...StyleSheet.absoluteFillObject as any, resizeMode: 'cover' },
  progressRow:  { flexDirection: 'row', gap: 4, paddingHorizontal: 12, paddingTop: 52 },
  track:        { flex: 1, height: 3, backgroundColor: 'rgba(255,255,255,0.35)', borderRadius: 2, overflow: 'hidden' },
  fill:         { height: '100%', backgroundColor: Colors.white, borderRadius: 2 },
  header:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 12, paddingTop: 10 },
  userRow:      { flexDirection: 'row', alignItems: 'center', gap: 8 },
  avatar:       { width: 36, height: 36, borderRadius: 18, borderWidth: 2, borderColor: Colors.white },
  userName:     { fontFamily: Fonts.bold, fontSize: 14, color: Colors.white },
  timeAgo:      { fontFamily: Fonts.regular, fontSize: 12, color: 'rgba(255,255,255,0.7)' },
  headerRight:  { flexDirection: 'row', gap: 4 },
  headerBtn:    { width: 36, height: 36, justifyContent: 'center', alignItems: 'center' },
  tapRow:       { flex: 1, flexDirection: 'row', marginTop: 90 },
  tapLeft:      { flex: 1 },
  tapRight:     { flex: 2 },
  productCard:  { position: 'absolute', bottom: 110, left: 16, right: 16, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.96)', borderRadius: 18, padding: 12, gap: 12 },
  productImg:   { width: 50, height: 50, borderRadius: 12, resizeMode: 'cover' },
  productInfo:  { flex: 1 },
  productName:  { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  productPrice: { fontFamily: Fonts.bold, fontSize: 14, color: Colors.primary, marginTop: 2 },
  productActions: { flexDirection: 'row', gap: 6 },
  productActionBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  cartBtn:      { backgroundColor: Colors.primary },
  bottomRow:    { position: 'absolute', bottom: 44, right: 14, gap: 20 },
  actionBtn:    { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
});
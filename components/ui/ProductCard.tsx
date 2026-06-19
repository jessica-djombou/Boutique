import { Icon } from '@/components/ui/Icon';
import { useToast } from '@/components/ui/Toast';
import { Colors } from '@/constants/Colors';
import type { Product } from '@/constants/Products';
import { Fonts } from '@/constants/Typography';
import { useCart } from '@/store/CartContext';
import { useWishlist } from '@/store/WishlistContext';
import { hapticLight, hapticSuccess } from '@/utils/actions';
import { router } from 'expo-router';
import React, { useRef } from 'react';
import {
    Animated, Dimensions,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width: W } = Dimensions.get('window');

interface Props {
  item: Product;
  width?: number;
  showAddCart?: boolean;
  style?: object;
}

export function ProductCard({ item, width, showAddCart = false, style }: Props) {
  const { addItem, isInCart } = useCart();
  const { has, toggle }       = useWishlist();
  const toast                 = useToast();
  const scaleAnim             = useRef(new Animated.Value(1)).current;

  const CARD_W = width ?? (W - 52) / 2;
  const inCart  = isInCart(item.id);
  const inWish  = has(item.id);
  const disc    = item.oldPrice
    ? Math.round((item.oldPrice - item.price) / item.oldPrice * 100)
    : 0;

  const handleWishlist = () => {
    hapticLight();
    const added = toggle(item);
    added
      ? toast.success('Ajouté aux favoris ❤️', item.name)
      : toast.info('Retiré des favoris', item.name);
  };

  const handleAddCart = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.93, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1,    duration: 80, useNativeDriver: true }),
    ]).start();
    hapticSuccess();
    addItem({
      productId: item.id,
      name:  item.name,
      img:   item.images[0],
      price: item.price,
      size:  item.sizes[0] ?? 'M',
      color: item.colors[0] ?? '#000000',
      qty:   1,
    });
    toast.success('Ajouté au panier 🛒', item.name, );
  };

  const handlePress = () => {
    hapticLight();
    router.push({ pathname: '/product', params: { id: item.id } });
  };

  return (
    <Animated.View style={[{ width: CARD_W, transform: [{ scale: scaleAnim }] }, style]}>
      <TouchableOpacity onPress={handlePress} activeOpacity={0.87}>
        {/* Image */}
        <View style={[styles.imgWrap, { width: CARD_W, height: CARD_W * 1.22 }]}>
          <Image source={{ uri: item.images[0] }} style={styles.img} />

          {/* Badge remise */}
          {disc > 0 && (
            <View style={styles.discBadge}>
              <Text style={styles.discText}>-{disc}%</Text>
            </View>
          )}

          {/* Badge NEW */}
          {item.isNew && !item.isSale && (
            <View style={styles.newBadge}>
              <Text style={styles.newText}>NEW</Text>
            </View>
          )}

          {/* Badge TRENDING */}
          {item.isTrending && (
            <View style={styles.trendBadge}>
              <Icon family="ion" name="trending-up" size={10} color={Colors.white} />
            </View>
          )}

          {/* Bouton Wishlist — ACTIF */}
          <TouchableOpacity
            style={[styles.wishBtn, inWish && styles.wishBtnActive]}
            onPress={handleWishlist}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Icon
              family="ion"
              name={inWish ? 'heart' : 'heart-outline'}
              size={16}
              color={inWish ? Colors.danger : Colors.gray}
            />
          </TouchableOpacity>

          {/* Indicateur "dans le panier" */}
          {inCart && (
            <View style={styles.inCartBadge}>
              <Icon family="ion" name="checkmark" size={10} color={Colors.white} />
            </View>
          )}
        </View>

        {/* Infos */}
        <View style={styles.info}>
          <Text style={styles.brand}>{item.brand}</Text>
          <Text style={styles.name} numberOfLines={2}>{item.name}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>${item.price}</Text>
            {item.oldPrice && (
              <Text style={styles.oldPrice}>${item.oldPrice}</Text>
            )}
          </View>

          <View style={styles.metaRow}>
            <Icon family="fa5" name="star" size={10} color="#FFB800" />
            <Text style={styles.ratingText}>{item.rating}</Text>
            <Text style={styles.dot}>·</Text>
            <Text style={styles.soldText}>{item.sold.toLocaleString()} sold</Text>
          </View>

          {/* Pastilles couleurs */}
          <View style={styles.colorDots}>
            {item.colors.slice(0, 5).map((c, i) => (
              <View
                key={i}
                style={[
                  styles.colorDot,
                  { backgroundColor: c },
                  c === '#FFFFFF' && { borderWidth: 1, borderColor: Colors.border },
                ]}
              />
            ))}
            {item.colors.length > 5 && (
              <Text style={styles.moreColors}>+{item.colors.length - 5}</Text>
            )}
          </View>
        </View>

        {/* Bouton "Ajouter au panier" optionnel */}
        {showAddCart && (
          <TouchableOpacity
            style={[styles.addCartBtn, inCart && styles.addCartBtnDone]}
            onPress={inCart ? () => router.push('/(tabs)/cart') : handleAddCart}
          >
            <Icon
              family="mci"
              name={inCart ? 'cart-check' : 'cart-plus'}
              size={14}
              color={Colors.white}
            />
            <Text style={styles.addCartText}>
              {inCart ? 'Voir panier' : 'Ajouter'}
            </Text>
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
}

// Version liste (horizontale)
export function ProductCardList({ item }: { item: Product }) {
  const { addItem, isInCart } = useCart();
  const { has, toggle }       = useWishlist();
  const toast                 = useToast();

  const inCart = isInCart(item.id);
  const inWish = has(item.id);
  const disc   = item.oldPrice
    ? Math.round((item.oldPrice - item.price) / item.oldPrice * 100)
    : 0;

  const handleWishlist = () => {
    hapticLight();
    const added = toggle(item);
    added
      ? toast.success('Ajouté aux favoris ❤️', item.name)
      : toast.info('Retiré des favoris', item.name);
  };

  const handleAddCart = () => {
    hapticSuccess();
    addItem({
      productId: item.id,
      name: item.name, img: item.images[0],
      price: item.price, size: item.sizes[0] ?? 'M',
      color: item.colors[0] ?? '#000000', qty: 1,
    });
    toast.success('Ajouté au panier 🛒', item.name);
  };

  return (
    <TouchableOpacity
      style={styles.listCard}
      onPress={() => router.push({ pathname: '/product', params: { id: item.id } })}
      activeOpacity={0.87}
    >
      <View style={styles.listImgWrap}>
        <Image source={{ uri: item.images[0] }} style={styles.listImg} />
        {disc > 0 && (
          <View style={styles.discBadge}>
            <Text style={styles.discText}>-{disc}%</Text>
          </View>
        )}
      </View>
      <View style={styles.listInfo}>
        <Text style={styles.brand}>{item.brand}</Text>
        <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
        <View style={styles.metaRow}>
          <Icon family="fa5" name="star" size={10} color="#FFB800" />
          <Text style={styles.ratingText}>{item.rating} ({item.reviews})</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.price}>${item.price}</Text>
          {item.oldPrice && <Text style={styles.oldPrice}>${item.oldPrice}</Text>}
        </View>
        <View style={styles.colorDots}>
          {item.colors.slice(0, 5).map((c, i) => (
            <View key={i} style={[styles.colorDot, { backgroundColor: c },
              c === '#FFFFFF' && { borderWidth: 1, borderColor: Colors.border }]} />
          ))}
        </View>
      </View>
      <View style={styles.listActions}>
        <TouchableOpacity
          style={[styles.listWishBtn, inWish && styles.listWishBtnOn]}
          onPress={handleWishlist}
        >
          <Icon family="ion" name={inWish ? 'heart' : 'heart-outline'} size={18}
            color={inWish ? Colors.danger : Colors.gray} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.listCartBtn, inCart && styles.listCartBtnDone]}
          onPress={inCart ? () => router.push('/(tabs)/cart') : handleAddCart}
        >
          <Icon family="mci" name={inCart ? 'cart-check' : 'cart-plus'} size={18}
            color={Colors.white} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  imgWrap:       { borderRadius: 16, overflow: 'hidden', backgroundColor: Colors.lightGray },
  img:           { width: '100%', height: '100%', resizeMode: 'cover' },
  discBadge:     { position: 'absolute', top: 9, left: 9, backgroundColor: Colors.danger, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8 },
  discText:      { fontFamily: Fonts.bold, fontSize: 11, color: Colors.white },
  newBadge:      { position: 'absolute', top: 9, left: 9, backgroundColor: Colors.success, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8 },
  newText:       { fontFamily: Fonts.bold, fontSize: 11, color: Colors.white },
  trendBadge:    { position: 'absolute', bottom: 9, left: 9, width: 22, height: 22, borderRadius: 11, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  wishBtn:       { position: 'absolute', top: 9, right: 9, width: 30, height: 30, borderRadius: 15, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 },
  wishBtnActive: { backgroundColor: '#FFF0F0' },
  inCartBadge:   { position: 'absolute', bottom: 9, right: 9, width: 22, height: 22, borderRadius: 11, backgroundColor: Colors.success, justifyContent: 'center', alignItems: 'center' },
  info:          { paddingTop: 8, paddingBottom: 4 },
  brand:         { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
  name:          { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.black, lineHeight: 17, marginTop: 2 },
  priceRow:      { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 5 },
  price:         { fontFamily: Fonts.bold, fontSize: 15, color: Colors.primary },
  oldPrice:      { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray, textDecorationLine: 'line-through' },
  metaRow:       { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 3 },
  ratingText:    { fontFamily: Fonts.regular, fontSize: 11, color: Colors.black },
  dot:           { fontSize: 10, color: Colors.gray },
  soldText:      { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
  colorDots:     { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 5 },
  colorDot:      { width: 12, height: 12, borderRadius: 6 },
  moreColors:    { fontFamily: Fonts.regular, fontSize: 10, color: Colors.gray },
  addCartBtn:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, backgroundColor: Colors.primary, borderRadius: 12, paddingVertical: 9, marginTop: 6 },
  addCartBtnDone:{ backgroundColor: Colors.success },
  addCartText:   { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.white },
  // List styles
  listCard:      { flexDirection: 'row', gap: 14, marginBottom: 14, backgroundColor: Colors.lightGray, borderRadius: 18, padding: 12 },
  listImgWrap:   { width: 100, height: 120, borderRadius: 14, overflow: 'hidden', backgroundColor: Colors.border },
  listImg:       { width: '100%', height: '100%', resizeMode: 'cover' },
  listInfo:      { flex: 1 },
  listActions:   { justifyContent: 'space-between', paddingVertical: 4 },
  listWishBtn:   { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center' },
  listWishBtnOn: { backgroundColor: '#FFF0F0' },
  listCartBtn:   { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  listCartBtnDone: { backgroundColor: Colors.success },
});
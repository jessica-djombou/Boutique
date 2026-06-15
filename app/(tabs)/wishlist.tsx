import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, Image,
  TouchableOpacity, Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';

const { width: W } = Dimensions.get('window');
const ITEM_W = (W - 52) / 2;

const INIT_WISH = [
  { id: '1', img: IMAGES.clothing,  name: 'Floral Midi Dress',   price: '$32.00', oldPrice: '$45.00', rating: 4.8 },
  { id: '2', img: IMAGES.shoes,     name: 'Runner Pro Sneakers', price: '$89.00', oldPrice: null,    rating: 4.6 },
  { id: '3', img: IMAGES.bags,      name: 'City Leather Bag',    price: '$55.00', oldPrice: '$78.00', rating: 4.9 },
  { id: '4', img: IMAGES.watches,   name: 'Classic Gold Watch',  price: '$199.00', oldPrice: null,   rating: 4.7 },
];

export default function WishlistScreen() {
  const [items, setItems] = useState(INIT_WISH);

  const remove = (id: string) => setItems(p => p.filter(i => i.id !== id));

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.title}>Wishlist</Text>
          <Icon family="ion" name="heart" size={24} color={Colors.danger} />
        </View>
        {/* ─── Empty State (Écran 41) ─── */}
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Icon family="ion" name="heart-dislike-outline" size={52} color={Colors.mediumGray} />
          </View>
          <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
          <Text style={styles.emptySub}>Save your favourite items here to buy them later</Text>
          <TouchableOpacity style={styles.exploreBtn} onPress={() => router.push('/shop-clothing')}>
            <Icon family="mci" name="shopping-outline" size={18} color={Colors.white} />
            <Text style={styles.exploreBtnText}>Explore Shop</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Wishlist</Text>
        <View style={styles.headerRight}>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{items.length}</Text>
          </View>
          <TouchableOpacity style={styles.iconBtn}>
            <Icon family="ion" name="funnel-outline" size={20} color={Colors.black} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Grid (Écran 40) */}
      <FlatList
        data={items}
        numColumns={2}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={{ gap: 12 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.imgWrap}>
              <Image source={{ uri: item.img }} style={styles.img} />
              {item.oldPrice && (
                <View style={styles.saleBadge}>
                  <Text style={styles.saleText}>Sale</Text>
                </View>
              )}
              {/* Remove from wishlist */}
              <TouchableOpacity style={styles.heartBtn} onPress={() => remove(item.id)}>
                <Icon family="ion" name="heart" size={18} color={Colors.danger} />
              </TouchableOpacity>
            </View>
            <View style={styles.info}>
              <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
              <View style={styles.priceRow}>
                <Text style={styles.price}>{item.price}</Text>
                {item.oldPrice && <Text style={styles.oldPrice}>{item.oldPrice}</Text>}
              </View>
              <View style={styles.starsRow}>
                <Icon family="fa5" name="star" size={11} color="#FFB800" />
                <Text style={styles.ratingText}>{item.rating}</Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.addCartBtn}
              onPress={() => router.push('/product')}
            >
              <Icon family="mci" name="cart-plus" size={16} color={Colors.white} />
              <Text style={styles.addCartText}>Add to Cart</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: Colors.white },
  header:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  title:        { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black },
  headerRight:  { flexDirection: 'row', alignItems: 'center', gap: 10 },
  countBadge:   { backgroundColor: Colors.primary, width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  countText:    { fontFamily: Fonts.bold, fontSize: 13, color: Colors.white },
  iconBtn:      { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  grid:         { paddingHorizontal: 20, paddingBottom: 32 },
  card:         { width: ITEM_W, marginBottom: 12 },
  imgWrap:      { width: ITEM_W, height: ITEM_W * 1.15, borderRadius: 16, overflow: 'hidden', backgroundColor: Colors.lightGray },
  img:          { width: '100%', height: '100%', resizeMode: 'cover' },
  saleBadge:    { position: 'absolute', top: 10, left: 10, backgroundColor: Colors.danger, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  saleText:     { fontFamily: Fonts.bold, fontSize: 11, color: Colors.white },
  heartBtn:     { position: 'absolute', top: 10, right: 10, width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center' },
  info:         { paddingTop: 8, paddingBottom: 6 },
  name:         { fontFamily: Fonts.medium, fontSize: 13, color: Colors.black, lineHeight: 18 },
  priceRow:     { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  price:        { fontFamily: Fonts.bold, fontSize: 15, color: Colors.black },
  oldPrice:     { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, textDecorationLine: 'line-through' },
  starsRow:     { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  ratingText:   { fontFamily: Fonts.medium, fontSize: 12, color: Colors.black },
  addCartBtn:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: Colors.primary, borderRadius: 12, paddingVertical: 9 },
  addCartText:  { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.white },
  // ── Empty state ──
  empty:        { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  emptyIcon:    { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  emptyTitle:   { fontFamily: Fonts.bold, fontSize: FontSizes.xl, color: Colors.black, textAlign: 'center', marginBottom: 10 },
  emptySub:     { fontFamily: Fonts.regular, fontSize: 15, color: Colors.gray, textAlign: 'center', lineHeight: 22, marginBottom: 32 },
  exploreBtn:   { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.primary, paddingHorizontal: 28, paddingVertical: 16, borderRadius: 28 },
  exploreBtnText: { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
});
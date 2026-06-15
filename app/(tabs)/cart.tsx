import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, Image,
  TouchableOpacity, ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/ui/Icon';
import { useCart } from '@/store/CartContext';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';

const POPULAR = [
  { id: 'p1', img: IMAGES.product1, name: 'Sunglasses', price: '$17.00' },
  { id: 'p2', img: IMAGES.shoes,    name: 'Sneakers',   price: '$89.00' },
  { id: 'p3', img: IMAGES.watches,  name: 'Watch',      price: '$199.00' },
];
const WISHLIST_SUGGEST = [
  { id: 'w1', img: IMAGES.clothing, name: 'Floral Dress', price: '$32.00' },
  { id: 'w2', img: IMAGES.bags,     name: 'City Bag',     price: '$55.00' },
];

function EmptyCart({ from }: { from: 'wishlist' | 'popular' }) {
  const items = from === 'wishlist' ? WISHLIST_SUGGEST : POPULAR;
  const title = from === 'wishlist' ? 'Items from your Wishlist' : 'Popular Right Now';
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.emptyHero}>
        <View style={styles.emptyIconWrap}>
          <Icon family="mci" name="cart-outline" size={56} color={Colors.mediumGray} />
        </View>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptySub}>
          {from === 'wishlist'
            ? 'Add items from your wishlist'
            : 'Browse our popular products'}
        </Text>
        <TouchableOpacity style={styles.shopBtn} onPress={() => router.push('/shop-clothing')}>
          <Icon family="ion" name="bag-handle-outline" size={18} color={Colors.white} />
          <Text style={styles.shopBtnText}>Start Shopping</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.suggestTitle}>{title}</Text>
      <FlatList
        horizontal
        data={items}
        keyExtractor={(i) => i.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 12, paddingBottom: 32 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.suggestCard} onPress={() => router.push('/product')}>
            <Image source={{ uri: item.img }} style={styles.suggestImg} />
            <Text style={styles.suggestName}>{item.name}</Text>
            <Text style={styles.suggestPrice}>{item.price}</Text>
            <TouchableOpacity style={styles.suggestAddBtn}>
              <Icon family="mci" name="cart-plus" size={16} color={Colors.primary} />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </ScrollView>
  );
}

export default function CartScreen() {
  const { items, total, removeItem, updateQty } = useCart();
  const [voucher, setVoucher] = useState<string | null>(null);
  const discount = voucher ? total * 0.1 : 0;
  const shipping  = total > 100 ? 0 : 5.99;
  const finalTotal = total - discount + shipping;

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.title}>My Cart</Text>
        </View>
        <EmptyCart from="popular" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>My Cart</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{items.length}</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ─── Items ─── */}
        {items.map((item) => (
          <View key={item.id} style={styles.cartItem}>
            <Image source={{ uri: item.img }} style={styles.itemImg} />
            <View style={styles.itemInfo}>
              <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
              <View style={styles.variantRow}>
                <View style={[styles.colorDot, { backgroundColor: item.color }]} />
                <Text style={styles.variant}>Size: {item.size}</Text>
              </View>
              <View style={styles.itemBottom}>
                <Text style={styles.itemPrice}>${(item.price * item.qty).toFixed(2)}</Text>
                {/* Quantity */}
                <View style={styles.qtyRow}>
                  <TouchableOpacity
                    style={styles.qBtn}
                    onPress={() => updateQty(item.id, item.qty - 1)}
                  >
                    <Icon family="feather" name="minus" size={14} color={Colors.black} />
                  </TouchableOpacity>
                  <Text style={styles.qNum}>{item.qty}</Text>
                  <TouchableOpacity
                    style={[styles.qBtn, styles.qBtnOn]}
                    onPress={() => updateQty(item.id, item.qty + 1)}
                  >
                    <Icon family="feather" name="plus" size={14} color={Colors.white} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            <TouchableOpacity style={styles.deleteBtn} onPress={() => removeItem(item.id)}>
              <Icon family="ion" name="trash-outline" size={18} color={Colors.danger} />
            </TouchableOpacity>
          </View>
        ))}

        {/* ─── Voucher ─── */}
        <TouchableOpacity
          style={styles.voucherRow}
          onPress={() => router.push('/add-voucher')}
        >
          <Icon family="mci" name="ticket-percent-outline" size={22} color={Colors.primary} />
          <Text style={styles.voucherText}>
            {voucher ? `Voucher "${voucher}" applied ✅` : 'Add Promo Code / Voucher'}
          </Text>
          <Icon family="ion" name="chevron-forward" size={18} color={Colors.gray} />
        </TouchableOpacity>

        {/* ─── Summary ─── */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          {[
            { label: 'Subtotal', val: `$${total.toFixed(2)}`, icon: 'receipt-outline' },
            { label: 'Shipping', val: shipping === 0 ? 'Free 🎉' : `$${shipping.toFixed(2)}`, icon: 'car-outline' },
            ...(discount > 0 ? [{ label: 'Discount', val: `-$${discount.toFixed(2)}`, icon: 'pricetag-outline' }] : []),
          ].map((row) => (
            <View key={row.label} style={styles.summaryRow}>
              <View style={styles.summaryLeft}>
                <Icon family="ion" name={row.icon as any} size={16} color={Colors.gray} />
                <Text style={styles.summaryLabel}>{row.label}</Text>
              </View>
              <Text style={[styles.summaryVal, row.label === 'Discount' && { color: Colors.success }]}>
                {row.val}
              </Text>
            </View>
          ))}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalVal}>${finalTotal.toFixed(2)}</Text>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* ─── Checkout ─── */}
      <View style={styles.checkoutWrap}>
        <View style={styles.totalPreview}>
          <Text style={styles.totalPreviewLabel}>Total</Text>
          <Text style={styles.totalPreviewVal}>${finalTotal.toFixed(2)}</Text>
        </View>
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() => router.push('/payment')}
        >
          <Icon family="ion" name="lock-closed" size={16} color={Colors.white} />
          <Text style={styles.checkoutText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: Colors.white },
  header:        { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16, gap: 10 },
  title:         { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black },
  badge:         { backgroundColor: Colors.primary, width: 26, height: 26, borderRadius: 13, justifyContent: 'center', alignItems: 'center' },
  badgeText:     { fontFamily: Fonts.bold, fontSize: 13, color: Colors.white },
  cartItem:      { flexDirection: 'row', marginHorizontal: 20, marginBottom: 16, gap: 14 },
  itemImg:       { width: 90, height: 90, borderRadius: 16, resizeMode: 'cover' },
  itemInfo:      { flex: 1 },
  itemName:      { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black, lineHeight: 20 },
  variantRow:    { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 5 },
  colorDot:      { width: 14, height: 14, borderRadius: 7, borderWidth: 1, borderColor: Colors.border },
  variant:       { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray },
  itemBottom:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  itemPrice:     { fontFamily: Fonts.bold, fontSize: 16, color: Colors.primary },
  qtyRow:        { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qBtn:          { width: 28, height: 28, borderRadius: 8, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  qBtnOn:        { backgroundColor: Colors.primary },
  qNum:          { fontFamily: Fonts.bold, fontSize: 15, color: Colors.black, minWidth: 20, textAlign: 'center' },
  deleteBtn:     { justifyContent: 'flex-start', paddingTop: 4 },
  voucherRow:    { flexDirection: 'row', alignItems: 'center', gap: 12, marginHorizontal: 20, padding: 16, backgroundColor: Colors.primaryLight, borderRadius: 16, marginBottom: 16 },
  voucherText:   { flex: 1, fontFamily: Fonts.medium, fontSize: 14, color: Colors.primary },
  summaryCard:   { marginHorizontal: 20, padding: 20, backgroundColor: Colors.lightGray, borderRadius: 20, marginBottom: 16 },
  summaryTitle:  { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, marginBottom: 14 },
  summaryRow:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  summaryLeft:   { flexDirection: 'row', alignItems: 'center', gap: 8 },
  summaryLabel:  { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray },
  summaryVal:    { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  totalRow:      { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 14, borderTopWidth: 1, borderTopColor: Colors.border, marginTop: 4 },
  totalLabel:    { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black },
  totalVal:      { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.primary },
  checkoutWrap:  { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', gap: 14, paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 32, backgroundColor: Colors.white, borderTopWidth: 1, borderTopColor: Colors.border },
  totalPreview:  { justifyContent: 'center' },
  totalPreviewLabel: { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray },
  totalPreviewVal:   { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  checkoutBtn:   { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: Colors.primary, height: 56, borderRadius: 28, shadowColor: Colors.primary, shadowOpacity: 0.3, shadowOffset: { width: 0, height: 8 }, shadowRadius: 16, elevation: 6 },
  checkoutText:  { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
  // Empty
  emptyHero:     { alignItems: 'center', paddingTop: 60, paddingHorizontal: 40, paddingBottom: 32 },
  emptyIconWrap: { width: 110, height: 110, borderRadius: 55, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  emptyTitle:    { fontFamily: Fonts.bold, fontSize: FontSizes.xl, color: Colors.black, textAlign: 'center', marginBottom: 10 },
  emptySub:      { fontFamily: Fonts.regular, fontSize: 15, color: Colors.gray, textAlign: 'center', lineHeight: 22, marginBottom: 28 },
  shopBtn:       { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.primary, paddingHorizontal: 28, paddingVertical: 16, borderRadius: 28 },
  shopBtnText:   { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
  suggestTitle:  { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, paddingHorizontal: 20, marginBottom: 14 },
  suggestCard:   { width: 130, backgroundColor: Colors.lightGray, borderRadius: 16, padding: 10 },
  suggestImg:    { width: '100%', height: 100, borderRadius: 12, resizeMode: 'cover', marginBottom: 8 },
  suggestName:   { fontFamily: Fonts.medium, fontSize: 12, color: Colors.black },
  suggestPrice:  { fontFamily: Fonts.bold, fontSize: 13, color: Colors.primary, marginTop: 3 },
  suggestAddBtn: { marginTop: 8, alignItems: 'center' },
});
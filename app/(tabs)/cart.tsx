import { Icon } from '@/components/ui/Icon';
import { useToast } from '@/components/ui/Toast';
import { Colors } from '@/constants/Colors';
import { PRODUCTS } from '@/constants/Products';
import { Fonts, FontSizes } from '@/constants/Typography';
import { useCart } from '@/store/CartContext';
import { useWishlist } from '@/store/WishlistContext';
import { hapticLight, hapticSuccess } from '@/utils/actions';
import { router } from 'expo-router';
import React from 'react';
import {
  FlatList, Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CartScreen() {
  const { items, total, itemCount, removeItem, updateQty, clearCart } = useCart();
  const { items: wishItems }  = useWishlist();
  const toast                  = useToast();
  const shipping               = total > 100 ? 0 : 5.99;
  const finalTotal             = total + shipping;

  // Produits suggérés = favoris non dans le panier, sinon produits populaires
  const suggestions = wishItems.length > 0
    ? wishItems.filter(p => !items.find(i => i.productId === p.id)).slice(0, 5)
    : PRODUCTS.filter(p => p.isTrending).slice(0, 5);

  const handleRemove = (id: string, name: string) => {
    hapticLight();
    removeItem(id);
    toast.info('Retiré du panier', name);
  };

  // ── Panier vide ─────────────────────────────────────
  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.title}>Mon Panier</Text>
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.emptyHero}>
            <View style={styles.emptyIconWrap}>
              <Icon family="mci" name="cart-outline" size={56} color={Colors.mediumGray} />
            </View>
            <Text style={styles.emptyTitle}>Ton panier est vide</Text>
            <Text style={styles.emptySub}>
              Ajoute des produits depuis n'importe quel écran{'\n'}
              en appuyant sur "Ajouter au panier"
            </Text>
            <TouchableOpacity
              style={styles.shopBtn}
              onPress={() => router.push('/shop-clothing')}
            >
              <Icon family="ion" name="bag-handle-outline" size={18} color={Colors.white} />
              <Text style={styles.shopBtnText}>Découvrir la boutique</Text>
            </TouchableOpacity>
          </View>

          {/* Suggestions basées sur les favoris */}
          {suggestions.length > 0 && (
            <View>
              <Text style={styles.suggestTitle}>
                {wishItems.length > 0 ? '❤️ Depuis tes favoris' : '🔥 Populaires en ce moment'}
              </Text>
              <FlatList
                horizontal
                data={suggestions}
                keyExtractor={p => p.id}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 20, gap: 12, paddingBottom: 32 }}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.suggestCard}
                    onPress={() => router.push({ pathname: '/product', params: { id: item.id } })}
                  >
                    <Image source={{ uri: item.images[0] }} style={styles.suggestImg} />
                    <Text style={styles.suggestName} numberOfLines={1}>{item.name}</Text>
                    <Text style={styles.suggestPrice}>${item.price}</Text>
                    <TouchableOpacity
                      style={styles.suggestAdd}
                      onPress={() => {
                        hapticSuccess();
                        const { addItem } = useCart();
                        // handled via ProductCard normally
                      }}
                    >
                      <Icon family="mci" name="cart-plus" size={16} color={Colors.primary} />
                      <Text style={styles.suggestAddText}>Ajouter</Text>
                    </TouchableOpacity>
                  </TouchableOpacity>
                )}
              />
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Mon Panier</Text>
        <View style={styles.headerRight}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{itemCount}</Text>
          </View>
          <TouchableOpacity
            style={styles.clearBtn}
            onPress={() => {
              hapticLight();
              clearCart();
              toast.info('Panier vidé', 'Tous les articles ont été retirés');
            }}
          >
            <Text style={styles.clearText}>Vider</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ── Articles ── */}
        {items.map((item) => (
          <View key={item.id} style={styles.cartItem}>
            <TouchableOpacity
              onPress={() => router.push({ pathname: '/product', params: { id: item.productId } })}
            >
              <Image source={{ uri: item.img }} style={styles.itemImg} />
            </TouchableOpacity>
            <View style={styles.itemInfo}>
              <TouchableOpacity
                onPress={() => router.push({ pathname: '/product', params: { id: item.productId } })}
              >
                <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
              </TouchableOpacity>
              <View style={styles.variantRow}>
                <View style={[styles.colorDot, { backgroundColor: item.color }]} />
                <Text style={styles.variant}>Taille: {item.size}</Text>
              </View>
              <View style={styles.itemBottom}>
                <Text style={styles.itemPrice}>${(item.price * item.qty).toFixed(2)}</Text>
                {/* Quantité */}
                <View style={styles.qtyRow}>
                  <TouchableOpacity
                    style={[styles.qBtn, item.qty <= 1 && { opacity: 0.4 }]}
                    disabled={item.qty <= 1}
                    onPress={() => { hapticLight(); updateQty(item.id, item.qty - 1); }}
                  >
                    <Icon family="feather" name="minus" size={14} color={Colors.black} />
                  </TouchableOpacity>
                  <Text style={styles.qNum}>{item.qty}</Text>
                  <TouchableOpacity
                    style={[styles.qBtn, styles.qBtnOn]}
                    onPress={() => { hapticLight(); updateQty(item.id, item.qty + 1); }}
                  >
                    <Icon family="feather" name="plus" size={14} color={Colors.white} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => handleRemove(item.id, item.name)}
            >
              <Icon family="ion" name="trash-outline" size={18} color={Colors.danger} />
            </TouchableOpacity>
          </View>
        ))}

        {/* ── Voucher ── */}
        <TouchableOpacity
          style={styles.voucherRow}
          onPress={() => router.push('/add-voucher')}
        >
          <Icon family="mci" name="ticket-percent-outline" size={22} color={Colors.primary} />
          <Text style={styles.voucherText}>Ajouter un code promo / voucher</Text>
          <Icon family="ion" name="chevron-forward" size={18} color={Colors.gray} />
        </TouchableOpacity>

        {/* ── Résumé ── */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Résumé de la commande</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryLeft}>
              <Icon family="ion" name="receipt-outline" size={15} color={Colors.gray} />
              <Text style={styles.summaryLabel}>Sous-total ({itemCount} article{itemCount > 1 ? 's' : ''})</Text>
            </View>
            <Text style={styles.summaryVal}>${total.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <View style={styles.summaryLeft}>
              <Icon family="mci" name="truck-outline" size={15} color={Colors.gray} />
              <Text style={styles.summaryLabel}>Livraison</Text>
            </View>
            <Text style={[styles.summaryVal, shipping === 0 && { color: Colors.success }]}>
              {shipping === 0 ? 'Gratuite 🎉' : `$${shipping.toFixed(2)}`}
            </Text>
          </View>
          {total > 0 && total <= 100 && (
            <View style={styles.freeShipBanner}>
              <Icon family="mci" name="truck-fast-outline" size={16} color={Colors.primary} />
              <Text style={styles.freeShipText}>
                Encore ${(100 - total).toFixed(2)} pour la livraison gratuite !
              </Text>
            </View>
          )}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalVal}>${finalTotal.toFixed(2)}</Text>
          </View>
        </View>

        {/* ── Tu aimeras aussi ── */}
        {suggestions.length > 0 && (
          <View>
            <Text style={styles.suggestTitle}>
              {wishItems.length > 0 ? '❤️ De tes favoris' : '💡 Tu aimeras aussi'}
            </Text>
            <FlatList
              horizontal
              data={suggestions}
              keyExtractor={p => p.id}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20, gap: 12, paddingBottom: 20 }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.suggestCard}
                  onPress={() => router.push({ pathname: '/product', params: { id: item.id } })}
                >
                  <Image source={{ uri: item.images[0] }} style={styles.suggestImg} />
                  <Text style={styles.suggestName} numberOfLines={1}>{item.name}</Text>
                  <Text style={styles.suggestPrice}>${item.price}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* ── Checkout ── */}
      <View style={styles.checkoutWrap}>
        <View style={styles.totalPreview}>
          <Text style={styles.totalPreviewLabel}>Total</Text>
          <Text style={styles.totalPreviewVal}>${finalTotal.toFixed(2)}</Text>
        </View>
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() => { hapticSuccess(); router.push('/payment'); }}
        >
          <Icon family="ion" name="lock-closed" size={16} color={Colors.white} />
          <Text style={styles.checkoutText}>Passer la commande</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:           { flex: 1, backgroundColor: Colors.white },
  header:         { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16, gap: 10 },
  title:          { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black, flex: 1 },
  headerRight:    { flexDirection: 'row', alignItems: 'center', gap: 10 },
  badge:          { backgroundColor: Colors.primary, width: 26, height: 26, borderRadius: 13, justifyContent: 'center', alignItems: 'center' },
  badgeText:      { fontFamily: Fonts.bold, fontSize: 13, color: Colors.white },
  clearBtn:       { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, borderWidth: 1.5, borderColor: Colors.border },
  clearText:      { fontFamily: Fonts.medium, fontSize: 13, color: Colors.gray },
  cartItem:       { flexDirection: 'row', marginHorizontal: 20, marginBottom: 16, gap: 14, backgroundColor: Colors.lightGray, borderRadius: 18, padding: 12 },
  itemImg:        { width: 80, height: 90, borderRadius: 14, resizeMode: 'cover' },
  itemInfo:       { flex: 1 },
  itemName:       { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black, lineHeight: 20 },
  variantRow:     { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 5 },
  colorDot:       { width: 14, height: 14, borderRadius: 7, borderWidth: 1, borderColor: Colors.border },
  variant:        { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray },
  itemBottom:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  itemPrice:      { fontFamily: Fonts.bold, fontSize: 16, color: Colors.primary },
  qtyRow:         { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qBtn:           { width: 28, height: 28, borderRadius: 8, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center' },
  qBtnOn:         { backgroundColor: Colors.primary },
  qNum:           { fontFamily: Fonts.bold, fontSize: 15, color: Colors.black, minWidth: 20, textAlign: 'center' },
  deleteBtn:      { justifyContent: 'center', paddingLeft: 4 },
  voucherRow:     { flexDirection: 'row', alignItems: 'center', gap: 12, marginHorizontal: 20, padding: 16, backgroundColor: Colors.primaryLight, borderRadius: 16, marginBottom: 16 },
  voucherText:    { flex: 1, fontFamily: Fonts.medium, fontSize: 14, color: Colors.primary },
  summaryCard:    { marginHorizontal: 20, padding: 20, backgroundColor: Colors.lightGray, borderRadius: 20, marginBottom: 16 },
  summaryTitle:   { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, marginBottom: 14 },
  summaryRow:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  summaryLeft:    { flexDirection: 'row', alignItems: 'center', gap: 8 },
  summaryLabel:   { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray },
  summaryVal:     { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  freeShipBanner: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: Colors.primaryLight, borderRadius: 12, padding: 10, marginBottom: 12 },
  freeShipText:   { flex: 1, fontFamily: Fonts.medium, fontSize: 12, color: Colors.primary },
  totalRow:       { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 14, borderTopWidth: 1, borderTopColor: Colors.border },
  totalLabel:     { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black },
  totalVal:       { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.primary },
  checkoutWrap:   { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', gap: 14, paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 32, backgroundColor: Colors.white, borderTopWidth: 1, borderTopColor: Colors.border },
  totalPreview:   { justifyContent: 'center' },
  totalPreviewLabel: { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray },
  totalPreviewVal:   { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  checkoutBtn:    { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: Colors.primary, height: 56, borderRadius: 28 },
  checkoutText:   { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
  emptyHero:      { alignItems: 'center', paddingTop: 60, paddingHorizontal: 40, paddingBottom: 32 },
  emptyIconWrap:  { width: 110, height: 110, borderRadius: 55, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  emptyTitle:     { fontFamily: Fonts.bold, fontSize: FontSizes.xl, color: Colors.black, textAlign: 'center', marginBottom: 10 },
  emptySub:       { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray, textAlign: 'center', lineHeight: 21, marginBottom: 28 },
  shopBtn:        { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.primary, paddingHorizontal: 28, paddingVertical: 16, borderRadius: 28 },
  shopBtnText:    { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
  suggestTitle:   { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, paddingHorizontal: 20, marginBottom: 12 },
  suggestCard:    { width: 130, backgroundColor: Colors.lightGray, borderRadius: 16, padding: 10 },
  suggestImg:     { width: '100%', height: 100, borderRadius: 12, resizeMode: 'cover', marginBottom: 8 },
  suggestName:    { fontFamily: Fonts.medium, fontSize: 12, color: Colors.black },
  suggestPrice:   { fontFamily: Fonts.bold, fontSize: 13, color: Colors.primary, marginTop: 3 },
  suggestAdd:     { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 },
  suggestAddText: { fontFamily: Fonts.medium, fontSize: 12, color: Colors.primary },
});
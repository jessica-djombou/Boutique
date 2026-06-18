import React from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon }        from '@/components/ui/Icon';
import { ProductCard } from '@/components/ui/ProductCard';
import { useWishlist } from '@/store/WishlistContext';
import { useCart }     from '@/store/CartContext';
import { useToast }    from '@/components/ui/Toast';
import { hapticSuccess } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';

const { width: W } = Dimensions.get('window');

export default function WishlistScreen() {
  const { items, toggle, count } = useWishlist();
  const { addItem, isInCart }    = useCart();
  const toast                    = useToast();

  const handleAddAllToCart = () => {
    let added = 0;
    items.forEach(p => {
      if (!isInCart(p.id)) {
        hapticSuccess();
        addItem({
          productId: p.id, name: p.name, img: p.images[0],
          price: p.price, size: p.sizes[0], color: p.colors[0], qty: 1,
        });
        added++;
      }
    });
    if (added > 0) {
      toast.success(`${added} article(s) ajouté(s) au panier 🛒`);
    } else {
      toast.info('Déjà dans le panier', 'Tous tes favoris sont déjà dans ton panier');
    }
  };

  // ── État vide ──────────────────────────────────────
  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.title}>Favoris</Text>
          <Icon family="ion" name="heart" size={24} color={Colors.danger} />
        </View>
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Icon family="ion" name="heart-dislike-outline" size={52} color={Colors.mediumGray} />
          </View>
          <Text style={styles.emptyTitle}>Aucun favori pour l'instant</Text>
          <Text style={styles.emptySub}>
            Appuie sur ❤️ sur n'importe quel produit{'\n'}pour l'enregistrer ici
          </Text>
          <TouchableOpacity
            style={styles.exploreBtn}
            onPress={() => router.push('/shop-clothing')}
          >
            <Icon family="mci" name="shopping-outline" size={18} color={Colors.white} />
            <Text style={styles.exploreBtnText}>Explorer la boutique</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Favoris</Text>
        <View style={styles.headerRight}>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{count}</Text>
          </View>
          {items.length > 0 && (
            <TouchableOpacity style={styles.addAllBtn} onPress={handleAddAllToCart}>
              <Icon family="mci" name="cart-plus" size={16} color={Colors.white} />
              <Text style={styles.addAllText}>Tout ajouter</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Grille produits — entièrement connectée */}
      <FlatList
        data={items}
        numColumns={2}
        keyExtractor={i => i.id}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={{ gap: 12 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProductCard item={item} showAddCart />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: Colors.white },
  header:        { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  title:         { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black },
  headerRight:   { flexDirection: 'row', alignItems: 'center', gap: 10 },
  countBadge:    { backgroundColor: Colors.danger, width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  countText:     { fontFamily: Fonts.bold, fontSize: 13, color: Colors.white },
  addAllBtn:     { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: Colors.primary, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  addAllText:    { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.white },
  grid:          { paddingHorizontal: 20, paddingBottom: 40 },
  empty:         { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  emptyIcon:     { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  emptyTitle:    { fontFamily: Fonts.bold, fontSize: FontSizes.xl, color: Colors.black, textAlign: 'center', marginBottom: 10 },
  emptySub:      { fontFamily: Fonts.regular, fontSize: 15, color: Colors.gray, textAlign: 'center', lineHeight: 22, marginBottom: 32 },
  exploreBtn:    { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.primary, paddingHorizontal: 28, paddingVertical: 16, borderRadius: 28 },
  exploreBtnText:{ fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
});
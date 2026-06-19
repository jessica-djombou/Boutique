import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SectionList,
  Image, TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon }        from '@/components/ui/Icon';
import { useWishlist } from '@/store/WishlistContext';
import { useCart }     from '@/store/CartContext';
import { useToast }    from '@/components/ui/Toast';
import { hapticLight, hapticSuccess } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { PRODUCTS } from '@/constants/Products';

// Utilise de vrais produits
const SECTIONS_DATA = [
  { title: 'Aujourd\'hui',   data: PRODUCTS.slice(0, 3).map((p, i) => ({ ...p, time: ['14:32', '11:15', '09:00'][i] })) },
  { title: 'Hier',           data: PRODUCTS.slice(3, 6).map((p, i) => ({ ...p, time: ['18:47', '16:20', '09:55'][i] })) },
  { title: 'Cette semaine',  data: PRODUCTS.slice(6, 9).map((p, i) => ({ ...p, time: ['Lun', 'Dim', 'Sam'][i] })) },
];

const DATE_FILTERS = ['Tous', 'Aujourd\'hui', 'Hier', 'Cette semaine', 'Ce mois'];

export default function RecentlyViewedScreen() {
  const { has, toggle } = useWishlist();
  const { addItem }     = useCart();
  const toast           = useToast();

  const [dateFilter, setDateFilter] = useState('Tous');
  const [sections,   setSections]   = useState(SECTIONS_DATA);

  const filtered = dateFilter === 'Tous'
    ? sections
    : sections.filter((s) => s.title === dateFilter);

  // ✅ Clear all actif
  const handleClearAll = () => {
    hapticLight();
    setSections([]);
    toast.info('Historique effacé', 'Tous les articles visités ont été supprimés');
  };

  // ✅ Heart actif
  const handleWishlist = (item: any) => {
    hapticLight();
    const added = toggle(item);
    added
      ? toast.success('Ajouté aux favoris ❤️', item.name)
      : toast.info('Retiré des favoris', item.name);
  };

  // ✅ Cart actif
  const handleAddCart = (item: any) => {
    hapticSuccess();
    addItem({
      productId: item.id, name: item.name, img: item.images[0],
      price: item.price, size: item.sizes[0], color: item.colors[0], qty: 1,
    });
    toast.success('Ajouté au panier 🛒', item.name);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Vus récemment</Text>
        {/* ✅ Clear all actif */}
        <TouchableOpacity onPress={handleClearAll}>
          <Text style={styles.clearText}>Effacer</Text>
        </TouchableOpacity>
      </View>

      {/* Filtres date */}
      <SectionList
        sections={filtered}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            <View style={styles.filterScroll}>
              {DATE_FILTERS.map((f) => (
                <TouchableOpacity
                  key={f}
                  style={[styles.filterChip, dateFilter === f && styles.filterOn]}
                  onPress={() => { hapticLight(); setDateFilter(f); }}
                >
                  {f !== 'Tous' && (
                    <Icon family="ion" name="calendar-outline" size={13}
                      color={dateFilter === f ? Colors.white : Colors.gray} />
                  )}
                  <Text style={[styles.filterText, dateFilter === f && styles.filterTextOn]}>{f}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>👀</Text>
            <Text style={styles.emptyTitle}>Aucun article vu récemment</Text>
            <TouchableOpacity style={styles.shopBtn} onPress={() => router.push('/shop-clothing')}>
              <Text style={styles.shopBtnText}>Découvrir la boutique</Text>
            </TouchableOpacity>
          </View>
        }
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Icon family="ion" name="time-outline" size={15} color={Colors.gray} />
            <Text style={styles.sectionTitle}>{section.title}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() => { hapticLight(); router.push({ pathname: '/product', params: { id: item.id } }); }}
          >
            <Image source={{ uri: item.images[0] }} style={styles.img} />
            <View style={styles.rowInfo}>
              <Text style={styles.brand}>{item.brand}</Text>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>${item.price}</Text>
              <View style={styles.viewedRow}>
                <Icon family="ion" name="eye-outline" size={11} color={Colors.gray} />
                <Text style={styles.viewedText}>Vu à {(item as any).time}</Text>
              </View>
            </View>
            <View style={styles.rowActions}>
              {/* ✅ Heart actif */}
              <TouchableOpacity
                style={[styles.actionBtn, has(item.id) && styles.actionBtnHeart]}
                onPress={() => handleWishlist(item)}
              >
                <Icon
                  family="ion"
                  name={has(item.id) ? 'heart' : 'heart-outline'}
                  size={18}
                  color={has(item.id) ? Colors.danger : Colors.gray}
                />
              </TouchableOpacity>
              {/* ✅ Cart actif */}
              <TouchableOpacity
                style={[styles.actionBtn, styles.actionBtnCart]}
                onPress={() => handleAddCart(item)}
              >
                <Icon family="mci" name="cart-plus" size={18} color={Colors.white} />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: Colors.white },
  header:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:       { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:         { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  clearText:     { fontFamily: Fonts.medium, fontSize: 14, color: Colors.danger },
  filterScroll:  { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 20, marginBottom: 16 },
  filterChip:    { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, backgroundColor: Colors.lightGray },
  filterOn:      { backgroundColor: Colors.primary },
  filterText:    { fontFamily: Fonts.medium, fontSize: 13, color: Colors.black },
  filterTextOn:  { color: Colors.white },
  list:          { paddingBottom: 40 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginHorizontal: 20, marginTop: 16, marginBottom: 10 },
  sectionTitle:  { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.gray },
  row:           { flexDirection: 'row', alignItems: 'center', gap: 14, marginHorizontal: 20, marginBottom: 12, backgroundColor: Colors.lightGray, borderRadius: 18, padding: 12 },
  img:           { width: 72, height: 72, borderRadius: 14, resizeMode: 'cover' },
  rowInfo:       { flex: 1 },
  brand:         { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
  name:          { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black, marginTop: 2 },
  price:         { fontFamily: Fonts.bold, fontSize: 15, color: Colors.primary, marginTop: 3 },
  viewedRow:     { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  viewedText:    { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
  rowActions:    { gap: 8 },
  actionBtn:     { width: 38, height: 38, borderRadius: 19, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center' },
  actionBtnHeart:{ backgroundColor: '#FFF0F0' },
  actionBtnCart: { backgroundColor: Colors.primary },
  empty:         { alignItems: 'center', paddingTop: 60, paddingHorizontal: 40 },
  emptyIcon:     { fontSize: 52, marginBottom: 14 },
  emptyTitle:    { fontFamily: Fonts.bold, fontSize: 18, color: Colors.black, textAlign: 'center', marginBottom: 20 },
  shopBtn:       { backgroundColor: Colors.primary, paddingHorizontal: 24, paddingVertical: 14, borderRadius: 24 },
  shopBtnText:   { fontFamily: Fonts.bold, fontSize: 15, color: Colors.white },
});
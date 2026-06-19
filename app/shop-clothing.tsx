import React, { useState, useMemo } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, TextInput, Dimensions,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ProductCard, ProductCardList } from '@/components/ui/ProductCard';
import { Icon } from '@/components/ui/Icon';
import {
  PRODUCTS, getSortedBy,
} from '@/constants/Products';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';

const { width: W } = Dimensions.get('window');

const SORTS = [
  { key: 'popular',    label: '🔥 Populaire' },
  { key: 'newest',     label: '🆕 Récent'    },
  { key: 'price_asc',  label: '💰 Prix ↑'    },
  { key: 'price_desc', label: '💎 Prix ↓'    },
  { key: 'rating',     label: '⭐ Note'       },
] as const;

export default function ShopClothingScreen() {
  const { category = 'All' } = useLocalSearchParams<{ category?: string }>();
  const [sort,     setSort]     = useState<typeof SORTS[number]['key']>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [search,   setSearch]   = useState('');

  const filtered = useMemo(() => {
    let p = [...PRODUCTS];
    if (category === 'Trending') {
      p = p.filter((x) => x.isTrending);
    } else if (category === 'New') {
      p = p.filter((x) => x.isNew);
    } else if (category !== 'All') {
      p = p.filter(
        (x) => x.category === category || x.subcategory === category
      );
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      p = p.filter(
        (x) =>
          x.name.toLowerCase().includes(q) ||
          x.brand.toLowerCase().includes(q) ||
          x.tags.some((t) => t.includes(q))
      );
    }
    return getSortedBy(p, sort);
  }, [category, sort, search]);

  return (
    <SafeAreaView style={styles.safe}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={1}>
          {category}
        </Text>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => router.push('/filter')}
        >
          <Icon family="ion" name="options-outline" size={22} color={Colors.black} />
        </TouchableOpacity>
      </View>

      {/* ── Recherche ── */}
      <View style={styles.searchBar}>
        <Icon family="ion" name="search-outline" size={17} color={Colors.gray} />
        <TextInput
          style={styles.searchInput}
          placeholder={`Rechercher...`}
          placeholderTextColor={Colors.mediumGray}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Icon family="ion" name="close-circle" size={17} color={Colors.gray} />
          </TouchableOpacity>
        )}
      </View>

      {/* ── Tris + Toggle vue ── */}
      <View style={styles.sortWrap}>
        <FlatList
          horizontal
          data={SORTS as any}
          keyExtractor={(s) => s.key}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.chip, sort === item.key && styles.chipOn]}
              onPress={() => setSort(item.key)}
            >
              <Text
                style={[
                  styles.chipText,
                  sort === item.key && styles.chipTextOn,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
        />
        <View style={styles.viewToggle}>
          <TouchableOpacity onPress={() => setViewMode('grid')}>
            <Icon
              name="grid-outline"
              size={20}
              color={viewMode === 'grid' ? Colors.primary : Colors.gray}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setViewMode('list')}>
            <Icon
              name="list-outline"
              size={20}
              color={viewMode === 'list' ? Colors.primary : Colors.gray}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Compteur ── */}
      <Text style={styles.count}>
        {filtered.length} article{filtered.length > 1 ? 's' : ''}
      </Text>

      {/* ── Grille ── */}
      {viewMode === 'grid' ? (
        <FlatList
          data={filtered}
          numColumns={2}
          keyExtractor={(p) => p.id}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={{ gap: 12 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>🔍</Text>
              <Text style={styles.emptyText}>Aucun article trouvé</Text>
              <TouchableOpacity
                onPress={() => setSearch('')}
                style={styles.resetBtn}
              >
                <Text style={styles.resetText}>Réinitialiser</Text>
              </TouchableOpacity>
            </View>
          }
          renderItem={({ item }) => (
            <ProductCard item={item} showAddCart style={{ marginBottom: 12 }} />
          )}
        />
      ) : (
        // ── Liste ──
        <FlatList
          data={filtered}
          keyExtractor={(p) => p.id}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>🔍</Text>
              <Text style={styles.emptyText}>Aucun article trouvé</Text>
            </View>
          }
          renderItem={({ item }) => <ProductCardList item={item} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: Colors.white },
  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  iconBtn:     { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:       { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black, flex: 1, textAlign: 'center', marginHorizontal: 8 },
  searchBar:   { flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: 20, backgroundColor: Colors.lightGray, borderRadius: 14, paddingHorizontal: 14, height: 44, marginBottom: 10 },
  searchInput: { flex: 1, fontFamily: Fonts.regular, fontSize: 14, color: Colors.black },
  sortWrap:    { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  chip:        { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: Colors.lightGray, borderWidth: 1.5, borderColor: 'transparent' },
  chipOn:      { backgroundColor: Colors.primaryLight, borderColor: Colors.primary },
  chipText:    { fontFamily: Fonts.medium, fontSize: 12, color: Colors.gray },
  chipTextOn:  { color: Colors.primary },
  viewToggle:  { flexDirection: 'row', gap: 10, paddingRight: 20, marginLeft: 'auto' },
  count:       { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray, paddingHorizontal: 20, marginBottom: 10 },
  grid:        { paddingHorizontal: 20, paddingBottom: 40 },
  empty:       { alignItems: 'center', paddingTop: 60, paddingHorizontal: 40 },
  emptyIcon:   { fontSize: 48, marginBottom: 12 },
  emptyText:   { fontFamily: Fonts.semibold, fontSize: 16, color: Colors.gray, marginBottom: 16 },
  resetBtn:    { backgroundColor: Colors.primaryLight, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20 },
  resetText:   { fontFamily: Fonts.medium, fontSize: 14, color: Colors.primary },
});
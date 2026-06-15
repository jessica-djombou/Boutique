import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import {
  getSortedBy,
  PRODUCTS,
  type Product
} from '@/constants/Products';
import { Fonts, FontSizes } from '@/constants/Typography';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Dimensions,
  FlatList, Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: W } = Dimensions.get('window');
const ITEM_W = (W - 52) / 2;

const SORTS = [
  { key: 'popular',    label: '🔥 Popular'   },
  { key: 'newest',     label: '🆕 Newest'    },
  { key: 'price_asc',  label: '💰 Price ↑'  },
  { key: 'price_desc', label: '💎 Price ↓'  },
  { key: 'rating',     label: '⭐ Rating'    },
] as const;

export default function ShopClothingScreen() {
  const { category = 'All' } = useLocalSearchParams<{ category?: string }>();
  const [sort,     setSort]     = useState<typeof SORTS[number]['key']>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [search,   setSearch]   = useState('');
  const [favs,     setFavs]     = useState(new Set<string>());

  const filtered = useMemo(() => {
    let p = PRODUCTS;
    if (category !== 'All' && category !== 'Trending' && category !== 'New') {
      p = p.filter(x => x.category === category || x.subcategory === category);
    }
    if (category === 'Trending') p = p.filter(x => x.isTrending);
    if (category === 'New')      p = p.filter(x => x.isNew);
    if (search.trim()) {
      const q = search.toLowerCase();
      p = p.filter(x =>
        x.name.toLowerCase().includes(q) ||
        x.brand.toLowerCase().includes(q) ||
        x.tags.some(t => t.includes(q))
      );
    }
    return getSortedBy(p, sort);
  }, [category, sort, search]);

  const toggleFav = (id: string) =>
    setFavs(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const discount = (p: Product) =>
    p.oldPrice ? Math.round((p.oldPrice - p.price) / p.oldPrice * 100) : 0;

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>{category}</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.push('/filter')}>
          <Icon family="ion" name="options-outline" size={22} color={Colors.black} />
        </TouchableOpacity>
      </View>

      {/* Search inline */}
      <View style={styles.searchBar}>
        <Icon family="ion" name="search-outline" size={17} color={Colors.gray} />
        <TextInput
          style={styles.searchInput}
          placeholder={`Rechercher dans ${category}...`}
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

      {/* Sort strip */}
      <View style={styles.sortWrap}>
        <FlatList
          horizontal data={SORTS as any} keyExtractor={s => s.key}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.chip, sort === item.key && styles.chipOn]}
              onPress={() => setSort(item.key)}
            >
              <Text style={[styles.chipText, sort === item.key && styles.chipTextOn]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
        />
        <View style={styles.viewToggle}>
          <TouchableOpacity onPress={() => setViewMode('grid')}>
            <Icon name="grid-outline" size={20} color={viewMode === 'grid' ? Colors.primary : Colors.gray} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setViewMode('list')}>
            <Icon name="list-outline" size={20} color={viewMode === 'list' ? Colors.primary : Colors.gray} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Count */}
      <Text style={styles.count}>{filtered.length} article{filtered.length > 1 ? 's' : ''}</Text>

      {/* Products */}
      {viewMode === 'grid' ? (
        <FlatList
          data={filtered}
          numColumns={2}
          keyExtractor={p => p.id}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={{ gap: 12 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>🔍</Text>
              <Text style={styles.emptyText}>Aucun article trouvé</Text>
              <TouchableOpacity onPress={() => setSearch('')} style={styles.resetBtn}>
                <Text style={styles.resetText}>Réinitialiser</Text>
              </TouchableOpacity>
            </View>
          }
          renderItem={({ item }) => {
            const disc = discount(item);
            return (
              <TouchableOpacity
                style={styles.card}
                onPress={() => router.push('/product')}
                activeOpacity={0.86}
              >
                <View style={styles.imgWrap}>
                  <Image source={{ uri: item.images[0] }} style={styles.cardImg} />
                  {disc > 0 && (
                    <View style={styles.discBadge}><Text style={styles.discText}>-{disc}%</Text></View>
                  )}
                  {item.isNew && !item.isSale && (
                    <View style={styles.newBadge}><Text style={styles.newText}>NEW</Text></View>
                  )}
                  {item.isTrending && (
                    <View style={styles.trendBadge}>
                      <Icon family="ion" name="trending-up" size={10} color={Colors.white} />
                    </View>
                  )}
                  <TouchableOpacity style={styles.favBtn} onPress={() => toggleFav(item.id)}>
                    <Icon
                      family="ion"
                      name={favs.has(item.id) ? 'heart' : 'heart-outline'}
                      size={16}
                      color={favs.has(item.id) ? Colors.danger : Colors.gray}
                    />
                  </TouchableOpacity>
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardBrand}>{item.brand}</Text>
                  <Text style={styles.cardName} numberOfLines={2}>{item.name}</Text>
                  <View style={styles.priceRow}>
                    <Text style={styles.price}>${item.price}</Text>
                    {item.oldPrice && <Text style={styles.oldPrice}>${item.oldPrice}</Text>}
                  </View>
                  <View style={styles.starRow}>
                    <Icon family="fa5" name="star" size={10} color="#FFB800" />
                    <Text style={styles.ratingText}>{item.rating} · {item.sold.toLocaleString()} sold</Text>
                  </View>
                  {/* Color dots */}
                  <View style={styles.colorDots}>
                    {item.colors.slice(0, 4).map((c, i) => (
                      <View key={i} style={[styles.colorDot, { backgroundColor: c },
                        c === '#FFFFFF' && { borderWidth: 1, borderColor: Colors.border }]} />
                    ))}
                    {item.colors.length > 4 && (
                      <Text style={styles.moreColors}>+{item.colors.length - 4}</Text>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={p => p.id}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const disc = discount(item);
            return (
              <TouchableOpacity style={styles.listCard} onPress={() => router.push('/product')}>
                <View style={styles.listImgWrap}>
                  <Image source={{ uri: item.images[0] }} style={styles.listImg} />
                  {disc > 0 && <View style={styles.discBadge}><Text style={styles.discText}>-{disc}%</Text></View>}
                </View>
                <View style={styles.listInfo}>
                  <Text style={styles.cardBrand}>{item.brand}</Text>
                  <Text style={styles.cardName} numberOfLines={2}>{item.name}</Text>
                  <View style={styles.starRow}>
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
                <TouchableOpacity onPress={() => toggleFav(item.id)} style={{ justifyContent: 'center' }}>
                  <Icon
                    family="ion"
                    name={favs.has(item.id) ? 'heart' : 'heart-outline'}
                    size={22}
                    color={favs.has(item.id) ? Colors.danger : Colors.gray}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:       { flex: 1, backgroundColor: Colors.white },
  header:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:    { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:      { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  searchBar:  { flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: 20, backgroundColor: Colors.lightGray, borderRadius: 14, paddingHorizontal: 14, height: 44, marginBottom: 10 },
  searchInput:{ flex: 1, fontFamily: Fonts.regular, fontSize: 14, color: Colors.black },
  sortWrap:   { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  chip:       { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: Colors.lightGray, borderWidth: 1.5, borderColor: 'transparent' },
  chipOn:     { backgroundColor: Colors.primaryLight, borderColor: Colors.primary },
  chipText:   { fontFamily: Fonts.medium, fontSize: 12, color: Colors.gray },
  chipTextOn: { color: Colors.primary },
  viewToggle: { flexDirection: 'row', gap: 10, paddingRight: 20, marginLeft: 'auto' },
  count:      { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray, paddingHorizontal: 20, marginBottom: 10 },
  grid:       { paddingHorizontal: 20, paddingBottom: 40 },
  card:       { width: ITEM_W, marginBottom: 16 },
  imgWrap:    { width: ITEM_W, height: ITEM_W * 1.25, borderRadius: 16, overflow: 'hidden', backgroundColor: Colors.lightGray },
  cardImg:    { width: '100%', height: '100%', resizeMode: 'cover' },
  discBadge:  { position: 'absolute', top: 9, left: 9, backgroundColor: Colors.danger, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8 },
  discText:   { fontFamily: Fonts.bold, fontSize: 11, color: Colors.white },
  newBadge:   { position: 'absolute', top: 9, left: 9, backgroundColor: Colors.success, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8 },
  newText:    { fontFamily: Fonts.bold, fontSize: 11, color: Colors.white },
  trendBadge: { position: 'absolute', top: 9, right: 38, width: 22, height: 22, borderRadius: 11, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  favBtn:     { position: 'absolute', top: 9, right: 9, width: 30, height: 30, borderRadius: 15, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center' },
  cardInfo:   { paddingTop: 8 },
  cardBrand:  { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
  cardName:   { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.black, lineHeight: 17, marginTop: 2 },
  priceRow:   { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 5 },
  price:      { fontFamily: Fonts.bold, fontSize: 15, color: Colors.primary },
  oldPrice:   { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray, textDecorationLine: 'line-through' },
  starRow:    { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 3 },
  ratingText: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
  colorDots:  { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 5 },
  colorDot:   { width: 12, height: 12, borderRadius: 6 },
  moreColors: { fontFamily: Fonts.regular, fontSize: 10, color: Colors.gray },
  listCard:   { flexDirection: 'row', gap: 14, marginBottom: 14, backgroundColor: Colors.lightGray, borderRadius: 18, padding: 12 },
  listImgWrap:{ width: 100, height: 120, borderRadius: 14, overflow: 'hidden', backgroundColor: Colors.border },
  listImg:    { width: '100%', height: '100%', resizeMode: 'cover' },
  listInfo:   { flex: 1 },
  empty:      { alignItems: 'center', paddingTop: 60, paddingHorizontal: 40 },
  emptyIcon:  { fontSize: 48, marginBottom: 12 },
  emptyText:  { fontFamily: Fonts.semibold, fontSize: 16, color: Colors.gray, marginBottom: 16 },
  resetBtn:   { backgroundColor: Colors.primaryLight, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20 },
  resetText:  { fontFamily: Fonts.medium, fontSize: 14, color: Colors.primary },
});
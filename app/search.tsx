import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, FlatList, Image,
  TouchableOpacity, Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Icon }        from '@/components/ui/Icon';
import { useWishlist } from '@/store/WishlistContext';
import { useCart }     from '@/store/CartContext';
import { useToast }    from '@/components/ui/Toast';
import { hapticLight, hapticSuccess } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { PRODUCTS, searchProducts, type Product } from '@/constants/Products';

const { width: W } = Dimensions.get('window');

const RECENTS   = ['Summer dress', 'Nike sneakers', 'Leather bag', 'Gold watch'];
const POP_TAGS  = ['🔥 Trending', '💄 Beauty', '👗 Dresses', '👟 Shoes', '👜 Bags', '⌚ Watches'];

type Mode = 'empty' | 'results' | 'image_scan' | 'image_found';

export default function SearchScreen() {
  const { has, toggle } = useWishlist();
  const { addItem }     = useCart();
  const toast           = useToast();

  const [query,   setQuery]   = useState('');
  const [mode,    setMode]    = useState<Mode>('empty');
  const [imgUri,  setImgUri]  = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [recents, setRecents] = useState(RECENTS);

  const results = query.length > 0 ? searchProducts(query) : PRODUCTS.slice(0, 12);

  const handleChange = (t: string) => {
    setQuery(t);
    setMode(t.length > 0 ? 'results' : 'empty');
  };

  const handleSelectRecent = (s: string) => {
    setQuery(s);
    setMode('results');
  };

  const handleRemoveRecent = (s: string) => {
    setRecents((p) => p.filter((x) => x !== s));
  };

  const handleCamera = async () => {
    const r = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.8 });
    if (!r.canceled) {
      setImgUri(r.assets[0].uri);
      setMode('image_scan');
      setScanning(true);
      setTimeout(() => { setScanning(false); setMode('image_found'); }, 2000);
    }
  };

  // ✅ Wishlist sur résultat
  const handleWishlist = (item: Product) => {
    hapticLight();
    const added = toggle(item);
    added
      ? toast.success('Ajouté aux favoris ❤️', item.name)
      : toast.info('Retiré des favoris', item.name);
  };

  // ✅ Panier depuis résultats
  const handleAddCart = (item: Product) => {
    hapticSuccess();
    addItem({
      productId: item.id, name: item.name, img: item.images[0],
      price: item.price, size: item.sizes[0], color: item.colors[0], qty: 1,
    });
    toast.success('Ajouté au panier 🛒', item.name);
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Barre de recherche */}
      <View style={styles.searchRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <View style={styles.inputBox}>
          <Icon family="ion" name="search-outline" size={18} color={Colors.gray} />
          <TextInput
            style={styles.input}
            placeholder="Rechercher..."
            placeholderTextColor={Colors.mediumGray}
            value={query}
            onChangeText={handleChange}
            autoFocus
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => { setQuery(''); setMode('empty'); }}>
              <Icon family="ion" name="close-circle" size={18} color={Colors.gray} />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.cameraBtn} onPress={handleCamera}>
          <Icon family="ion" name="camera-outline" size={22} color={Colors.black} />
        </TouchableOpacity>
      </View>

      {/* Empty state */}
      {mode === 'empty' && (
        <View style={styles.body}>
          <Text style={styles.sTitle}>Recherches récentes</Text>
          <View style={styles.tagWrap}>
            {recents.map((s) => (
              <View key={s} style={styles.recentTag}>
                <TouchableOpacity onPress={() => handleSelectRecent(s)} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Icon family="ion" name="time-outline" size={14} color={Colors.gray} />
                  <Text style={styles.recentText}>{s}</Text>
                </TouchableOpacity>
                {/* ✅ Supprimer recherche récente */}
                <TouchableOpacity onPress={() => handleRemoveRecent(s)} style={{ marginLeft: 6 }}>
                  <Icon family="ion" name="close" size={14} color={Colors.gray} />
                </TouchableOpacity>
              </View>
            ))}
          </View>
          <Text style={[styles.sTitle, { marginTop: 24 }]}>Populaire</Text>
          <View style={styles.tagWrap}>
            {POP_TAGS.map((t) => (
              <TouchableOpacity
                key={t}
                style={styles.popTag}
                onPress={() => handleChange(t.split(' ').slice(1).join(' '))}
              >
                <Text style={styles.popText}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Résultats */}
      {mode === 'results' && (
        <FlatList
          data={results}
          keyExtractor={(p) => p.id}
          contentContainerStyle={styles.resultList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>🔍</Text>
              <Text style={styles.emptyText}>Aucun résultat pour "{query}"</Text>
            </View>
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.resultRow}
              onPress={() => { hapticLight(); router.push({ pathname: '/product', params: { id: item.id } }); }}
            >
              <Image source={{ uri: item.images[0] }} style={styles.resultImg} />
              <View style={styles.resultInfo}>
                <Text style={styles.resultBrand}>{item.brand}</Text>
                <Text style={styles.resultName}>{item.name}</Text>
                <View style={styles.resultMeta}>
                  <Icon family="fa5" name="star" size={10} color="#FFB800" />
                  <Text style={styles.resultRating}>{item.rating}</Text>
                </View>
                <Text style={styles.resultPrice}>${item.price}</Text>
              </View>
              <View style={styles.resultActions}>
                {/* ✅ Heart actif */}
                <TouchableOpacity
                  style={[styles.resultBtn, has(item.id) && styles.resultBtnHeart]}
                  onPress={() => handleWishlist(item)}
                >
                  <Icon
                    family="ion"
                    name={has(item.id) ? 'heart' : 'heart-outline'}
                    size={18}
                    color={has(item.id) ? Colors.danger : Colors.gray}
                  />
                </TouchableOpacity>
                {/* ✅ Panier actif */}
                <TouchableOpacity
                  style={[styles.resultBtn, styles.resultBtnCart]}
                  onPress={() => handleAddCart(item)}
                >
                  <Icon family="mci" name="cart-plus" size={18} color={Colors.white} />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      {/* Image scan */}
      {mode === 'image_scan' && imgUri && (
        <View style={styles.scanArea}>
          <View style={styles.scanCard}>
            <Image source={{ uri: imgUri }} style={styles.scanImg} />
            <View style={styles.scanOverlay}>
              <View style={styles.scanCornerTL} />
              <View style={styles.scanCornerTR} />
              <View style={styles.scanCornerBL} />
              <View style={styles.scanCornerBR} />
            </View>
          </View>
          <Text style={styles.scanText}>🔍 Analyse en cours...</Text>
          <Text style={styles.scanSub}>Recherche d'articles similaires</Text>
        </View>
      )}

      {/* Image résultats */}
      {mode === 'image_found' && imgUri && (
        <View style={styles.imgResultArea}>
          <TouchableOpacity style={styles.imgPreviewRow} onPress={() => setMode('results')}>
            <Image source={{ uri: imgUri }} style={styles.imgPreview} />
            <View style={styles.imgFound}>
              <Text style={styles.imgFoundTitle}>✅ Image reconnue !</Text>
              <Text style={styles.imgFoundSub}>{PRODUCTS.length} articles similaires trouvés</Text>
            </View>
          </TouchableOpacity>
          <Text style={styles.sTitle}>Articles similaires</Text>
          <FlatList
            data={PRODUCTS.slice(0, 6)}
            numColumns={2}
            keyExtractor={(p) => `img-${p.id}`}
            contentContainerStyle={{ gap: 12, paddingBottom: 40 }}
            columnWrapperStyle={{ gap: 12 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.imgCard}
                onPress={() => router.push({ pathname: '/product', params: { id: item.id } })}
              >
                <Image source={{ uri: item.images[0] }} style={styles.imgCardImg} />
                <View style={styles.imgCardInfo}>
                  <Text style={styles.imgCardName} numberOfLines={1}>{item.name}</Text>
                  <Text style={styles.imgCardPrice}>${item.price}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: Colors.white },
  searchRow:     { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, gap: 10 },
  backBtn:       { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  inputBox:      { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.lightGray, borderRadius: 14, paddingHorizontal: 14, height: 48, gap: 8 },
  input:         { flex: 1, fontFamily: Fonts.regular, fontSize: 15, color: Colors.black },
  cameraBtn:     { width: 48, height: 48, borderRadius: 14, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  body:          { flex: 1, paddingHorizontal: 20, paddingTop: 12 },
  sTitle:        { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, marginBottom: 12 },
  tagWrap:       { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  recentTag:     { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.lightGray, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20 },
  recentText:    { fontFamily: Fonts.regular, fontSize: 13, color: Colors.black },
  popTag:        { backgroundColor: Colors.primaryLight, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  popText:       { fontFamily: Fonts.medium, fontSize: 13, color: Colors.primary },
  resultList:    { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 40 },
  resultRow:     { flexDirection: 'row', alignItems: 'center', marginBottom: 14, gap: 12, backgroundColor: Colors.lightGray, borderRadius: 16, padding: 12 },
  resultImg:     { width: 70, height: 70, borderRadius: 12, resizeMode: 'cover' },
  resultInfo:    { flex: 1 },
  resultBrand:   { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
  resultName:    { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black, marginTop: 2 },
  resultMeta:    { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
  resultRating:  { fontFamily: Fonts.regular, fontSize: 11, color: Colors.black },
  resultPrice:   { fontFamily: Fonts.bold, fontSize: 15, color: Colors.primary, marginTop: 4 },
  resultActions: { gap: 8 },
  resultBtn:     { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center' },
  resultBtnHeart:{ backgroundColor: '#FFF0F0' },
  resultBtnCart: { backgroundColor: Colors.primary },
  empty:         { alignItems: 'center', paddingTop: 60 },
  emptyIcon:     { fontSize: 48, marginBottom: 12 },
  emptyText:     { fontFamily: Fonts.regular, fontSize: 15, color: Colors.gray },
  scanArea:      { flex: 1, alignItems: 'center', paddingTop: 24, paddingHorizontal: 32 },
  scanCard:      { width: W - 64, height: W - 64, borderRadius: 20, overflow: 'hidden', marginBottom: 24 },
  scanImg:       { width: '100%', height: '100%', resizeMode: 'cover' },
  scanOverlay:   { ...StyleSheet.absoluteFillObject as any, backgroundColor: 'rgba(59,94,248,0.15)' },
  scanCornerTL:  { position: 'absolute', top: 16, left: 16, width: 28, height: 28, borderTopWidth: 3, borderLeftWidth: 3, borderColor: Colors.primary, borderTopLeftRadius: 6 },
  scanCornerTR:  { position: 'absolute', top: 16, right: 16, width: 28, height: 28, borderTopWidth: 3, borderRightWidth: 3, borderColor: Colors.primary, borderTopRightRadius: 6 },
  scanCornerBL:  { position: 'absolute', bottom: 16, left: 16, width: 28, height: 28, borderBottomWidth: 3, borderLeftWidth: 3, borderColor: Colors.primary, borderBottomLeftRadius: 6 },
  scanCornerBR:  { position: 'absolute', bottom: 16, right: 16, width: 28, height: 28, borderBottomWidth: 3, borderRightWidth: 3, borderColor: Colors.primary, borderBottomRightRadius: 6 },
  scanText:      { fontFamily: Fonts.bold, fontSize: 18, color: Colors.primary },
  scanSub:       { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray, marginTop: 8 },
  imgResultArea: { flex: 1, paddingHorizontal: 20 },
  imgPreviewRow: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 16, marginBottom: 8 },
  imgPreview:    { width: 80, height: 80, borderRadius: 16, resizeMode: 'cover' },
  imgFound:      { flex: 1 },
  imgFoundTitle: { fontFamily: Fonts.bold, fontSize: 15, color: Colors.success },
  imgFoundSub:   { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray, marginTop: 4 },
  imgCard:       { flex: 1, borderRadius: 16, overflow: 'hidden', backgroundColor: Colors.lightGray },
  imgCardImg:    { width: '100%', height: 140, resizeMode: 'cover' },
  imgCardInfo:   { padding: 10 },
  imgCardName:   { fontFamily: Fonts.medium, fontSize: 12, color: Colors.black },
  imgCardPrice:  { fontFamily: Fonts.bold, fontSize: 14, color: Colors.primary, marginTop: 3 },
});
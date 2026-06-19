import { Colors } from '@/constants/Colors';
import { IMAGES } from '@/constants/Images';
import { Fonts, FontSizes } from '@/constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import React, { useState } from 'react';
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

const RECENTS  = ['Summer dress', 'Nike sneakers', 'Leather bag', 'Gold watch'];
const POP_TAGS = ['🔥 Trending', '💄 Beauty', '👗 Dresses', '👟 Shoes', '👜 Bags', '⌚ Watches'];

const ALL = [
  { id: '1', img: IMAGES.product1,  name: 'Sunglasses Pro',   price: '$17.00', cat: 'Accessories' },
  { id: '2', img: IMAGES.product2,  name: 'Elite Sneakers',   price: '$89.00', cat: 'Shoes' },
  { id: '3', img: IMAGES.clothing,  name: 'Summer Dress',     price: '$32.00', cat: 'Clothing' },
  { id: '4', img: IMAGES.bags,      name: 'City Bag',         price: '$55.00', cat: 'Bags' },
  { id: '5', img: IMAGES.watches,   name: 'Classic Watch',    price: '$199.00', cat: 'Watches' },
  { id: '6', img: IMAGES.hoodies,   name: 'Cozy Hoodie',      price: '$45.00', cat: 'Clothing' },
  { id: '7', img: IMAGES.product3,  name: 'Perfume Set',      price: '$21.00', cat: 'Beauty' },
  { id: '8', img: IMAGES.lingerie,  name: 'Silk Set',         price: '$38.00', cat: 'Lingerie' },
];

type Mode = 'empty' | 'results' | 'image_scan' | 'image_found';

export default function SearchScreen() {
  const [query,    setQuery]    = useState('');
  const [mode,     setMode]     = useState<Mode>('empty');
  const [imgUri,   setImgUri]   = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);

  const results = ALL.filter(
    (p) => p.name.toLowerCase().includes(query.toLowerCase()) ||
           p.cat.toLowerCase().includes(query.toLowerCase())
  );

  const handleChange = (t: string) => {
    setQuery(t);
    setMode(t.length > 0 ? 'results' : 'empty');
  };

  const handleCamera = async () => {
      // 1. Demande la permission caméra
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
  if (status !== 'granted') {
    alert('Permission caméra refusée !');
    return;
  }
    const r = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.8 });
    if (!r.canceled) {
      setImgUri(r.assets[0].uri);
      setMode('image_scan');
      setScanning(true);
      setTimeout(() => { setScanning(false); setMode('image_found'); }, 2000);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* ─── Search Bar ─── */}
      <View style={styles.searchRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <View style={styles.inputBox}>
          <Ionicons name="search-outline" size={18} color={Colors.gray} />
          <TextInput
            style={styles.input}
            placeholder="Search products..."
            placeholderTextColor={Colors.mediumGray}
            value={query}
            onChangeText={handleChange}
            autoFocus
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => { setQuery(''); setMode('empty'); }}>
              <Ionicons name="close-circle" size={18} color={Colors.gray} />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.cameraBtn} onPress={handleCamera}>
          <Ionicons name="camera-outline" size={22} color={Colors.black} />
        </TouchableOpacity>
      </View>

      {/* ─── Empty State ─── */}
      {mode === 'empty' && (
        <View style={styles.body}>
          <Text style={styles.sTitle}>Recent Searches</Text>
          <View style={styles.tagWrap}>
            {RECENTS.map((s) => (
              <TouchableOpacity key={s} style={styles.recentTag} onPress={() => handleChange(s)}>
                <Ionicons name="time-outline" size={14} color={Colors.gray} />
                <Text style={styles.recentText}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={[styles.sTitle, { marginTop: 24 }]}>Popular</Text>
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

      {/* ─── Results ─── */}
      {mode === 'results' && (
        <FlatList
          data={results}
          keyExtractor={(p) => p.id}
          contentContainerStyle={styles.resultList}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>🔍</Text>
              <Text style={styles.emptyText}>Aucun résultat pour "{query}"</Text>
            </View>
          }
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.resultRow} onPress={() => router.push('/product')}>
              <Image source={{ uri: item.img }} style={styles.resultImg} />
              <View style={styles.resultInfo}>
                <Text style={styles.resultName}>{item.name}</Text>
                <Text style={styles.resultCat}>{item.cat}</Text>
                <Text style={styles.resultPrice}>{item.price}</Text>
              </View>
              <TouchableOpacity style={styles.resultFav}>
                <Ionicons name="heart-outline" size={20} color={Colors.gray} />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}

      {/* ─── Image Scan (Écran 31 - Recognizing) ─── */}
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

      {/* ─── Image Results (Écrans 32-33) ─── */}
      {mode === 'image_found' && imgUri && (
        <View style={styles.imgResultArea}>
          <View style={styles.imgPreviewRow}>
            <Image source={{ uri: imgUri }} style={styles.imgPreview} />
            <View style={styles.imgFound}>
              <Text style={styles.imgFoundTitle}>✅ Image reconnue</Text>
              <Text style={styles.imgFoundSub}>12 articles similaires trouvés</Text>
            </View>
          </View>
          <Text style={styles.sTitle}>Articles similaires</Text>
          <FlatList
            data={ALL.slice(0, 4)}
            numColumns={2}
            keyExtractor={(p) => `img-${p.id}`}
            contentContainerStyle={{ gap: 12 }}
            columnWrapperStyle={{ gap: 12 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.imgCard}
                onPress={() => router.push('/product')}
              >
                <Image source={{ uri: item.img }} style={styles.imgCardImg} />
                <Text style={styles.imgCardPrice}>{item.price}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const { width: W } = Dimensions.get('window');

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: Colors.white },
  searchRow:   { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, gap: 10 },
  backBtn:     { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  inputBox:    { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.lightGray, borderRadius: 14, paddingHorizontal: 14, height: 48, gap: 8 },
  input:       { flex: 1, fontFamily: Fonts.regular, fontSize: 15, color: Colors.black },
  cameraBtn:   { width: 48, height: 48, borderRadius: 14, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  body:        { flex: 1, paddingHorizontal: 20, paddingTop: 12 },
  sTitle:      { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, marginBottom: 12 },
  tagWrap:     { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  recentTag:   { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: Colors.lightGray, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20 },
  recentText:  { fontFamily: Fonts.regular, fontSize: 13, color: Colors.black },
  popTag:      { backgroundColor: Colors.primaryLight, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  popText:     { fontFamily: Fonts.medium, fontSize: 13, color: Colors.primary },
  resultList:  { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 40 },
  resultRow:   { flexDirection: 'row', alignItems: 'center', marginBottom: 14, gap: 12 },
  resultImg:   { width: 72, height: 72, borderRadius: 14, resizeMode: 'cover' },
  resultInfo:  { flex: 1 },
  resultName:  { fontFamily: Fonts.semibold, fontSize: 15, color: Colors.black },
  resultCat:   { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  resultPrice: { fontFamily: Fonts.bold, fontSize: 15, color: Colors.primary, marginTop: 4 },
  resultFav:   { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  empty:       { alignItems: 'center', paddingTop: 60 },
  emptyIcon:   { fontSize: 48, marginBottom: 12 },
  emptyText:   { fontFamily: Fonts.regular, fontSize: 15, color: Colors.gray },
  scanArea:    { flex: 1, alignItems: 'center', paddingTop: 24, paddingHorizontal: 32 },
  scanCard:    { width: W - 64, height: W - 64, borderRadius: 20, overflow: 'hidden', marginBottom: 24 },
  scanImg:     { width: '100%', height: '100%', resizeMode: 'cover' },
  scanOverlay: { ...StyleSheet.absoluteFillObject as any, backgroundColor: 'rgba(59,94,248,0.15)' },
  scanCornerTL: { position: 'absolute', top: 16, left: 16, width: 28, height: 28, borderTopWidth: 3, borderLeftWidth: 3, borderColor: Colors.primary, borderTopLeftRadius: 6 },
  scanCornerTR: { position: 'absolute', top: 16, right: 16, width: 28, height: 28, borderTopWidth: 3, borderRightWidth: 3, borderColor: Colors.primary, borderTopRightRadius: 6 },
  scanCornerBL: { position: 'absolute', bottom: 16, left: 16, width: 28, height: 28, borderBottomWidth: 3, borderLeftWidth: 3, borderColor: Colors.primary, borderBottomLeftRadius: 6 },
  scanCornerBR: { position: 'absolute', bottom: 16, right: 16, width: 28, height: 28, borderBottomWidth: 3, borderRightWidth: 3, borderColor: Colors.primary, borderBottomRightRadius: 6 },
  scanText:    { fontFamily: Fonts.bold, fontSize: 18, color: Colors.primary },
  scanSub:     { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray, marginTop: 8 },
  imgResultArea: { flex: 1, paddingHorizontal: 20 },
  imgPreviewRow: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 16, marginBottom: 8 },
  imgPreview:  { width: 80, height: 80, borderRadius: 16, resizeMode: 'cover' },
  imgFound:    { flex: 1 },
  imgFoundTitle: { fontFamily: Fonts.bold, fontSize: 15, color: Colors.success },
  imgFoundSub: { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray, marginTop: 4 },
  imgCard:     { flex: 1, borderRadius: 16, overflow: 'hidden', backgroundColor: Colors.lightGray },
  imgCardImg:  { width: '100%', height: 140, resizeMode: 'cover' },
  imgCardPrice: { fontFamily: Fonts.bold, fontSize: 13, color: Colors.black, padding: 8 },
});
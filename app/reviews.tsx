import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, Image,
  TouchableOpacity, ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon }    from '@/components/ui/Icon';
import { useToast } from '@/components/ui/Toast';
import { hapticLight, hapticSuccess } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';

const REVIEWS = [
  { id: '1', user: 'Sarah K.',  rating: 5, text: 'Amazing quality! Exactly as pictured. Fast delivery!', avatar: IMAGES.recent1, date: '2 jours', helpful: 24, imgs: [IMAGES.product1] },
  { id: '2', user: 'Emma L.',   rating: 4, text: 'Great product. La couleur est légèrement différente IRL.', avatar: IMAGES.recent2, date: '1 semaine', helpful: 12, imgs: [] },
  { id: '3', user: 'Maria D.',  rating: 5, text: 'Absolument adoré ! Je rachèterai sans hésiter.',         avatar: IMAGES.recent3, date: '2 semaines', helpful: 31, imgs: [IMAGES.clothing, IMAGES.product2] },
  { id: '4', user: 'Luna R.',   rating: 3, text: 'Bien mais la taille est petite. Prendre une taille au-dessus.', avatar: IMAGES.recent4, date: '3 semaines', helpful: 8, imgs: [] },
  { id: '5', user: 'Anna P.',   rating: 5, text: 'Parfait ! Exactement ce qu\'il me fallait pour l\'été.', avatar: IMAGES.recent1, date: '1 mois', helpful: 19, imgs: [IMAGES.story1] },
];

const DIST   = [5, 4, 3, 2, 1];
const COUNTS = [148, 89, 34, 12, 8];
const TOTAL  = COUNTS.reduce((a, b) => a + b, 0);

function Stars({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Icon key={i} family="fa5" name="star" size={size} color={i < rating ? '#FFB800' : Colors.lightGray} />
      ))}
    </View>
  );
}

export default function ReviewsScreen() {
  const toast = useToast();
  const [filter, setFilter] = useState<number | null>(null);
  const [helpfulClicked, setHelpfulClicked] = useState<Set<string>>(new Set());
  const [helpfulCounts, setHelpfulCounts] = useState<Record<string, number>>(
    Object.fromEntries(REVIEWS.map((r) => [r.id, r.helpful]))
  );

  const avg      = (REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length).toFixed(1);
  const filtered = filter ? REVIEWS.filter((r) => r.rating === filter) : REVIEWS;

  // ✅ Helpful actif
  const handleHelpful = (id: string) => {
    hapticLight();
    const newSet = new Set(helpfulClicked);
    if (newSet.has(id)) {
      newSet.delete(id);
      setHelpfulCounts((p) => ({ ...p, [id]: p[id] - 1 }));
    } else {
      newSet.add(id);
      setHelpfulCounts((p) => ({ ...p, [id]: p[id] + 1 }));
      toast.success('Merci !', 'Avis marqué comme utile');
    }
    setHelpfulClicked(newSet);
  };

  // ✅ Write review navigue correctement
  const handleWriteReview = () => {
    hapticSuccess();
    router.push('/write-review');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Avis clients</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Résumé */}
        <View style={styles.summary}>
          <View style={styles.avgBox}>
            <Text style={styles.avgNum}>{avg}</Text>
            <Stars rating={Math.round(Number(avg))} size={14} />
            <Text style={styles.totalText}>{TOTAL} avis</Text>
          </View>
          <View style={styles.bars}>
            {DIST.map((star, i) => (
              <TouchableOpacity
                key={star}
                style={styles.barRow}
                onPress={() => { hapticLight(); setFilter(filter === star ? null : star); }}
              >
                <Text style={styles.starLabel}>{star}</Text>
                <Icon family="fa5" name="star" size={10} color="#FFB800" />
                <View style={styles.barTrack}>
                  <View style={[
                    styles.barFill,
                    { width: `${(COUNTS[i] / TOTAL) * 100}%` as any },
                    filter === star && { backgroundColor: Colors.primary },
                  ]} />
                </View>
                <Text style={styles.barCount}>{COUNTS[i]}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Filtres */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          <TouchableOpacity
            style={[styles.chip, !filter && styles.chipOn]}
            onPress={() => { hapticLight(); setFilter(null); }}
          >
            <Text style={[styles.chipText, !filter && styles.chipTextOn]}>Tous</Text>
          </TouchableOpacity>
          {DIST.map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.chip, filter === s && styles.chipOn]}
              onPress={() => { hapticLight(); setFilter(filter === s ? null : s); }}
            >
              <Icon family="fa5" name="star" size={11} color={filter === s ? Colors.white : '#FFB800'} />
              <Text style={[styles.chipText, filter === s && styles.chipTextOn]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Liste avis */}
        {filtered.map((r) => (
          <View key={r.id} style={styles.card}>
            <View style={styles.cardTop}>
              <Image source={{ uri: r.avatar }} style={styles.avatar} />
              <View style={{ flex: 1 }}>
                <Text style={styles.userName}>{r.user}</Text>
                <Stars rating={r.rating} />
              </View>
              <Text style={styles.date}>Il y a {r.date}</Text>
            </View>
            <Text style={styles.reviewText}>{r.text}</Text>
            {r.imgs.length > 0 && (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
                {r.imgs.map((img, i) => (
                  <TouchableOpacity key={i} onPress={() => toast.info('Image', 'Aperçu de la photo')}>
                    <Image source={{ uri: img }} style={styles.reviewImg} />
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
            {/* ✅ Helpful actif */}
            <View style={styles.cardActions}>
              <TouchableOpacity
                style={[styles.helpBtn, helpfulClicked.has(r.id) && styles.helpBtnOn]}
                onPress={() => handleHelpful(r.id)}
              >
                <Icon
                  family="feather"
                  name="thumbs-up"
                  size={14}
                  color={helpfulClicked.has(r.id) ? Colors.primary : Colors.gray}
                />
                <Text style={[styles.helpText, helpfulClicked.has(r.id) && { color: Colors.primary }]}>
                  Utile ({helpfulCounts[r.id]})
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.helpBtn}
                onPress={() => { hapticLight(); toast.info('Signalé', 'Avis signalé pour révision'); }}
              >
                <Icon family="ion" name="flag-outline" size={14} color={Colors.gray} />
              </TouchableOpacity>
            </View>
          </View>
        ))}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ✅ CTA écrire un avis → write-review */}
      <View style={styles.writeWrap}>
        <TouchableOpacity style={styles.writeBtn} onPress={handleWriteReview}>
          <Icon family="feather" name="edit-2" size={18} color={Colors.white} />
          <Text style={styles.writeBtnText}>Écrire un avis</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: Colors.white },
  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:     { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:       { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  summary:     { flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 20, gap: 20 },
  avgBox:      { alignItems: 'center', gap: 6 },
  avgNum:      { fontFamily: Fonts.bold, fontSize: 52, color: Colors.black, lineHeight: 58 },
  totalText:   { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray },
  bars:        { flex: 1, gap: 6 },
  barRow:      { flexDirection: 'row', alignItems: 'center', gap: 6 },
  starLabel:   { fontFamily: Fonts.medium, fontSize: 12, color: Colors.black, width: 10 },
  barTrack:    { flex: 1, height: 6, backgroundColor: Colors.lightGray, borderRadius: 3, overflow: 'hidden' },
  barFill:     { height: '100%', backgroundColor: '#FFB800', borderRadius: 3 },
  barCount:    { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray, width: 28, textAlign: 'right' },
  chips:       { paddingHorizontal: 20, gap: 8, paddingBottom: 16 },
  chip:        { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: Colors.lightGray, borderWidth: 1.5, borderColor: 'transparent' },
  chipOn:      { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText:    { fontFamily: Fonts.medium, fontSize: 13, color: Colors.black },
  chipTextOn:  { color: Colors.white },
  card:        { marginHorizontal: 20, marginBottom: 16, padding: 16, backgroundColor: Colors.lightGray, borderRadius: 18 },
  cardTop:     { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  avatar:      { width: 40, height: 40, borderRadius: 20 },
  userName:    { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black, marginBottom: 3 },
  date:        { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
  reviewText:  { fontFamily: Fonts.regular, fontSize: 14, color: Colors.charcoal, lineHeight: 21 },
  reviewImg:   { width: 80, height: 80, borderRadius: 12, marginRight: 8, resizeMode: 'cover' },
  cardActions: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12 },
  helpBtn:     { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, backgroundColor: Colors.white },
  helpBtnOn:   { backgroundColor: Colors.primaryLight },
  helpText:    { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray },
  writeWrap:   { paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 32, borderTopWidth: 1, borderTopColor: Colors.border, backgroundColor: Colors.white },
  writeBtn:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: Colors.primary, height: 56, borderRadius: 28, shadowColor: Colors.primary, shadowOpacity: 0.3, shadowOffset: { width: 0, height: 8 }, shadowRadius: 16, elevation: 6 },
  writeBtnText:{ fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
});
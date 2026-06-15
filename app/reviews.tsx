import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, Image,
  TouchableOpacity, ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';

const REVIEWS = [
  { id: '1', user: 'Sarah K.',  rating: 5, text: 'Amazing quality! Exactly as shown. Fast delivery too!', avatar: IMAGES.recent1, date: '2 days ago',   imgs: [IMAGES.product1] },
  { id: '2', user: 'Emma L.',   rating: 4, text: 'Great product. Colour is slightly different IRL.', avatar: IMAGES.recent2, date: '1 week ago',  imgs: [] },
  { id: '3', user: 'Maria D.',  rating: 5, text: 'Absolutely love it! Will definitely buy again.', avatar: IMAGES.recent3, date: '2 weeks ago', imgs: [IMAGES.clothing, IMAGES.product2] },
  { id: '4', user: 'Luna R.',   rating: 3, text: 'Nice product but sizing runs small, order one up.', avatar: IMAGES.recent4, date: '3 weeks ago', imgs: [] },
  { id: '5', user: 'Anna P.',   rating: 5, text: 'Perfect! Exactly what I needed for summer.', avatar: IMAGES.recent1, date: '1 month ago', imgs: [IMAGES.story1] },
];

const DIST = [5, 4, 3, 2, 1];
const COUNTS = [148, 89, 34, 12, 8];
const TOTAL  = COUNTS.reduce((a, b) => a + b, 0);

function StarRow({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {Array.from({ length: max }).map((_, i) => (
        <Icon
          key={i} family="fa5" name="star"
          size={12}
          color={i < rating ? '#FFB800' : Colors.mediumGray}
          style={{ marginRight: 1 }}
        />
      ))}
    </View>
  );
}

export default function ReviewsScreen() {
  const [filter, setFilter] = useState<number | null>(null);
  const avg = (REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length).toFixed(1);

  const filtered = filter ? REVIEWS.filter(r => r.rating === filter) : REVIEWS;

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Reviews</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ─── Rating Summary ─── */}
        <View style={styles.summary}>
          <View style={styles.avgBox}>
            <Text style={styles.avgNum}>{avg}</Text>
            <StarRow rating={Math.round(Number(avg))} max={5} />
            <Text style={styles.totalText}>{TOTAL} reviews</Text>
          </View>
          <View style={styles.bars}>
            {DIST.map((star, i) => (
              <TouchableOpacity
                key={star}
                style={styles.barRow}
                onPress={() => setFilter(filter === star ? null : star)}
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

        {/* ─── Filter chips ─── */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          <TouchableOpacity
            style={[styles.chip, !filter && styles.chipOn]}
            onPress={() => setFilter(null)}
          >
            <Text style={[styles.chipText, !filter && styles.chipTextOn]}>All</Text>
          </TouchableOpacity>
          {DIST.map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.chip, filter === s && styles.chipOn]}
              onPress={() => setFilter(filter === s ? null : s)}
            >
              <Icon family="fa5" name="star" size={11} color={filter === s ? Colors.white : '#FFB800'} />
              <Text style={[styles.chipText, filter === s && styles.chipTextOn]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ─── Reviews list ─── */}
        {filtered.map((r) => (
          <View key={r.id} style={styles.card}>
            <View style={styles.cardTop}>
              <Image source={{ uri: r.avatar }} style={styles.avatar} />
              <View style={{ flex: 1 }}>
                <Text style={styles.userName}>{r.user}</Text>
                <StarRow rating={r.rating} />
              </View>
              <Text style={styles.date}>{r.date}</Text>
            </View>
            <Text style={styles.reviewText}>{r.text}</Text>
            {r.imgs.length > 0 && (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
                {r.imgs.map((img, i) => (
                  <Image key={i} source={{ uri: img }} style={styles.reviewImg} />
                ))}
              </ScrollView>
            )}
            <View style={styles.cardActions}>
              <TouchableOpacity style={styles.helpBtn}>
                <Icon family="feather" name="thumbs-up" size={14} color={Colors.gray} />
                <Text style={styles.helpText}>Helpful (12)</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.helpBtn}>
                <Icon family="feather" name="thumbs-down" size={14} color={Colors.gray} />
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <View style={{ height: 32 }} />
      </ScrollView>

      {/* Write review CTA */}
      <View style={styles.writeWrap}>
        <TouchableOpacity style={styles.writeBtn}>
          <Icon family="feather" name="edit-2" size={18} color={Colors.white} />
          <Text style={styles.writeBtnText}>Write a Review</Text>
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
  barCount:    { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray, width: 26, textAlign: 'right' },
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
  helpBtn:     { flexDirection: 'row', alignItems: 'center', gap: 6 },
  helpText:    { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray },
  writeWrap:   { paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 32, borderTopWidth: 1, borderTopColor: Colors.border },
  writeBtn:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: Colors.primary, height: 56, borderRadius: 28 },
  writeBtnText: { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
});
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { IMAGES } from '@/constants/Images';
import { Fonts, FontSizes } from '@/constants/Typography';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const TAGS = ['Great quality', 'True to size', 'Fast delivery', 'Good packaging', 'As described', 'Recommended'];

export default function WriteReviewScreen() {
  const [rating,  setRating]  = useState(0);
  const [hovered, setHovered] = useState(0);
  const [text,    setText]    = useState('');
  const [tags,    setTags]    = useState<string[]>([]);
  const [done,    setDone]    = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleTag = (t: string) =>
    setTags(p => p.includes(t) ? p.filter(x => x !== t) : [...p, t]);

  const handleSubmit = () => {
    if (rating === 0) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 1200);
  };

  const LABELS = ['Terrible', 'Poor', 'Average', 'Good', 'Excellent'];

  /* ── Done state (Écran 67) ── */
  if (done) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.doneWrap}>
          <View style={styles.doneIcon}>
            <Icon family="ion" name="checkmark" size={52} color={Colors.white} />
          </View>
          <Text style={styles.doneTitle}>Review Submitted!</Text>
          <Text style={styles.doneSub}>
            Thank you for sharing your experience.{'\n'}Your review helps other shoppers.
          </Text>
          <View style={styles.donStars}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Icon key={i} family="fa5" name="star" size={28}
                color={i < rating ? '#FFB800' : Colors.mediumGray} />
            ))}
          </View>
          <View style={styles.doneTagRow}>
            {tags.map((t) => (
              <View key={t} style={styles.doneTag}>
                <Text style={styles.doneTagText}>{t}</Text>
              </View>
            ))}
          </View>
          <TouchableOpacity style={styles.backShopBtn} onPress={() => router.replace('/(tabs)')}>
            <Icon family="mci" name="shopping-outline" size={18} color={Colors.white} />
            <Text style={styles.backShopText}>Back to Shop</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 14 }}>
            <Text style={styles.viewReviewsText}>View all reviews</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  /* ── Write review (Écran 66) ── */
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Write a Review</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Product */}
      <View style={styles.productRow}>
        <Image source={{ uri: IMAGES.clothing }} style={styles.productImg} />
        <View>
          <Text style={styles.productName}>Floral Midi Dress</Text>
          <Text style={styles.productMeta}>Ordered Jun 14 · Size M</Text>
        </View>
      </View>

      {/* Stars */}
      <Text style={styles.sectionLabel}>Your Rating</Text>
      <View style={styles.starsRow}>
        {Array.from({ length: 5 }).map((_, i) => (
          <TouchableOpacity
            key={i}
            onPress={() => setRating(i + 1)}
            onPressIn={() => setHovered(i + 1)}
            onPressOut={() => setHovered(0)}
          >
            <Icon family="fa5" name="star" size={38}
              color={(hovered || rating) > i ? '#FFB800' : Colors.lightGray} />
          </TouchableOpacity>
        ))}
      </View>
      {rating > 0 && (
        <Text style={styles.ratingLabel}>{LABELS[rating - 1]}</Text>
      )}

      {/* Tags */}
      <Text style={styles.sectionLabel}>What did you like?</Text>
      <View style={styles.tagWrap}>
        {TAGS.map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.tag, tags.includes(t) && styles.tagOn]}
            onPress={() => toggleTag(t)}
          >
            {tags.includes(t) && (
              <Icon family="ion" name="checkmark" size={13} color={Colors.white} />
            )}
            <Text style={[styles.tagText, tags.includes(t) && styles.tagTextOn]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Text */}
      <Text style={styles.sectionLabel}>Your Review</Text>
      <TextInput
        style={styles.textArea}
        placeholder="Share your experience with this product..."
        placeholderTextColor={Colors.mediumGray}
        multiline
        value={text}
        onChangeText={setText}
        textAlignVertical="top"
      />

      {/* Submit */}
      <TouchableOpacity
        style={[styles.submitBtn, rating === 0 && { opacity: 0.5 }]}
        onPress={handleSubmit}
        disabled={loading || rating === 0}
      >
        {loading
          ? <Icon family="mci" name="loading" size={22} color={Colors.white} />
          : <>
              <Icon family="fa5" name="paper-plane" size={16} color={Colors.white} />
              <Text style={styles.submitText}>Submit Review</Text>
            </>
        }
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: Colors.white, paddingHorizontal: 20 },
  header:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12 },
  backBtn:       { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:         { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  productRow:    { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: Colors.lightGray, borderRadius: 16, padding: 14, marginBottom: 20 },
  productImg:    { width: 56, height: 56, borderRadius: 12, resizeMode: 'cover' },
  productName:   { fontFamily: Fonts.semibold, fontSize: 15, color: Colors.black },
  productMeta:   { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray, marginTop: 3 },
  sectionLabel:  { fontFamily: Fonts.semibold, fontSize: 15, color: Colors.black, marginBottom: 12 },
  starsRow:      { flexDirection: 'row', gap: 8, marginBottom: 8 },
  ratingLabel:   { fontFamily: Fonts.semibold, fontSize: 15, color: '#FFB800', textAlign: 'center', marginBottom: 20 },
  tagWrap:       { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  tag:           { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, backgroundColor: Colors.lightGray, borderWidth: 1.5, borderColor: 'transparent' },
  tagOn:         { backgroundColor: Colors.primary, borderColor: Colors.primary },
  tagText:       { fontFamily: Fonts.medium, fontSize: 13, color: Colors.black },
  tagTextOn:     { color: Colors.white },
  textArea:      { height: 110, backgroundColor: Colors.lightGray, borderRadius: 16, padding: 16, fontFamily: Fonts.regular, fontSize: 14, color: Colors.black, marginBottom: 20 },
  submitBtn:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: Colors.primary, height: 56, borderRadius: 28 },
  submitText:    { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
  // Done
  doneWrap:      { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  doneIcon:      { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.success, justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  doneTitle:     { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black, textAlign: 'center', marginBottom: 10 },
  doneSub:       { fontFamily: Fonts.regular, fontSize: 15, color: Colors.gray, textAlign: 'center', lineHeight: 22, marginBottom: 20 },
  donStars:      { flexDirection: 'row', gap: 6, marginBottom: 16 },
  doneTagRow:    { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 28 },
  doneTag:       { backgroundColor: Colors.primaryLight, paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20 },
  doneTagText:   { fontFamily: Fonts.medium, fontSize: 13, color: Colors.primary },
  backShopBtn:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, width: '100%', backgroundColor: Colors.primary, height: 56, borderRadius: 28 },
  backShopText:  { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
  viewReviewsText: { fontFamily: Fonts.medium, fontSize: 14, color: Colors.gray, textDecorationLine: 'underline' },
});
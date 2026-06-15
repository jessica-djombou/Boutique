import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, Image, TouchableOpacity,
  Animated, Dimensions, TouchableWithoutFeedback,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';

const { width: W } = Dimensions.get('window');
const DURATION = 5000;

const STORIES = [
  { id: '1', img: IMAGES.story1, user: 'Shoppe',      time: '2h', product: null },
  { id: '2', img: IMAGES.story2, user: 'Flash Sale',  time: '1h', product: { name: 'Summer Dress', price: '$49', img: IMAGES.clothing } },
  { id: '3', img: IMAGES.story3, user: 'New Arrivals', time: '30m', product: { name: 'Handbag',     price: '$89', img: IMAGES.bags } },
  { id: '4', img: IMAGES.onboarding1, user: 'Trending', time: '15m', product: { name: 'Sneakers', price: '$72', img: IMAGES.shoes } },
];

export default function StoryScreen() {
  const [idx, setIdx]   = useState(0);
  const [paused, setPaused] = useState(false);
  const progress = useRef(new Animated.Value(0)).current;
  const anim     = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    startProgress();
    return () => anim.current?.stop();
  }, [idx]);

  useEffect(() => {
    if (paused) {
      anim.current?.stop();
    } else {
      anim.current?.start(({ finished }) => { if (finished) goNext(); });
    }
  }, [paused]);

  const startProgress = () => {
    progress.setValue(0);
    anim.current = Animated.timing(progress, {
      toValue: 1,
      duration: DURATION,
      useNativeDriver: false,
    });
    anim.current.start(({ finished }) => { if (finished) goNext(); });
  };

  const goNext = () => {
    if (idx < STORIES.length - 1) setIdx((i) => i + 1);
    else router.back();
  };

  const goPrev = () => {
    if (idx > 0) setIdx((i) => i - 1);
  };

  const current = STORIES[idx];

  return (
    <View style={styles.container}>
      <Image source={{ uri: current.img }} style={styles.bg} />
      <LinearGradient
        colors={['rgba(0,0,0,0.55)', 'transparent', 'rgba(0,0,0,0.65)']}
        style={StyleSheet.absoluteFill}
      />

      {/* ─── Progress bars ─── */}
      <View style={styles.progressRow}>
        {STORIES.map((_, i) => (
          <View key={i} style={styles.track}>
            <Animated.View
              style={[
                styles.fill,
                {
                  width: i < idx ? '100%'
                    : i === idx
                    ? progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] })
                    : '0%',
                },
              ]}
            />
          </View>
        ))}
      </View>

      {/* ─── Header ─── */}
      <View style={styles.header}>
        <View style={styles.userRow}>
          <Image source={{ uri: IMAGES.avatar }} style={styles.avatar} />
          <Text style={styles.userName}>{current.user}</Text>
          <Text style={styles.timeAgo}>{current.time}</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerBtn}>
            <Ionicons name="ellipsis-horizontal" size={20} color={Colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerBtn} onPress={() => router.back()}>
            <Ionicons name="close" size={22} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* ─── Tap zones ─── */}
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
        <View style={styles.tapRow}>
          <TouchableWithoutFeedback
            onPress={goPrev}
            onLongPress={() => setPaused(true)}
            onPressOut={() => setPaused(false)}
          >
            <View style={styles.tapLeft} />
          </TouchableWithoutFeedback>
          <TouchableWithoutFeedback
            onPress={goNext}
            onLongPress={() => setPaused(true)}
            onPressOut={() => setPaused(false)}
          >
            <View style={styles.tapRight} />
          </TouchableWithoutFeedback>
        </View>
      </View>

      {/* ─── Product overlay (Écrans 22-24) ─── */}
      {current.product && (
        <TouchableOpacity
          style={styles.productCard}
          onPress={() => router.push('/product')}
          activeOpacity={0.9}
        >
          <Image source={{ uri: current.product.img }} style={styles.productImg} />
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{current.product.name}</Text>
            <Text style={styles.productPrice}>{current.product.price}</Text>
          </View>
          <View style={styles.tapHint}>
            <Text style={styles.tapHintText}>Tap to buy</Text>
            <Ionicons name="chevron-up" size={14} color={Colors.primary} />
          </View>
        </TouchableOpacity>
      )}

      {/* ─── Bottom actions ─── */}
      <View style={styles.bottomRow}>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="heart-outline" size={26} color={Colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="chatbubble-outline" size={24} color={Colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="share-outline" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#000' },
  bg:          { ...StyleSheet.absoluteFillObject as any, resizeMode: 'cover' },
  progressRow: { flexDirection: 'row', gap: 4, paddingHorizontal: 12, paddingTop: 52 },
  track:       { flex: 1, height: 3, backgroundColor: 'rgba(255,255,255,0.35)', borderRadius: 2, overflow: 'hidden' },
  fill:        { height: '100%', backgroundColor: Colors.white, borderRadius: 2 },
  header:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 12, paddingTop: 10 },
  userRow:     { flexDirection: 'row', alignItems: 'center', gap: 8 },
  avatar:      { width: 36, height: 36, borderRadius: 18, borderWidth: 2, borderColor: Colors.white },
  userName:    { fontFamily: Fonts.bold, fontSize: 14, color: Colors.white },
  timeAgo:     { fontFamily: Fonts.regular, fontSize: 12, color: 'rgba(255,255,255,0.7)' },
  headerRight: { flexDirection: 'row', gap: 4 },
  headerBtn:   { width: 36, height: 36, justifyContent: 'center', alignItems: 'center' },
  tapRow:      { flex: 1, flexDirection: 'row', marginTop: 90 },
  tapLeft:     { flex: 1 },
  tapRight:    { flex: 2 },
  productCard: { position: 'absolute', bottom: 100, left: 16, right: 16, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.96)', borderRadius: 18, padding: 12, gap: 12 },
  productImg:  { width: 50, height: 50, borderRadius: 12, resizeMode: 'cover' },
  productInfo: { flex: 1 },
  productName: { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  productPrice: { fontFamily: Fonts.bold, fontSize: 14, color: Colors.primary, marginTop: 2 },
  tapHint:     { alignItems: 'center' },
  tapHintText: { fontFamily: Fonts.medium, fontSize: 11, color: Colors.primary },
  bottomRow:   { position: 'absolute', bottom: 44, right: 14, gap: 20 },
  actionBtn:   { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
});
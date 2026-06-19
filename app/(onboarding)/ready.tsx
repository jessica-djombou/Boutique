import { Colors } from '@/constants/Colors';
import { IMAGES } from '@/constants/Images';
import { Fonts, FontSizes } from '@/constants/Typography';
import { useAuth } from '@/store/AuthContext';
import { router } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: W } = Dimensions.get('window');

export default function ReadyScreen() {
  // ✅ Bon nom de fonction depuis AuthContext
  const { setHasSeenOnboarding } = useAuth();

  const handleStart = () => {
    // ✅ Plus de "await markOnboardingDone()" qui n'existe pas
    setHasSeenOnboarding(true);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      {/* Image */}
      <View style={styles.imageWrap}>
        <Image source={{ uri: IMAGES.onboarding2 }} style={styles.image} />
      </View>

      {/* Card content */}
      <View style={styles.card}>
        <Text style={styles.title}>Ready?</Text>
        <Text style={styles.body}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </Text>

        <TouchableOpacity style={styles.startBtn} onPress={handleStart}>
          <Text style={styles.startText}>Let's Start</Text>
        </TouchableOpacity>
      </View>

      {/* Dots */}
      <View style={styles.dots}>
        {[0, 1, 2].map((i) => (
          <View key={i} style={[styles.dot, i === 2 && styles.dotActive]} />
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:      { flex: 1, backgroundColor: Colors.white },
  imageWrap: { width: W, height: W * 1.1, overflow: 'hidden' },
  image:     { width: '100%', height: '100%', resizeMode: 'cover' },
  card:      { padding: 28 },
  title:     { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black },
  body:      { fontFamily: Fonts.regular, fontSize: FontSizes.base, color: Colors.gray, marginTop: 12, lineHeight: 22, marginBottom: 24 },
  startBtn:  { backgroundColor: Colors.primary, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', shadowColor: Colors.primary, shadowOpacity: 0.3, shadowOffset: { width: 0, height: 8 }, shadowRadius: 16, elevation: 6 },
  startText: { fontFamily: Fonts.semibold, fontSize: 16, color: Colors.white },
  dots:      { flexDirection: 'row', gap: 6, justifyContent: 'center', marginBottom: 16 },
  dot:       { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.mediumGray },
  dotActive: { width: 20, backgroundColor: Colors.primary },
}); 
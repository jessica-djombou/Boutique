import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
    Animated, Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: W } = Dimensions.get('window');

export default function StartScreen() {
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.75)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, tension: 50, friction: 8, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 700, delay: 300, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Cercle décoratif en arrière-plan */}
      <View style={styles.bgCircle} />

      {/* Logo centré */}
      <Animated.View style={[styles.center, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.iconBg}>
          <Ionicons name="bag" size={52} color={Colors.primary} />
        </View>
        <Text style={styles.title}>Shoppe</Text>
        <Text style={styles.subtitle}>
          Beautiful eCommerce UI Kit{'\n'}for your online store
        </Text>
      </Animated.View>

      {/* Boutons */}
      <Animated.View style={[styles.bottom, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => router.push('/(auth)/create-account')}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryBtnText}>Let's get started</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkBtn}
          onPress={() => router.push('/(auth)/login')}
        >
          <Text style={styles.linkText}>I already have an account</Text>
          <View style={styles.arrowCircle}>
            <Ionicons name="arrow-forward" size={14} color={Colors.primary} />
          </View>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: Colors.white },
  bgCircle:    { position: 'absolute', top: -W * 0.5, right: -W * 0.3, width: W * 1.2, height: W * 1.2, borderRadius: W * 0.6, backgroundColor: Colors.primaryLight },
  center:      { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 32 },
  iconBg:      { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.primaryLight, justifyContent: 'center', alignItems: 'center', marginBottom: 24, shadowColor: Colors.primary, shadowOpacity: 0.2, shadowOffset: { width: 0, height: 8 }, shadowRadius: 16, elevation: 8 },
  title:       { fontFamily: Fonts.bold, fontSize: FontSizes.hero, color: Colors.black, letterSpacing: -1 },
  subtitle:    { fontFamily: Fonts.regular, fontSize: FontSizes.base, color: Colors.gray, textAlign: 'center', marginTop: 8, lineHeight: 22 },
  bottom:      { paddingHorizontal: 32, paddingBottom: 24 },
  primaryBtn:  { backgroundColor: Colors.primary, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 20, shadowColor: Colors.primary, shadowOpacity: 0.35, shadowOffset: { width: 0, height: 8 }, shadowRadius: 16, elevation: 6 },
  primaryBtnText: { fontFamily: Fonts.semibold, fontSize: 16, color: Colors.white },
  linkBtn:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  linkText:    { fontFamily: Fonts.medium, fontSize: 14, color: Colors.charcoal },
  arrowCircle: { width: 28, height: 28, borderRadius: 14, backgroundColor: Colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
});
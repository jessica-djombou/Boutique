import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function MaximumAttemptsScreen() {
  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <View style={styles.iconWrap}>
          <Ionicons name="lock-closed" size={36} color={Colors.warning} />
        </View>
        <Text style={styles.title}>Password Recovery</Text>
        <Text style={styles.message}>
          You reached out maximum amount of attempts. Please, try later.
        </Text>
        <TouchableOpacity
          style={styles.okBtn}
          onPress={() => router.replace('/(auth)')}
        >
          <Text style={styles.okText}>Okay</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay:  { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', alignItems: 'center', padding: 32 },
  card:     { backgroundColor: Colors.white, borderRadius: 24, padding: 28, alignItems: 'center', width: '100%', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 20, elevation: 10 },
  iconWrap: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#FFF3E0', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  title:    { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black, textAlign: 'center', marginBottom: 12 },
  message:  { fontFamily: Fonts.regular, fontSize: FontSizes.base, color: Colors.gray, textAlign: 'center', lineHeight: 22, marginBottom: 24 },
  okBtn:    { backgroundColor: Colors.charcoal, width: '100%', height: 52, borderRadius: 26, justifyContent: 'center', alignItems: 'center' },
  okText:   { fontFamily: Fonts.semibold, fontSize: FontSizes.base, color: Colors.white },
});
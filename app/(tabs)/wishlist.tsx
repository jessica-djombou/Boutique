import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WishlistScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.center}>
        <Text style={styles.emoji}>❤️</Text>
        <Text style={styles.title}>Favoris</Text>
        <Text style={styles.sub}>Bientôt disponible</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:  { flex: 1, backgroundColor: '#FFFFFF' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emoji: { fontSize: 48, marginBottom: 12 },
  title: { fontFamily: 'Poppins-Bold', fontSize: 22, color: '#1A1A1A' },
  sub:   { fontFamily: 'Poppins-Regular', fontSize: 15, color: '#8E8E93', marginTop: 8 },
});
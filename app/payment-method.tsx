import { Icon } from '@/components/ui/Icon';
import { useToast } from '@/components/ui/Toast';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { hapticLight, hapticSuccess } from '@/utils/actions';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const METHODS = [
  { id: 'visa',   label: 'Visa',       sub: '···· ···· ···· 4242',  icon: '💳', color: '#1A1F71' },
  { id: 'mc',     label: 'Mastercard', sub: '···· ···· ···· 5555',  icon: '🔴', color: '#EB001B' },
  { id: 'apple',  label: 'Apple Pay',  sub: 'Paiement rapide Face ID', icon: '🍎', color: '#1A1A1A' },
  { id: 'google', label: 'Google Pay', sub: 'Paiement rapide',      icon: '🔵', color: '#4285F4' },
  { id: 'paypal', label: 'PayPal',     sub: 'jessica@email.com',    icon: '🅿️', color: '#003087' },
];

export default function PaymentMethodScreen() {
  const toast = useToast();
  const [selected, setSelected] = useState('visa');

  const handleConfirm = () => {
    hapticSuccess();
    const method = METHODS.find((m) => m.id === selected);
    toast.success('Méthode sélectionnée ✅', method?.label ?? '');
    router.back();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Méthode de paiement</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={METHODS}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const on = selected === item.id;
          return (
            <TouchableOpacity
              style={[styles.card, on && styles.cardOn]}
              onPress={() => { hapticLight(); setSelected(item.id); }}
            >
              <View style={[styles.iconWrap, { backgroundColor: item.color + '18' }]}>
                <Text style={{ fontSize: 26 }}>{item.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.label, on && { color: Colors.primary }]}>{item.label}</Text>
                <Text style={styles.sub}>{item.sub}</Text>
              </View>
              <View style={[styles.radio, on && styles.radioOn]}>
                {on && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>
          );
        }}
        ListFooterComponent={
          <TouchableOpacity
            style={styles.addCard}
            onPress={() => { hapticLight(); router.push('/settings-cards'); }}
          >
            <View style={styles.addIcon}>
              <Icon family="ion" name="add" size={22} color={Colors.primary} />
            </View>
            <Text style={styles.addText}>Ajouter une nouvelle carte</Text>
            <Icon family="ion" name="chevron-forward" size={16} color={Colors.gray} />
          </TouchableOpacity>
        }
      />

      <View style={styles.footer}>
        <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
          <Icon family="ion" name="checkmark-circle" size={20} color={Colors.white} />
          <Text style={styles.confirmText}>Confirmer</Text>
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
  list:        { paddingHorizontal: 20, paddingBottom: 120, gap: 12 },
  card:        { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: Colors.lightGray, borderRadius: 18, padding: 16, borderWidth: 2, borderColor: 'transparent' },
  cardOn:      { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  iconWrap:    { width: 52, height: 52, borderRadius: 26, justifyContent: 'center', alignItems: 'center' },
  label:       { fontFamily: Fonts.bold, fontSize: 15, color: Colors.black },
  sub:         { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  radio:       { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: Colors.mediumGray, justifyContent: 'center', alignItems: 'center' },
  radioOn:     { borderColor: Colors.primary },
  radioDot:    { width: 11, height: 11, borderRadius: 5.5, backgroundColor: Colors.primary },
  addCard:     { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 18, borderWidth: 2, borderStyle: 'dashed', borderColor: Colors.primary, padding: 16 },
  addIcon:     { width: 52, height: 52, borderRadius: 26, backgroundColor: Colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  addText:     { flex: 1, fontFamily: Fonts.semibold, fontSize: 15, color: Colors.primary },
  footer:      { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, paddingBottom: 36, backgroundColor: Colors.white, borderTopWidth: 1, borderTopColor: Colors.border },
  confirmBtn:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: Colors.primary, height: 56, borderRadius: 28, shadowColor: Colors.primary, shadowOpacity: 0.3, shadowOffset: { width: 0, height: 8 }, shadowRadius: 16, elevation: 6 },
  confirmText: { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
});
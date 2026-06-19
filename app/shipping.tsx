// app/shipping.tsx
import { Icon } from '@/components/ui/Icon';
import { useToast } from '@/components/ui/Toast';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { useAddress } from '@/store/AddressContext';
import { hapticSuccess } from '@/utils/actions';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput, TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ShippingScreen() {
  const { addAddress } = useAddress();
  const toast = useToast();

  const [label,   setLabel]   = useState('');
  const [street,  setStreet]  = useState('');
  const [city,    setCity]    = useState('');
  const [country, setCountry] = useState('Cameroun');
  const [phone,   setPhone]   = useState('');

  const handleSave = () => {
    if (!street.trim() || !city.trim()) {
      toast.error('Champs requis', 'Renseigne au moins la rue et la ville');
      return;
    }
    hapticSuccess();
    addAddress({
      type: 'home',
      label: label.trim() || 'Nouvelle adresse',
      street: street.trim(),
      city: city.trim(),
      country: country.trim(),
      phone: phone.trim(),
      isDefault: false,
    });
    toast.success('Adresse ajoutée ! ✅');
    router.back();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Adresse de livraison</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.form} showsVerticalScrollIndicator={false}>
        {[
          { label: 'Nom (ex: Maison, Bureau)', value: label,   setter: setLabel,   placeholder: 'Maison',          icon: 'bookmark-outline' },
          { label: 'Rue / Adresse',            value: street,  setter: setStreet,  placeholder: '123 Rue Principale', icon: 'location-outline' },
          { label: 'Ville',                    value: city,    setter: setCity,    placeholder: 'Douala',          icon: 'business-outline' },
          { label: 'Pays',                     value: country, setter: setCountry, placeholder: 'Cameroun',         icon: 'earth-outline' },
          { label: 'Téléphone',                value: phone,   setter: setPhone,   placeholder: '+237 6XX XXX XXX', icon: 'call-outline', keyboardType: 'phone-pad' },
        ].map((f) => (
          <View key={f.label} style={styles.fieldWrap}>
            <Text style={styles.fieldLabel}>{f.label}</Text>
            <View style={styles.fieldBox}>
              <Icon family="ion" name={f.icon as any} size={18} color={Colors.gray} />
              <TextInput
                style={styles.fieldInput}
                value={f.value}
                onChangeText={f.setter}
                placeholder={f.placeholder}
                placeholderTextColor={Colors.mediumGray}
                keyboardType={(f as any).keyboardType ?? 'default'}
              />
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Icon family="ion" name="checkmark-circle" size={20} color={Colors.white} />
          <Text style={styles.saveBtnText}>Enregistrer l'adresse</Text>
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
  form:        { paddingHorizontal: 20, paddingTop: 8, gap: 16, paddingBottom: 40 },
  fieldWrap:   {},
  fieldLabel:  { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.black, marginBottom: 8 },
  fieldBox:    { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.lightGray, borderRadius: 16, paddingHorizontal: 16, height: 54 },
  fieldInput:  { flex: 1, fontFamily: Fonts.regular, fontSize: 15, color: Colors.black },
  footer:      { padding: 20, paddingBottom: 36, borderTopWidth: 1, borderTopColor: Colors.border },
  saveBtn:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: Colors.primary, height: 56, borderRadius: 28 },
  saveBtnText: { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
});
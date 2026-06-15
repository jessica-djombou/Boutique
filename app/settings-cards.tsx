import { Icon } from '@/components/ui/Icon';
import { MastercardBadge, VisaBadge } from '@/components/ui/PaymentBadge';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Card = { id: string; brand: 'visa' | 'mc'; last4: string; holder: string; expiry: string; color: [string, string] };

const INIT_CARDS: Card[] = [
  { id: '1', brand: 'visa', last4: '4242', holder: 'JESSICA MBALLA', expiry: '08/27', color: ['#1A3FCC', '#3B5EF8'] },
  { id: '2', brand: 'mc',   last4: '5555', holder: 'JESSICA MBALLA', expiry: '12/26', color: ['#1A1A1A', '#3A3A3C'] },
];

export default function SettingsCardsScreen() {
  const [cards,     setCards]     = useState(INIT_CARDS);
  const [showAdd,   setShowAdd]   = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [newCard,   setNewCard]   = useState({ number: '', holder: '', expiry: '', cvv: '' });
  const [editId,    setEditId]    = useState<string | null>(null);

  const addCard = () => {
    setCards(p => [...p, {
      id: Date.now().toString(), brand: 'visa', last4: newCard.number.slice(-4),
      holder: newCard.holder.toUpperCase(), expiry: newCard.expiry,
      color: ['#1A3FCC', '#3B5EF8'],
    }]);
    setNewCard({ number: '', holder: '', expiry: '', cvv: '' });
    setShowAdd(false);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  const removeCard = (id: string) => setCards(p => p.filter(c => c.id !== id));

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Payment Methods</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => setShowAdd(true)}>
          <Icon family="ion" name="add" size={22} color={Colors.white} />
        </TouchableOpacity>
      </View>

      {/* Écran 93 : List of cards */}
      <FlatList
        data={cards}
        keyExtractor={(c) => c.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <LinearGradient colors={item.color} style={styles.card} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
              <View style={styles.cardTop}>
                <Icon family="mci" name="contactless-payment" size={28} color="rgba(255,255,255,0.7)" />
                {item.brand === 'visa' ? <VisaBadge size={28} /> : <MastercardBadge size={28} />}
              </View>
              <Text style={styles.cardNum}>•••• •••• •••• {item.last4}</Text>
              <View style={styles.cardBottom}>
                <View>
                  <Text style={styles.cardLabel}>Card Holder</Text>
                  <Text style={styles.cardValue}>{item.holder}</Text>
                </View>
                <View>
                  <Text style={styles.cardLabel}>Expires</Text>
                  <Text style={styles.cardValue}>{item.expiry}</Text>
                </View>
              </View>
            </LinearGradient>
            <View style={styles.cardActions}>
              <TouchableOpacity
                style={styles.cardActionBtn}
                onPress={() => { setEditId(item.id); setShowAdd(true); }}
              >
                <Icon family="feather" name="edit-2" size={17} color={Colors.primary} />
                <Text style={styles.cardActionText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.cardActionBtn, styles.deleteAction]} onPress={() => removeCard(item.id)}>
                <Icon family="ion" name="trash-outline" size={17} color={Colors.danger} />
                <Text style={[styles.cardActionText, { color: Colors.danger }]}>Remove</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListFooterComponent={
          <TouchableOpacity style={styles.addCardRow} onPress={() => setShowAdd(true)}>
            <View style={styles.addCardIcon}>
              <Icon family="ion" name="add" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.addCardText}>Add New Card</Text>
            <Icon family="ion" name="chevron-forward" size={18} color={Colors.gray} />
          </TouchableOpacity>
        }
      />

      {/* Écran 89 : Add Card Modal */}
      <Modal visible={showAdd} animationType="slide" transparent>
        <KeyboardAvoidingView style={styles.modalBg} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>{editId ? 'Edit Card' : 'Add New Card'}</Text>
            {[
              { placeholder: '1234 5678 9012 3456', label: 'Card Number', key: 'number', keyboard: 'numeric' as any },
              { placeholder: 'JESSICA MBALLA',      label: 'Card Holder', key: 'holder', keyboard: 'default' as any },
              { placeholder: 'MM/YY',               label: 'Expiry Date', key: 'expiry', keyboard: 'numeric' as any },
              { placeholder: '•••',                 label: 'CVV',         key: 'cvv',    keyboard: 'numeric' as any },
            ].map((f) => (
              <View key={f.key} style={styles.formField}>
                <Text style={styles.fieldLabel}>{f.label}</Text>
                <TextInput
                  style={styles.fieldInput}
                  placeholder={f.placeholder}
                  placeholderTextColor={Colors.mediumGray}
                  value={newCard[f.key as keyof typeof newCard]}
                  onChangeText={(v) => setNewCard(p => ({ ...p, [f.key]: v }))}
                  keyboardType={f.keyboard}
                  secureTextEntry={f.key === 'cvv'}
                  maxLength={f.key === 'number' ? 19 : f.key === 'cvv' ? 3 : f.key === 'expiry' ? 5 : 50}
                />
              </View>
            ))}
            <TouchableOpacity style={styles.saveCardBtn} onPress={addCard}>
              <Icon family="ion" name="card" size={18} color={Colors.white} />
              <Text style={styles.saveCardText}>{editId ? 'Save Changes' : 'Add Card'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => { setShowAdd(false); setEditId(null); }}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* Écran 90 : Success Pop-Up */}
      {showPopup && (
        <View style={styles.popup}>
          <Icon family="ion" name="checkmark-circle" size={24} color={Colors.success} />
          <Text style={styles.popupText}>Card added successfully!</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:            { flex: 1, backgroundColor: Colors.white },
  header:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:         { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:           { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  addBtn:          { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  list:            { paddingHorizontal: 20, paddingBottom: 40 },
  cardWrap:        { marginBottom: 20 },
  card:            { borderRadius: 20, padding: 22, height: 190 },
  cardTop:         { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  cardNum:         { fontFamily: Fonts.bold, fontSize: 18, color: Colors.white, letterSpacing: 2, marginBottom: 20 },
  cardBottom:      { flexDirection: 'row', justifyContent: 'space-between' },
  cardLabel:       { fontFamily: Fonts.regular, fontSize: 11, color: 'rgba(255,255,255,0.7)' },
  cardValue:       { fontFamily: Fonts.bold, fontSize: 14, color: Colors.white, marginTop: 3 },
  cardActions:     { flexDirection: 'row', gap: 10, marginTop: 12 },
  cardActionBtn:   { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 10, backgroundColor: Colors.primaryLight, borderRadius: 14 },
  deleteAction:    { backgroundColor: '#FFF0F0' },
  cardActionText:  { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.primary },
  addCardRow:      { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 18, borderWidth: 1.5, borderStyle: 'dashed', borderColor: Colors.primary, padding: 16, marginTop: 4 },
  addCardIcon:     { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  addCardText:     { flex: 1, fontFamily: Fonts.semibold, fontSize: 15, color: Colors.primary },
  modalBg:         { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' },
  modalSheet:      { backgroundColor: Colors.white, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, paddingBottom: 40 },
  modalHandle:     { width: 40, height: 4, backgroundColor: Colors.border, borderRadius: 2, alignSelf: 'center', marginBottom: 20 },
  modalTitle:      { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black, marginBottom: 20 },
  formField:       { marginBottom: 14 },
  fieldLabel:      { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.black, marginBottom: 7 },
  fieldInput:      { backgroundColor: Colors.lightGray, borderRadius: 14, paddingHorizontal: 16, height: 52, fontFamily: Fonts.regular, fontSize: 15, color: Colors.black },
  saveCardBtn:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: Colors.primary, height: 56, borderRadius: 28, marginTop: 8 },
  saveCardText:    { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
  cancelBtn:       { alignItems: 'center', marginTop: 14 },
  cancelText:      { fontFamily: Fonts.medium, fontSize: 15, color: Colors.gray },
  popup:           { position: 'absolute', bottom: 100, left: 40, right: 40, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.white, borderRadius: 16, padding: 16, shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 16, elevation: 8 },
  popupText:       { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
});
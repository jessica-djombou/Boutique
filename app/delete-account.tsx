import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { useAuth } from '@/store/AuthContext';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const REASONS = ['I no longer use Shoppe', "Privacy concerns", "Too many notifications", "Found a better app", "Other"];

export default function DeleteAccountScreen() {
  const { logout } = useAuth();
  const [reason, setReason] = useState('');
  const [confirm, setConfirm] = useState('');
  const [step, setStep] = useState<'reasons' | 'confirm'>('reasons');

  const handleDelete = () => {
    logout();
    router.replace('/(auth)');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Delete Account</Text>
        <View style={{ width: 40 }} />
      </View>

      {step === 'reasons' ? (
        <View style={styles.content}>
          <View style={styles.warningBox}>
            <Icon family="ion" name="warning" size={36} color={Colors.danger} />
            <Text style={styles.warningTitle}>This action is irreversible</Text>
            <Text style={styles.warningText}>
              All your data, orders, rewards and vouchers will be permanently deleted.
            </Text>
          </View>
          <Text style={styles.reasonTitle}>Why are you leaving?</Text>
          {REASONS.map((r) => (
            <TouchableOpacity
              key={r}
              style={[styles.reasonRow, reason === r && styles.reasonRowOn]}
              onPress={() => setReason(r)}
            >
              <Text style={[styles.reasonText, reason === r && { color: Colors.primary }]}>{r}</Text>
              <Icon
                family="ion"
                name={reason === r ? 'radio-button-on' : 'radio-button-off'}
                size={20}
                color={reason === r ? Colors.primary : Colors.gray}
              />
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={[styles.continueBtn, !reason && { opacity: 0.5 }]}
            disabled={!reason}
            onPress={() => setStep('confirm')}
          >
            <Text style={styles.continueBtnText}>Continue</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.content}>
          <View style={[styles.warningBox, { backgroundColor: Colors.danger + '0D' }]}>
            <Icon family="mci" name="account-remove" size={44} color={Colors.danger} />
            <Text style={styles.warningTitle}>Final Confirmation</Text>
            <Text style={styles.warningText}>
              Type <Text style={{ fontWeight: 'bold' }}>DELETE</Text> to confirm you want to permanently delete your account.
            </Text>
          </View>
          <TextInput
            style={styles.confirmInput}
            placeholder="Type DELETE"
            placeholderTextColor={Colors.mediumGray}
            value={confirm}
            onChangeText={setConfirm}
            autoCapitalize="characters"
          />
          <TouchableOpacity
            style={[styles.deleteBtn, confirm !== 'DELETE' && { opacity: 0.4 }]}
            disabled={confirm !== 'DELETE'}
            onPress={handleDelete}
          >
            <Icon family="ion" name="trash" size={18} color={Colors.white} />
            <Text style={styles.deleteBtnText}>Delete My Account</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => setStep('reasons')}>
            <Text style={styles.cancelBtnText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: Colors.white },
  header:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:       { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:         { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  content:       { flex: 1, paddingHorizontal: 20 },
  warningBox:    { alignItems: 'center', backgroundColor: '#FFF0F0', borderRadius: 20, padding: 24, marginBottom: 24, gap: 10 },
  warningTitle:  { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black, textAlign: 'center' },
  warningText:   { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray, textAlign: 'center', lineHeight: 21 },
  reasonTitle:   { fontFamily: Fonts.semibold, fontSize: 15, color: Colors.black, marginBottom: 14 },
  reasonRow:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Colors.lightGray },
  reasonRowOn:   { backgroundColor: Colors.primaryLight, marginHorizontal: -20, paddingHorizontal: 20, borderRadius: 14, borderBottomColor: 'transparent' },
  reasonText:    { fontFamily: Fonts.regular, fontSize: 15, color: Colors.black },
  continueBtn:   { backgroundColor: Colors.primary, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginTop: 28 },
  continueBtnText: { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
  confirmInput:  { backgroundColor: Colors.lightGray, borderRadius: 16, paddingHorizontal: 20, height: 56, fontFamily: Fonts.bold, fontSize: 18, letterSpacing: 3, color: Colors.black, marginBottom: 20, borderWidth: 2, borderColor: Colors.danger },
  deleteBtn:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: Colors.danger, height: 56, borderRadius: 28, marginBottom: 14 },
  deleteBtnText: { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
  cancelBtn:     { alignItems: 'center', paddingVertical: 14 },
  cancelBtnText: { fontFamily: Fonts.medium, fontSize: 15, color: Colors.gray },
});
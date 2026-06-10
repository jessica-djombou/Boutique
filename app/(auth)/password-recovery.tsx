import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlobHeader } from '@/components/ui/BlobHeader';
import { AppButton } from '@/components/ui/AppButton';
import { useAuth } from '@/store/AuthContext';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';

type Method = 'sms' | 'email';

export default function PasswordRecoveryScreen() {
  const { user } = useAuth();
  const [method, setMethod] = useState<Method>('sms');

  const Option = ({ value, label }: { value: Method; label: string }) => (
    <TouchableOpacity
      style={[styles.option, method === value && styles.optionActive]}
      onPress={() => setMethod(value)}
    >
      <Text style={[styles.optionText, method === value && styles.optionTextActive]}>{label}</Text>
      {method === value && (
        <View style={styles.check}>
          <Ionicons name="checkmark" size={14} color={Colors.white} />
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <BlobHeader variant="password" />

      <View style={styles.avatarWrap}>
        <Image source={{ uri: user?.avatar ?? IMAGES.avatar }} style={styles.avatar} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Password Recovery</Text>
        <Text style={styles.sub}>How you would like to restore{'\n'}your password?</Text>

        <View style={styles.options}>
          <Option value="sms" label="SMS" />
          <Option value="email" label="Email" />
        </View>

        <AppButton
          title="Next"
          onPress={() => router.push('/(auth)/password-recovery-code')}
          style={styles.btn}
        />
        <TouchableOpacity onPress={() => router.back()} style={styles.cancel}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:            { flex: 1, backgroundColor: Colors.white },
  avatarWrap:      { alignItems: 'center', marginTop: '30%' },
  avatar:          { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: Colors.white },
  content:         { flex: 1, paddingHorizontal: 32, paddingTop: 24, alignItems: 'center' },
  title:           { fontFamily: Fonts.bold, fontSize: FontSizes.xl, color: Colors.black, textAlign: 'center' },
  sub:             { fontFamily: Fonts.regular, fontSize: FontSizes.base, color: Colors.gray, textAlign: 'center', marginTop: 8, lineHeight: 22 },
  options:         { width: '100%', marginTop: 28, gap: 12 },
  option:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 14, backgroundColor: Colors.lightGray, borderWidth: 1.5, borderColor: 'transparent' },
  optionActive:    { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  optionText:      { fontFamily: Fonts.medium, fontSize: FontSizes.base, color: Colors.gray },
  optionTextActive: { color: Colors.primary },
  check:           { width: 22, height: 22, borderRadius: 11, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  btn:             { width: '100%', marginTop: 32 },
  cancel:          { marginTop: 16 },
  cancelText:      { fontFamily: Fonts.medium, fontSize: FontSizes.base, color: Colors.gray },
});
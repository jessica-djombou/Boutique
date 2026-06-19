import { AppButton } from '@/components/ui/AppButton';
import { BlobHeader } from '@/components/ui/BlobHeader';
import { Colors } from '@/constants/Colors';
import { IMAGES } from '@/constants/Images';
import { Fonts, FontSizes } from '@/constants/Typography';
import { useAuth } from '@/store/AuthContext';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PasswordRecoveryCodeScreen() {
  const { user } = useAuth();
  const [code, setCode] = useState(['', '', '', '']);
  const [attempts, setAttempts] = useState(0);
  const inputs = useRef<Array<TextInput | null>>([]);

  const updateCode = (val: string, idx: number) => {
    const newCode = [...code];
    newCode[idx] = val.slice(-1);
    setCode(newCode);
    if (val && idx < 3) inputs.current[idx + 1]?.focus();
  };

  const handleSendAgain = () => {
    setAttempts((a) => a + 1);
    if (attempts >= 2) router.push('/(auth)/maximum-attempts');
  };

  const isComplete = code.every((c) => c !== '');

  return (
    <SafeAreaView style={styles.safe}>
      <BlobHeader variant="password" />

      <View style={styles.avatarWrap}>
        <Image source={{ uri: user?.avatar ?? IMAGES.avatar }} style={styles.avatar} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Password Recovery</Text>
        <Text style={styles.sub}>
          Enter 4-digits code we sent you{'\n'}on your phone number
        </Text>
        <Text style={styles.phone}>+237 ••••••00</Text>

        {/* 4-digit OTP inputs */}
        <View style={styles.codeRow}>
          {code.map((c, i) => (
            <TextInput
              key={i}
              ref={(r) => { inputs.current[i] = r; }}
              style={[styles.codeBox, c ? styles.codeBoxFilled : null]}
              value={c}
              onChangeText={(v) => updateCode(v, i)}
              keyboardType="numeric"
              maxLength={1}
              textAlign="center"
              selectionColor={Colors.primary}
            />
          ))}
        </View>

        <AppButton
          variant="pink"
          title="Send Again"
          onPress={handleSendAgain}
          style={styles.btn}
        />
        {isComplete && (
          <AppButton
            title="Verify"
            onPress={() => router.push('/(auth)/new-password')}
            style={{ ...styles.btn, marginTop: 12 }}
          />
        )}
        <TouchableOpacity onPress={() => router.back()} style={styles.cancel}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: Colors.white },
  avatarWrap:   { alignItems: 'center', marginTop: '30%' },
  avatar:       { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: Colors.white },
  content:      { flex: 1, paddingHorizontal: 32, paddingTop: 24, alignItems: 'center' },
  title:        { fontFamily: Fonts.bold, fontSize: FontSizes.xl, color: Colors.black, textAlign: 'center' },
  sub:          { fontFamily: Fonts.regular, fontSize: FontSizes.base, color: Colors.gray, textAlign: 'center', marginTop: 8, lineHeight: 22 },
  phone:        { fontFamily: Fonts.semibold, fontSize: FontSizes.base, color: Colors.black, marginTop: 10 },
  codeRow:      { flexDirection: 'row', gap: 14, marginTop: 28 },
  codeBox:      { width: 56, height: 56, borderRadius: 14, backgroundColor: Colors.lightGray, fontFamily: Fonts.bold, fontSize: 22, color: Colors.black, borderWidth: 1.5, borderColor: 'transparent' },
  codeBoxFilled: { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  btn:          { width: '100%', marginTop: 28 },
  cancel:       { marginTop: 16 },
  cancelText:   { fontFamily: Fonts.medium, fontSize: FontSizes.base, color: Colors.gray },
});
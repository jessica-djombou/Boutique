import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  TextInput, Image, KeyboardAvoidingView, Platform,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlobHeader } from '@/components/ui/BlobHeader';
import { PasswordDots } from '@/components/ui/PasswordDots';
import { useAuth } from '@/store/AuthContext';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';
import { getNameFromEmail } from '@/utils/validation';

const MAX_ATTEMPTS = 3;

export default function PasswordScreen() {
  const { email } = useLocalSearchParams<{ email: string }>();
  const { login, user } = useAuth();
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<'idle' | 'error'>('idle');
  const [attempts, setAttempts] = useState(0);

  const firstName = getNameFromEmail(email ?? user?.email ?? '');
  const avatar = user?.avatar ?? IMAGES.avatar;

  useEffect(() => {
    if (attempts >= MAX_ATTEMPTS) {
      router.push('/(auth)/maximum-attempts');
    }
  }, [attempts]);

  const handleSubmit = async () => {
    if (password.length < 1) return;
    // Demo: "password1" est le bon mot de passe
    const correct = password === 'password1' || await login(email ?? '', password);
    if (correct) {
      router.replace('/(onboarding)');
    } else {
      setStatus('error');
      setAttempts((a) => a + 1);
      setTimeout(() => { setPassword(''); setStatus('idle'); }, 800);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <BlobHeader variant="password" />

      {/* Avatar en chevauchement */}
      <View style={styles.avatarWrap}>
        <Image source={{ uri: avatar }} style={styles.avatar} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.body}
      >
        <Text style={styles.hello}>Hello, {firstName}!!</Text>
        <Text style={styles.sub}>Type your password</Text>

        <View style={styles.dotsArea}>
          <PasswordDots filled={password.length} total={6} status={status} />
        </View>

        {/* Input invisible (déclenche le clavier) */}
        <TextInput
          style={styles.hiddenInput}
          value={password}
          onChangeText={setPassword}
          onSubmitEditing={handleSubmit}
          secureTextEntry
          maxLength={6}
          autoFocus
          blurOnSubmit={false}
          returnKeyType="go"
        />

        {status === 'error' && (
          <TouchableOpacity
            onPress={() => router.push('/(auth)/password-recovery')}
            style={styles.forgotBtn}
          >
            <Text style={styles.forgotText}>Forgot your password?</Text>
          </TouchableOpacity>
        )}

        {status !== 'error' && (
          <View style={styles.notYouRow}>
            <Text style={styles.notYouText}>Not you?</Text>
            <TouchableOpacity
              style={styles.arrowCircle}
              onPress={() => { setPassword(''); router.back(); }}
            >
              <Text style={styles.arrowText}>›</Text>
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: Colors.white },
  avatarWrap:  { alignItems: 'center', marginTop: '30%', zIndex: 10 },
  avatar:      { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: Colors.white },
  body:        { flex: 1, alignItems: 'center', paddingTop: 24, paddingHorizontal: 32 },
  hello:       { fontFamily: Fonts.bold, fontSize: FontSizes.xl, color: Colors.black, textAlign: 'center' },
  sub:         { fontFamily: Fonts.regular, fontSize: FontSizes.base, color: Colors.gray, marginTop: 6, textAlign: 'center' },
  dotsArea:    { marginTop: 28, marginBottom: 16 },
  hiddenInput: { position: 'absolute', opacity: 0, width: 1, height: 1 },
  forgotBtn:   { marginTop: 16 },
  forgotText:  { fontFamily: Fonts.medium, fontSize: FontSizes.base, color: Colors.gray, textDecorationLine: 'underline' },
  notYouRow:   { flexDirection: 'row', alignItems: 'center', gap: 10, position: 'absolute', bottom: 40 },
  notYouText:  { fontFamily: Fonts.regular, fontSize: FontSizes.sm, color: Colors.gray },
  arrowCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  arrowText:   { color: Colors.white, fontSize: 18, lineHeight: 22 },
});
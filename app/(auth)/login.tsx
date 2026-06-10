import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { BlobHeader } from '@/components/ui/BlobHeader';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { validateEmail } from '@/utils/validation';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView, Platform, ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleNext = () => {
    const err = validateEmail(email);
    if (err) { setError(err); return; }
    setError('');
    router.push({ pathname: '/(auth)/password', params: { email } });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <BlobHeader variant="login" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Text style={styles.title}>Login</Text>
            <Text style={styles.subtitle}>Good to see you back! 🖤</Text>
          </View>

          <AppInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            error={error}
            autoFocus
          />

          <AppButton title="Next" onPress={handleNext} style={styles.btn} />
          <TouchableOpacity onPress={() => router.back()} style={styles.cancel}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:       { flex: 1, backgroundColor: Colors.white },
  content:    { paddingHorizontal: 28, paddingTop: '45%', paddingBottom: 40 },
  header:     { marginBottom: 32 },
  title:      { fontFamily: Fonts.bold, fontSize: FontSizes.hero, color: Colors.black, letterSpacing: -1 },
  subtitle:   { fontFamily: Fonts.regular, fontSize: FontSizes.base, color: Colors.gray, marginTop: 6 },
  btn:        { marginTop: 8 },
  cancel:     { alignItems: 'center', marginTop: 16 },
  cancelText: { fontFamily: Fonts.medium, fontSize: FontSizes.base, color: Colors.gray },
});
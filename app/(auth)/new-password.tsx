import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { BlobHeader } from '@/components/ui/BlobHeader';
import { Colors } from '@/constants/Colors';
import { IMAGES } from '@/constants/Images';
import { Fonts, FontSizes } from '@/constants/Typography';
import { useAuth } from '@/store/AuthContext';
import { validatePassword } from '@/utils/validation';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NewPasswordScreen() {
  const { user } = useAuth();
  const [pw1, setPw1] = useState('');
  const [pw2, setPw2] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSave = () => {
    const e: Record<string, string> = {};
    const err = validatePassword(pw1);
    if (err) e.pw1 = err;
    if (pw1 !== pw2) e.pw2 = 'Les mots de passe ne correspondent pas';
    setErrors(e);
    if (Object.keys(e).length === 0) router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <BlobHeader variant="password" />

      <View style={styles.avatarWrap}>
        <Image source={{ uri: user?.avatar ?? IMAGES.avatar }} style={styles.avatar} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Setup New Password</Text>
        <Text style={styles.sub}>Please, setup a new password{'\n'}for your account</Text>

        <View style={styles.form}>
          <AppInput
            placeholder="New Password"
            value={pw1}
            onChangeText={setPw1}
            secureTextEntry
            error={errors.pw1}
          />
          <AppInput
            placeholder="Repeat Password"
            value={pw2}
            onChangeText={setPw2}
            secureTextEntry
            error={errors.pw2}
          />
        </View>

        <AppButton title="Save" onPress={handleSave} style={styles.btn} />
        <TouchableOpacity onPress={() => router.back()} style={styles.cancel}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:       { flex: 1, backgroundColor: Colors.white },
  avatarWrap: { alignItems: 'center', marginTop: '30%' },
  avatar:     { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: Colors.white },
  content:    { flex: 1, paddingHorizontal: 32, paddingTop: 24, alignItems: 'center' },
  title:      { fontFamily: Fonts.bold, fontSize: FontSizes.xl, color: Colors.black, textAlign: 'center' },
  sub:        { fontFamily: Fonts.regular, fontSize: FontSizes.base, color: Colors.gray, textAlign: 'center', marginTop: 8, lineHeight: 22 },
  form:       { width: '100%', marginTop: 28 },
  btn:        { width: '100%', marginTop: 16 },
  cancel:     { marginTop: 16 },
  cancelText: { fontFamily: Fonts.medium, fontSize: FontSizes.base, color: Colors.gray },
});
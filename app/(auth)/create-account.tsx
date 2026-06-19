import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { BlobHeader } from '@/components/ui/BlobHeader';
import { PhoneInput } from '@/components/ui/PhoneInput';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { useAuth } from '@/store/AuthContext';
import { validateEmail, validatePassword, validatePhone } from '@/utils/validation';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import React, { useState } from 'react';

import {
  Image, KeyboardAvoidingView, Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CreateAccountScreen() {
  const { register } = useAuth();
  const [avatar, setAvatar] = useState<string | null>(null);
  const [email, setEmail]   = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone]   = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') return;
    const result = await ImagePicker.launchImageLibraryAsync({
      //mediaTypes: ImagePicker.MediaTypeOptions.Images,
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) setAvatar(result.assets[0].uri);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    const ee = validateEmail(email);
    const pe = validatePassword(password);
    const ph = validatePhone(phone);
    if (ee) e.email = ee;
    if (pe) e.password = pe;
    if (ph) e.phone = ph;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleDone = async () => {
    if (!validate()) return;
    setLoading(true);
    await register(email, password, phone, avatar ?? undefined);
    setLoading(false);
    router.replace('/(onboarding)');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <BlobHeader variant="create" />

      {/* Titre dans la zone bleue */}
      <View style={styles.titleZone}>
        <Text style={styles.title}>Create{'\n'}Account</Text>
      </View>

      {/* Avatar / Camera */}
      <View style={styles.avatarZone}>
        <TouchableOpacity onPress={pickImage} style={styles.avatarBtn}>
          {avatar
            ? <Image source={{ uri: avatar }} style={styles.avatar} />
            : <>
                <View style={styles.cameraCircle}>
                  <Ionicons name="camera-outline" size={28} color={Colors.primary} />
                </View>
              </>
          }
        </TouchableOpacity>
      </View>

      {/* Formulaire */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
          <AppInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            error={errors.email}
          />
          <AppInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            error={errors.password}
          />
          <PhoneInput value={phone} onChangeText={setPhone} error={errors.phone} />

          <AppButton title="Done" onPress={handleDone} loading={loading} style={styles.doneBtn} />
          <TouchableOpacity onPress={() => router.back()} style={styles.cancel}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: Colors.white },
  titleZone:   { paddingHorizontal: 28, paddingTop: 64, paddingBottom: 12 },
  title:       { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.white, lineHeight: 34 },
  avatarZone:  { alignItems: 'center', marginTop: 16, marginBottom: 24 },
  avatarBtn:   { width: 90, height: 90, borderRadius: 45 },
  avatar:      { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: Colors.white },
  cameraCircle: { width: 90, height: 90, borderRadius: 45, borderWidth: 2, borderStyle: 'dashed', borderColor: Colors.white, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.25)' },
  form:        { paddingHorizontal: 28, paddingBottom: 40 },
  doneBtn:     { marginTop: 8 },
  cancel:      { alignItems: 'center', marginTop: 16 },
  cancelText:  { fontFamily: Fonts.medium, fontSize: FontSizes.base, color: Colors.gray },
});
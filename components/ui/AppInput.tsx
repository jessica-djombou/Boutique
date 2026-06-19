import React, { useState } from 'react';
import {
  View, TextInput, TouchableOpacity,
  StyleSheet, Text, TextInputProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';

interface Props extends TextInputProps {
  error?: string;
}

export function AppInput({ error, secureTextEntry, style, ...rest }: Props) {
  const [isSecure, setIsSecure] = useState(secureTextEntry);
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.wrapper, style as any]}>
      <View style={[styles.row, focused && styles.focused, !!error && styles.errBorder]}>
        <TextInput
          style={styles.input}
          placeholderTextColor={Colors.mediumGray}
          secureTextEntry={isSecure}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoCapitalize="none"
          {...rest}
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setIsSecure(!isSecure)}>
            <Ionicons name={isSecure ? 'eye-off-outline' : 'eye-outline'} size={20} color={Colors.gray} />
          </TouchableOpacity>
        )}
      </View>
      {!!error && <Text style={styles.err}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper:   { marginBottom: 12 },
  row:       { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.lightGray, borderRadius: 14, paddingHorizontal: 16, height: 52, borderWidth: 1.5, borderColor: 'transparent' },
  focused:   { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  errBorder: { borderColor: Colors.danger },
  input:     { flex: 1, fontFamily: Fonts.regular, fontSize: 15, color: Colors.black },
  err:       { color: Colors.danger, fontSize: 12, fontFamily: Fonts.regular, marginTop: 4, marginLeft: 4 },
});
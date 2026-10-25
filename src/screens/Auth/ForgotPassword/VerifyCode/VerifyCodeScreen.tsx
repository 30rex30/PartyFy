import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useVerifyCode } from './useVerifyCode';
import { styles } from './VerifyCondeStyle'; // Importação dos estilos separados

export function VerifyCodeScreen() {
  const { email, code, setCode, loading, handleVerifyCode } = useVerifyCode();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Verificar Código</Text>
        <Text style={styles.subtitle}>
          Inseri o código de 8 dígitos enviado para{' '}
          <Text style={styles.emailText}>{email || 'o teu e-mail'}</Text>.
        </Text>

        {/* Input configurado para aceitar exatamente 8 dígitos */}
        <TextInput
          style={styles.codeInput}
          placeholder="12345678"
          placeholderTextColor="#9CA3AF"
          keyboardType="number-pad"
          maxLength={8}
          value={code}
          onChangeText={setCode}
          autoFocus
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleVerifyCode}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>Verificar Código</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
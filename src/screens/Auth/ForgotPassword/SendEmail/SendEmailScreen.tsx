import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useSendEmail } from './useSendEmail';
import { styles } from './SendEmailStyle';

export function SendEmailScreen() {
  const router = useRouter();
  const { email, setEmail, loading, handleSendCode } = useSendEmail();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recuperar Password</Text>
      <Text style={styles.subtitle}>
        Insere o teu e-mail associado à conta para receberes um código de 6 dígitos.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="exemplo@email.com"
        placeholderTextColor="#9CA3AF"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleSendCode}
        disabled={loading} 
      >
        {loading ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.buttonText}>Enviar Código</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Voltar ao Login</Text>
      </TouchableOpacity>
    </View>
  );
}
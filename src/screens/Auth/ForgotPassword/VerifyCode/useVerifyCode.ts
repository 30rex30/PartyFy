import { useState } from 'react';
import { Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { supabase } from '../../../../services/supabase'; // Ajusta o caminho se necessário

export function useVerifyCode() {
  const router = useRouter();
  // Obtém o e-mail passado por argumento do ecrã anterior (SendEmailScreen)
  const { email } = useLocalSearchParams<{ email: string }>(); // useLocalSearchParams 

  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerifyCode = async () => {
    // Validação de 8 dígitos para corresponder ao código do Supabase
    if (!code.trim() || code.trim().length !== 8) {
      Alert.alert('Erro', 'Por favor, insere o código completo de 8 dígitos.');
      return;
    }

    if (!email) {
      Alert.alert('Erro', 'E-mail não encontrado. Por favor, tenta novamente.');
      return;
    }

    setLoading(true);
    try {
      // Valida o código OTP gerado pelo signInWithOtp
      const { error } = await supabase.auth.verifyOtp({ // verifyOtp e para vereficar o 8 numeros 
        email: email.trim(), // email da pessoa
        token: code.trim(), // o codigo que gerou
        type: 'email', // e o tipo de mensagem que foi 
      });

      if (error) throw error;

      // depois de verificar o numero 

      router.push('/(auth)/resetPassword');
    } catch (error: any) {
      Alert.alert('Erro', error.message || 'Código inválido ou expirado.');
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    code,
    setCode,
    loading,
    handleVerifyCode,
  };
}
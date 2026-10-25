import { useState } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '../../../../services/supabase';

export function useSendEmail() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendCode = async () => {
    if (!email.trim()) {
      Alert.alert('Erro', 'Por favor, insere o teu e-mail.');
      return;
    }

    setLoading(true);
    try {
      // Envia o código OTP de 8 dígitos 
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim().toLocaleLowerCase(),
        options: {
          shouldCreateUser: false, // se o email nao existir ele vai criar um conta na mesma para mandar esse email por segurança 
        },
      });

      if (error) throw error;

      Alert.alert('Sucesso', 'Código enviado para o teu e-mail!');
      
      router.push({
        pathname: '/(auth)/verifyCode',
        params: { email: email.trim() },
      });
    } catch (error: any) {
      Alert.alert('Erro', error.message || 'Falha ao enviar o código.');
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    setEmail,
    loading,
    handleSendCode,
  };
}
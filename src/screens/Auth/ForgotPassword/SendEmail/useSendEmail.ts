import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';
import { mensagemErro } from '../../../../services/mensagensErro';
import { supabase } from '../../../../services/supabase';

export function useSendEmail() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSendCode() {
    if (!email.trim()) {
      Alert.alert('Erro', 'Por favor, insere o teu e-mail.');
      return;
    }

    setLoading(true);
    try {
      // Envia um código de 8 dígitos para o e-mail
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim().toLowerCase(),
        options: {
          // false = se o e-mail não tiver conta, NÃO cria uma nova (dá erro)
          shouldCreateUser: false,
        },
      });

      if (error) throw error;

      Alert.alert('Sucesso', 'Enviámos um código para o teu e-mail.');

      router.push({
        pathname: '/(auth)/verifyCode',
        params: { email: email.trim().toLowerCase() },
      });
    } catch (error) {
      Alert.alert('Erro', mensagemErro(error, 'Não foi possível enviar o código.'));
    } finally {
      setLoading(false);
    }
  }

  return {
    email,
    setEmail,
    loading,
    handleSendCode,
  };
}

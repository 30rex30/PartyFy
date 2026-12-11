import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';
import { mensagemErro } from '../../../../services/mensagensErro';
import { supabase } from '../../../../services/supabase';

export const TAMANHO_CODIGO = 8;

export function useVerifyCode() {
  const router = useRouter();
  const { email } = useLocalSearchParams<{ email: string }>();

  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [reenviando, setReenviando] = useState(false);

  // Recebe o código diretamente quando é chamado ao completar os 8 dígitos
  async function handleVerifyCode(codigo: string = code) {
    if (loading) return;

    if (codigo.trim().length !== TAMANHO_CODIGO) {
      Alert.alert('Erro', `Por favor, insere o código completo de ${TAMANHO_CODIGO} dígitos.`);
      return;
    }

    if (!email) {
      Alert.alert('Erro', 'E-mail não encontrado. Por favor, tenta novamente.');
      return;
    }

    setLoading(true);
    try {
      // verifyOtp confirma o código de 8 dígitos enviado pelo signInWithOtp
      const { error } = await supabase.auth.verifyOtp({
        email: email.trim(), // e-mail da pessoa
        token: codigo.trim(), // código que a pessoa recebeu
        type: 'email', // tipo de código (enviado por e-mail)
      });

      if (error) throw error;

      // Código certo: a pessoa já tem sessão e pode escolher a nova palavra-passe
      router.push('/(auth)/resetPassword');
    } catch (error) {
      setCode('');
      Alert.alert('Erro', mensagemErro(error, 'Código inválido ou expirado.'));
    } finally {
      setLoading(false);
    }
  }

  // Envia um novo código para o mesmo e-mail
  async function reenviarCodigo() {
    if (!email || reenviando) return;

    setReenviando(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { shouldCreateUser: false },
      });
      if (error) throw error;

      setCode('');
      Alert.alert('Código reenviado', 'Enviámos um novo código para o teu e-mail.');
    } catch (error) {
      Alert.alert('Erro', mensagemErro(error, 'Não foi possível reenviar o código.'));
    } finally {
      setReenviando(false);
    }
  }

  return {
    email,
    code,
    setCode,
    loading,
    reenviando,
    handleVerifyCode,
    reenviarCodigo,
  };
}

import { useState } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { mensagemErro } from '../../../../services/mensagensErro';
import { supabase } from '../../../../services/supabase';

export function useResetPassword() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpdatePassword = async () => {
    // Tamanho mínimo exigido pelo Supabase (6 caracteres)
    if (!password || password.trim().length < 6) {
      Alert.alert('Erro', 'A palavra-passe deve ter pelo menos 6 caracteres.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Erro', 'As palavras-passe não coincidem.');
      return;
    }

    setLoading(true);
    try {
      // Atualiza a palavra-passe (a pessoa já tem sessão graças ao código)
      const { error } = await supabase.auth.updateUser({
        password: password.trim(),
      });

      if (error) throw error;

      Alert.alert('Sucesso!', 'Palavra-passe alterada com sucesso.');
      
      // Volta ao ecrã de início de sessão
      router.replace('/(auth)/login');
    } catch (error) {
      Alert.alert('Erro', mensagemErro(error, 'Não foi possível alterar a palavra-passe.'));
    } finally {
      setLoading(false);
    }
  };

  return {
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    loading,
    handleUpdatePassword,
  };
}
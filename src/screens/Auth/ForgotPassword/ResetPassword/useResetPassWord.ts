import { useState } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '../../../../services/supabase'; // Ajusta o caminho se necessário

export function useResetPassword() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpdatePassword = async () => {
    // Validação rigorosa do tamanho mínimo (6 caracteres)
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
      // Atualiza a password do utilizador autenticado pelo fluxo de OTP
      const { error } = await supabase.auth.updateUser({
        password: password.trim(),
      });

      if (error) throw error;

      Alert.alert('Sucesso!', 'Palavra-passe alterada com sucesso.');
      
      // Redireciona de volta para o ecrã de login
      router.replace('/(auth)/login');
    } catch (error: any) {
      Alert.alert('Erro', error.message || 'Não foi possível alterar a palavra-passe.');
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
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';
import { supabase } from '../../../services/supabase';

export  function useSignup() {
  const [username, setUsername] = useState(""); ''
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [verPassword, setVerPassword] = useState(false);
  const [carregar, setCarregar] = useState(false);

  async function fazerRegisto() {
    if (!username.trim() || !email.trim() || !password.trim()) {
      Alert.alert("Atenção", "Por favor, preenche todos os campos!");
      return;
    }
    if (password.length < 4) {
      Alert.alert(
        "Atenção",
        "A palavra-passe deve ter pelo menos 4 caracteres!",
      );
      return;
    }

    setCarregar(true);

    try {
      // Copiei o codigo da decomentaçao do SupaBase !!!
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password: password.trim(),
      });

      if (authError) throw authError;

      if (authData?.user) {
        // Copiei o codigo da decomentaçao do SupaBase !!!
        const { error: profileError } = await supabase.from("profiles").insert({
          id: authData.user.id,
          username: username.trim().toLowerCase(),
          updated_at: new Date(),
        });
        if (profileError) throw profileError;
        router.replace("/(tabs)/home");
      }
    } catch (error: any) {
      console.log("Erro no registo:", error);
      Alert.alert(
        "Erro no Cadastro",
        error.message || "Ocorreu um erro inesperado.",
      ); // sem o any nao var dar o error.message
    } finally {
      setCarregar(false);
    }
  }

  return {
    username,
    setUsername,
    email,
    setEmail,
    password,
    setPassword,
    verPassword,
    setVerPassword,
    carregar,
    fazerRegisto,
  };
}

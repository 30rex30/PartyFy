import { router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import { mensagemErro } from "../../../services/mensagensErro";
import { supabase } from "../../../services/supabase";

// O Supabase exige, por defeito, palavras-passe com pelo menos 6 caracteres
export const TAMANHO_MINIMO_PASSWORD = 6;

export function useSignup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [carregar, setCarregar] = useState(false);

  async function fazerRegisto() {
    if (!username.trim() || !email.trim() || !password.trim()) {
      Alert.alert("Atenção", "Por favor, preenche todos os campos.");
      return;
    }
    if (password.trim().length < TAMANHO_MINIMO_PASSWORD) {
      Alert.alert(
        "Atenção",
        `A palavra-passe deve ter pelo menos ${TAMANHO_MINIMO_PASSWORD} caracteres.`,
      );
      return;
    }

    setCarregar(true);

    try {
      // Cria a conta (baseado na documentação do Supabase)
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password: password.trim(),
      });

      if (authError) throw authError;

      if (authData?.user) {
        // Guarda o nome de utilizador na tabela "profiles"
        const { error: profileError } = await supabase.from("profiles").insert({
          id: authData.user.id,
          username: username.trim().toLowerCase(),
          updated_at: new Date(),
        });
        if (profileError) throw profileError;
        router.replace("/(tabs)/home");
      }
    } catch (error) {
      console.log("Erro no registo:", error);
      Alert.alert(
        "Erro no registo",
        mensagemErro(error, "Ocorreu um erro inesperado. Tenta novamente."),
      );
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
    carregar,
    fazerRegisto,
  };
}

import { router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import { mensagemErro } from "../../../services/mensagensErro";
import { supabase } from "../../../services/supabase";

export function useLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function fazerLogin() {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Atenção", "Por favor, preenche todos os campos.");
      return;
    }

    setCarregando(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password: password.trim(),
      });
      if (error) throw error;

      if (data?.user) {
        router.replace("/(tabs)/home");
      }
    } catch (error) {
      console.log("Erro no início de sessão:", error);
      Alert.alert(
        "Erro ao entrar",
        mensagemErro(error, "Não foi possível iniciar sessão. Tenta novamente."),
      );
    } finally {
      setCarregando(false);
    }
  }

  return {
    email,
    setEmail,
    password,
    setPassword,
    carregando,
    fazerLogin,
  };
}

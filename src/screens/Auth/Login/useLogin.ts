import { useState } from "react";
import { Alert } from "react-native";
import { router } from "expo-router";
import { supabase } from '../../../services/supabase'

export function useLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [verPassword, setVerPassword] = useState(false);
  const [carregando, setCarregando] = useState(false);


  async function fazerLogin() {
    if (!email.trim() || !password.trim()) {
        Alert.alert("Atenção","Por favor, preenche todos os campos!")
        return
    }

    setCarregando(true);

    try {
        const {data, error} = await supabase.auth.signInWithPassword({
            email: email.trim().toLocaleLowerCase(),
            password: password.trim(),
        })
        if (error) throw error

        if (data?.user){
            console.log("Login com sucesso")
            router.replace('/(tabs)/home')
        }
    } catch (error: any){
        console.log("Erro no Login:", error)
        Alert.alert("Erro ao entrar", error.message || "Email ou palavra-pass incorretos")

    } finally {
        setCarregando(false)
    }
  }
  return {
        email,
        setEmail,
        password,
        setPassword,
        verPassword,
        setVerPassword,
        carregando,
        fazerLogin
    };
}

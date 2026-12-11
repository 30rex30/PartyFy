import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { supabase } from "../../services/supabase";
import { cores } from "../../theme/cores";
import { entradaStyles as estilos } from "./entradaStyles";

// Primeiro ecrã da app: vê se já há sessão e encaminha para o sítio certo
export function EntradaScreen() {
  useEffect(() => {
    async function verificarSessao() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        router.replace(session ? "/(tabs)/home" : "/onboarding");
      } catch (error) {
        console.log("Erro ao verificar a sessão de entrada:", error);
        router.replace("/onboarding");
      }
    }

    verificarSessao();
  }, []);

  return (
    <View style={estilos.container}>
      <ActivityIndicator color={cores.textoSecundario} size="large" />
    </View>
  );
}

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { supabase } from "../../services/supabase";
import { settingsStyles } from "./settingsStyles";

export function SettingsScreen() {
  const [carregando, setCarregando] = useState(false);

  async function terminarSessao() {
    setCarregando(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      console.log("Servidor: Sessao  foi terminada com sucesso !!!"); // so para teste !!!
      router.replace("/login");
    } catch (error: any) {
      console.log("Erro ao terminar sessao");
      Alert.alert(
        "Erro",
        "Não foi possivel terminal a Sessão. Tenta Novamente. ",
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <View style={settingsStyles.container}>
      <View style={settingsStyles.header}>
        <TouchableOpacity
          style={settingsStyles.botaoVoltar}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={22} color="#ffffff" />
        </TouchableOpacity>
        <Text style={settingsStyles.tituloHeader}>Definições</Text>
      </View>

      <View style={settingsStyles.menuContainer}>
        <TouchableOpacity style={settingsStyles.botaoOpcao} activeOpacity={0.7}>
          <View style={settingsStyles.esquerdaOpcao}>
            <Ionicons name="person-outline" size={20} color="#8a4fff" />
            <Text style={settingsStyles.textoOpcao}>Editar Perfil</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#555559" />
        </TouchableOpacity>

        <TouchableOpacity style={settingsStyles.botaoOpcao} activeOpacity={0.7}>
          <View style={settingsStyles.esquerdaOpcao}>
            <Ionicons name="notifications-outline" size={20} color="#8a4fff" />
            <Text style={settingsStyles.textoOpcao}>Notificações</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#555559" />
        </TouchableOpacity>

        <TouchableOpacity
          style={settingsStyles.botaoSair}
          activeOpacity={0.8}
          onPress={terminarSessao}
          disabled={carregando}
        >
          {carregando ? (
            <ActivityIndicator color="#ff453a" size="small" />
          ) : (
            <>
              <Ionicons name="log-out-outline" size={20} color="#ff453a" />
              <Text style={settingsStyles.textoSair}>Terminar sessão</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

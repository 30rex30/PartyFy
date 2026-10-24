import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ImageBackground,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { supabase } from "../../services/supabase";
import { useProfile } from "../Profile/useProfile";
import { settingsStyles } from "./settingsStyles";

const imgPrefil = require("@/assets/img/Perfil.png");
const fotoFundoMenu = require("@/assets/img/bgSettings.png");

export function SettingsScreen() {
  const { username, loading: carregandoPerfil } = useProfile();
  const [carregandoSair, setCarregandoSair] = useState(false);
  const [temaEscuro, setTemaEscuro] = useState(true);

  async function terminarSessao() {
    setCarregandoSair(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      router.replace("/login");
    } catch (error: any) {
      console.log("Erro ao terminar sessão:", error);
      Alert.alert(
        "Erro",
        "Não foi possível terminar a sessão. Tenta novamente.",
      );
    } finally {
      setCarregandoSair(false);
    }
  }

  return (
    // 1️⃣ IMAGEBACKGROUND ENVOLVE TODO O ECRÃ NATIVENENTE
    <ImageBackground
      source={fotoFundoMenu}
      style={settingsStyles.backgroundGlobal}
      resizeMode="cover"
    >
      <View style={settingsStyles.container}>
        {/* Cabeçalho */}
        <View style={settingsStyles.header}>
          <TouchableOpacity
            style={settingsStyles.botaoVoltar}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={24} color="#ffffff" />
          </TouchableOpacity>
          <Text style={settingsStyles.tituloHeader}>Definições</Text>
        </View>

        <ScrollView
          contentContainerStyle={settingsStyles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Bloco 1: Utilizador */}
          <TouchableOpacity
            style={settingsStyles.cartaoPerfil}
            activeOpacity={0.8}
            onPress={() => router.push("/(tabs)/perfil")}
          >
            <View style={settingsStyles.perfilEsquerda}>
              <View style={settingsStyles.avatarContainer}>
                <Image source={imgPrefil} style={settingsStyles.avatar} />
              </View>
              <View style={settingsStyles.blocoNomes}>
                {carregandoPerfil ? (
                  <ActivityIndicator color="#9d4edd" size="small" />
                ) : (
                  <Text style={settingsStyles.nomeUsuario}>
                    {username || "Francesca Drummond"}
                  </Text>
                )}
                <Text style={settingsStyles.subtextoPerfil}>Ver Perfil</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#55555e" />
          </TouchableOpacity>

          {/* Bloco 2: Opções de Conta */}
          <View style={settingsStyles.blocoOpcoes}>
            <TouchableOpacity
              style={settingsStyles.linhaOpcao}
              activeOpacity={0.7}
            >
              <View style={settingsStyles.opcaoEsquerda}>
                <Ionicons name="person-outline" size={22} color="#ffffff" />
                <View style={settingsStyles.blocoTextoOpcao}>
                  <Text style={settingsStyles.textoPrincipal}>Conta</Text>
                  <Text style={settingsStyles.textoSecundario}>
                    Email e dados pessoais
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#55555e" />
            </TouchableOpacity>

            <View style={settingsStyles.linhaDivisoria} />

            <TouchableOpacity
              style={settingsStyles.linhaOpcao}
              activeOpacity={0.7}
            >
              <View style={settingsStyles.opcaoEsquerda}>
                <Ionicons
                  name="notifications-outline"
                  size={22}
                  color="#ffffff"
                />
                <View style={settingsStyles.blocoTextoOpcao}>
                  <Text style={settingsStyles.textoPrincipal}>
                    Notificações
                  </Text>
                  <Text style={settingsStyles.textoSecundario}>
                    Eventos e amigos
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#55555e" />
            </TouchableOpacity>

            <View style={settingsStyles.linhaDivisoria} />

            <View style={settingsStyles.linhaOpcao}>
              <View style={settingsStyles.opcaoEsquerda}>
                <Ionicons name="moon-outline" size={22} color="#ffffff" />
                <View style={settingsStyles.blocoTextoOpcao}>
                  <Text style={settingsStyles.textoPrincipal}>Aparencia</Text>
                  <Text style={settingsStyles.textoSecundario}>
                    Tema da App
                  </Text>
                </View>
              </View>
              <Switch
                value={temaEscuro}
                onValueChange={setTemaEscuro}
                trackColor={{ false: "#2c2c2e", true: "#7b2cbf" }}
                thumbColor="#ffffff"
              />
            </View>
          </View>

          {/* Bloco 3: Suporte */}
          <View style={settingsStyles.blocoOpcoes}>
            <TouchableOpacity
              style={settingsStyles.linhaOpcao}
              activeOpacity={0.7}
            >
              <View style={settingsStyles.opcaoEsquerda}>
                <Ionicons
                  name="help-circle-outline"
                  size={22}
                  color="#ffffff"
                />
                <View style={settingsStyles.blocoTextoOpcao}>
                  <Text style={settingsStyles.textoPrincipal}>Ajuda</Text>
                  <Text style={settingsStyles.textoSecundario}>
                    Manual e Suporte
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#55555e" />
            </TouchableOpacity>

            <View style={settingsStyles.linhaDivisoria} />

            <TouchableOpacity
              style={settingsStyles.linhaOpcao}
              activeOpacity={0.7}
            >
              <View style={settingsStyles.opcaoEsquerda}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={22}
                  color="#ffffff"
                />
                <View style={settingsStyles.blocoTextoOpcao}>
                  <Text style={settingsStyles.textoPrincipal}>
                    Termos e Privacidade
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#55555e" />
            </TouchableOpacity>
          </View>

          {/* Bloco 4: Sair */}
          <TouchableOpacity
            style={settingsStyles.botaoSair}
            activeOpacity={0.8}
            onPress={terminarSessao}
            disabled={carregandoSair}
          >
            {carregandoSair ? (
              <ActivityIndicator color="#ff453a" size="small" />
            ) : (
              <Text style={settingsStyles.textoSair}>Sair da conta</Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

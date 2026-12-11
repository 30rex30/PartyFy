import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import { type ComponentProps, type ReactNode, useState } from "react";
import { ActivityIndicator, Alert, Pressable, ScrollView, Switch, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { supabase } from "../../services/supabase";
import { cores } from "../../theme/cores";
import { useProfile } from "../Profile/useProfile";
import { settingsStyles as estilos } from "./settingsStyles";

const imgPerfil = require("@/assets/img/Perfil.png");

interface LinhaOpcaoProps {
  icone: ComponentProps<typeof Ionicons>["name"];
  titulo: string;
  descricao?: string;
  onPress?: () => void;
  direita?: ReactNode; // o que aparece à direita (por defeito, uma seta)
}

// Uma linha dentro de um grupo de opções
function LinhaOpcao({ icone, titulo, descricao, onPress, direita }: LinhaOpcaoProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={titulo}
      style={({ pressed }) => [estilos.linha, pressed && estilos.linhaPressionada]}
    >
      <View style={estilos.iconeCaixa}>
        <Ionicons name={icone} size={18} color={cores.texto} />
      </View>
      <View style={estilos.textosLinha}>
        <Text style={estilos.textoPrincipal}>{titulo}</Text>
        {descricao && <Text style={estilos.textoSecundario}>{descricao}</Text>}
      </View>
      {direita ?? <Ionicons name="chevron-forward" size={18} color={cores.textoApagado} />}
    </Pressable>
  );
}

export function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { username, loading: carregandoPerfil } = useProfile();
  const [carregandoSair, setCarregandoSair] = useState(false);
  const [temaEscuro, setTemaEscuro] = useState(true);

  function voltar() {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/perfil");
  }

  async function terminarSessao() {
    setCarregandoSair(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      router.replace("/login");
    } catch (error) {
      console.log("Erro ao terminar sessão:", error);
      Alert.alert("Erro", "Não foi possível terminar a sessão. Tenta novamente.");
    } finally {
      setCarregandoSair(false);
    }
  }

  return (
    <View style={estilos.container}>
      <ScrollView
        contentContainerStyle={[
          estilos.scroll,
          { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Cabeçalho */}
        <Pressable
          onPress={voltar}
          style={estilos.botaoVoltar}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          hitSlop={8}
        >
          <Ionicons name="chevron-back" size={22} color={cores.texto} />
        </Pressable>
        <Text style={estilos.titulo} accessibilityRole="header">
          Definições
        </Text>

        {/* Perfil */}
        <Pressable
          onPress={() => router.push("/(tabs)/perfil")}
          accessibilityRole="button"
          accessibilityLabel="Ver perfil"
          style={({ pressed }) => [estilos.cartaoPerfil, pressed && estilos.pressionado]}
        >
          <Image source={imgPerfil} style={estilos.avatar} contentFit="cover" />
          <View style={estilos.textosPerfil}>
            {carregandoPerfil ? (
              <ActivityIndicator color={cores.textoSecundario} size="small" />
            ) : (
              <Text style={estilos.nome}>{username}</Text>
            )}
            <Text style={estilos.verPerfil}>Ver perfil</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={cores.textoApagado} />
        </Pressable>

        {/* Conta */}
        <Text style={estilos.seccao}>CONTA</Text>
        <View style={estilos.grupo}>
          <LinhaOpcao icone="person-outline" titulo="Conta" descricao="E-mail e dados pessoais" />
          <View style={estilos.separador} />
          <LinhaOpcao icone="notifications-outline" titulo="Notificações" descricao="Eventos e amigos" />
          <View style={estilos.separador} />
          <LinhaOpcao
            icone="moon-outline"
            titulo="Aparência"
            descricao="Tema escuro"
            onPress={() => setTemaEscuro(!temaEscuro)}
            direita={
              <Switch
                value={temaEscuro}
                onValueChange={setTemaEscuro}
                trackColor={{ false: cores.cartaoElevado, true: cores.roxo }}
                thumbColor={cores.texto}
                ios_backgroundColor={cores.cartaoElevado}
                // Só na versão web: sem isto a bolinha fica verde-azulada quando está ligado
                {...({ activeThumbColor: cores.texto } as object)}
              />
            }
          />
        </View>

        {/* Suporte */}
        <Text style={estilos.seccao}>SUPORTE</Text>
        <View style={estilos.grupo}>
          <LinhaOpcao icone="help-circle-outline" titulo="Ajuda" descricao="Manual e suporte" />
          <View style={estilos.separador} />
          <LinhaOpcao icone="shield-checkmark-outline" titulo="Termos e privacidade" />
        </View>

        {/* Sair */}
        <Pressable
          onPress={terminarSessao}
          disabled={carregandoSair}
          accessibilityRole="button"
          accessibilityLabel="Sair da conta"
          style={({ pressed }) => [estilos.botaoSair, pressed && estilos.botaoSairPressionado]}
        >
          {carregandoSair ? (
            <ActivityIndicator color={cores.vermelho} size="small" />
          ) : (
            <Text style={estilos.textoSair}>Sair da conta</Text>
          )}
        </Pressable>
      </ScrollView>
    </View>
  );
}

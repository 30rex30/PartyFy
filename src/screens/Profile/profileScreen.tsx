import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { cores } from "../../theme/cores";
import { profileStyles as estilos } from "./profileStyles";
import { useProfile } from "./useProfile";

const fotoConcerto = require("@/assets/img/FotoSlide.jpg");
const imgPerfil = require("@/assets/img/Perfil.png");

export function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const alturaFoto = Math.round(Math.min(240, height * 0.28));
  // Total de amizades atualizado em tempo real pelo hook
  const { username, totalAmizades, loading } = useProfile();

  return (
    <ScrollView
      style={estilos.container}
      contentContainerStyle={estilos.scroll}
      showsVerticalScrollIndicator={false}
    >
      {/* Foto no topo */}
      <View style={[estilos.foto, { height: alturaFoto }]}>
        <Image
          source={fotoConcerto}
          style={[estilos.imagemFoto, { height: alturaFoto }]}
          contentFit="cover"
        />
        <LinearGradient
          colors={["rgba(18,18,20,0.5)", "rgba(18,18,20,0)", cores.fundo]}
          locations={[0, 0.4, 1]}
          style={estilos.gradiente}
        />
        <Pressable
          onPress={() => router.push("/settings")}
          style={[estilos.botaoDefinicoes, { top: insets.top + 8 }]}
          accessibilityRole="button"
          accessibilityLabel="Definições"
          hitSlop={8}
        >
          <Ionicons name="settings-outline" size={20} color={cores.texto} />
        </Pressable>
      </View>

      {/* Avatar, nome e estatísticas */}
      <View style={estilos.conteudo}>
        <Image source={imgPerfil} style={estilos.avatar} contentFit="cover" />

        {loading ? (
          <ActivityIndicator color={cores.textoSecundario} style={estilos.carregando} />
        ) : (
          <>
            <Text style={estilos.nome} accessibilityRole="header">
              {username}
            </Text>
            <Text style={estilos.arroba}>@{username.toLowerCase()}</Text>
          </>
        )}

        <View style={estilos.estatisticas}>
          {/* Eventos (ainda estático) */}
          <View style={estilos.estatistica}>
            <Text style={estilos.numero}>12</Text>
            <Text style={estilos.legenda}>Eventos criados</Text>
          </View>

          <View style={estilos.divisor} />

          {/* Amizades reais, vindas do Supabase */}
          <View style={estilos.estatistica}>
            <Text style={estilos.numero}>{totalAmizades}</Text>
            <Text style={estilos.legenda}>Amizades</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

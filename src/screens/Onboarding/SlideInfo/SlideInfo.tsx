import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BotaoPrincipal } from "../../../components/BotaoPrincipal";
import { cores } from "../../../theme/cores";
import { Pontos } from "../Pontos";
import { Surgir } from "../Surgir";
import { slideInfoStyles as estilos } from "./slideInfoStyles";
import type { SlideInfoDados } from "./slidesInfo";

const logo = require("@/assets/img/logo.png");

interface SlideInfoProps {
  slide: SlideInfoDados;
  indice: number; // posição deste slide no onboarding (para os pontinhos)
  total: number;
  textoBotao: string;
  onAvancar: () => void;
  onLogin: () => void;
}

// Slide que explica uma parte da app: foto em cima, título e lista com ícones
export function SlideInfo({
  slide,
  indice,
  total,
  textoBotao,
  onAvancar,
  onLogin,
}: SlideInfoProps) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const alturaFoto = Math.round(Math.min(340, height * 0.4));

  return (
    <View style={estilos.container}>
      <Surgir duracao={800} deslocamento={0} style={[estilos.foto, { height: alturaFoto }]}>
        <Image
          source={slide.foto}
          style={[estilos.imagem, { height: alturaFoto * slide.zoomFoto }]}
          contentFit="cover"
        />
        <LinearGradient
          colors={["rgba(18,18,20,0.6)", "rgba(18,18,20,0)", cores.fundo]}
          locations={[0, 0.35, 1]}
          style={estilos.gradiente}
        />
        <Image
          source={logo}
          style={[estilos.logo, { top: insets.top + 10 }]}
          contentFit="contain"
          accessibilityLabel="Logótipo do PartyFy"
        />
      </Surgir>

      <View style={[estilos.conteudo, { paddingTop: alturaFoto - 48 }]}>
        <Surgir atraso={150}>
          <Text style={estilos.titulo} accessibilityRole="header">
            {slide.titulo}
          </Text>
        </Surgir>

        <View style={estilos.lista}>
          {slide.itens.map((item, i) => (
            <Surgir key={item.titulo} atraso={300 + i * 110} style={estilos.item}>
              <View style={estilos.icone}>
                <Ionicons name={item.icone} size={22} color={cores.roxoSuave} />
              </View>
              <View style={estilos.textos}>
                <Text style={estilos.itemTitulo}>{item.titulo}</Text>
                <Text style={estilos.itemDescricao}>{item.descricao}</Text>
              </View>
            </Surgir>
          ))}
        </View>
      </View>

      <Surgir
        atraso={650}
        deslocamento={0}
        style={[estilos.rodape, { paddingBottom: insets.bottom + 8 }]}
      >
        <Pontos total={total} atual={indice} />
        <BotaoPrincipal titulo={textoBotao} onPress={onAvancar} />
        <Pressable
          onPress={onLogin}
          style={estilos.linkLogin}
          accessibilityRole="link"
          hitSlop={6}
        >
          <Text style={estilos.textoLink}>Já tenho conta</Text>
        </Pressable>
      </Surgir>
    </View>
  );
}

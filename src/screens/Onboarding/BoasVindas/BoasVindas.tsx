import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BotaoPrincipal } from "../../../components/BotaoPrincipal";
import { Pontos } from "../Pontos";
import { Surgir } from "../Surgir";
import { boasVindasStyles as estilos } from "./boasVindasStyles";

const logo = require("@/assets/img/logo.png");

interface BoasVindasProps {
  total: number; // número de slides (para os pontinhos)
  onComecar: () => void;
  onLogin: () => void;
}

// 1.º slide: o logótipo anima-se e dá as boas-vindas
export function BoasVindas({ total, onComecar, onLogin }: BoasVindasProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        estilos.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom + 8 },
      ]}
    >
      <View style={estilos.centro}>
        <Surgir atraso={150} duracao={900}>
          <Image source={logo} style={estilos.logo} contentFit="contain" accessibilityLabel="Logótipo do PartyFy" />
        </Surgir>

        <Surgir atraso={1250}>
          <Text style={estilos.titulo} accessibilityRole="header">
            Bem-vindo ao PartyFy
          </Text>
        </Surgir>
        <Surgir atraso={1400}>
          <Text style={estilos.subtitulo}>
            A forma mais simples de combinar saídas com os teus amigos.
          </Text>
        </Surgir>
      </View>

      <Surgir atraso={1750} deslocamento={0} style={estilos.rodape}>
        <Pontos total={total} atual={0} />
        <BotaoPrincipal titulo="Começar" onPress={onComecar} />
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

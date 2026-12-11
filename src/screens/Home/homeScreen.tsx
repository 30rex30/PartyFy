import { Image } from "expo-image";
import { router } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BotaoPrincipal } from "../../components/BotaoPrincipal";
import { EstadoVazio } from "../../components/EstadoVazio";
import { homeStyles as estilos } from "./homeStyles";

const logo = require("@/assets/img/logo.png");

export function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={estilos.container}
      contentContainerStyle={[estilos.scroll, { paddingTop: insets.top + 16 }]}
      showsVerticalScrollIndicator={false}
    >
      <Image
        source={logo}
        style={estilos.logo}
        contentFit="contain"
        accessibilityLabel="Logótipo do PartyFy"
      />
      <Text style={estilos.titulo} accessibilityRole="header">
        Início
      </Text>
      <Text style={estilos.subtitulo}>Os teus próximos eventos.</Text>

      <View style={estilos.cartao}>
        <EstadoVazio
          icone="calendar-outline"
          titulo="Ainda não há eventos"
          descricao="Quando tu ou os teus amigos criarem eventos, aparecem aqui."
        >
          <BotaoPrincipal
            titulo="Procurar amigos"
            onPress={() => router.push("/(tabs)/procurar")}
          />
        </EstadoVazio>
      </View>
    </ScrollView>
  );
}

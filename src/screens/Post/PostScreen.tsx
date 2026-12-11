import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { EstadoVazio } from "../../components/EstadoVazio";
import { postStyles as estilos } from "./PostStyle";

// Ecrã de criar publicações/eventos (ainda em construção)
export function RotaPost() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={estilos.container}
      contentContainerStyle={[estilos.scroll, { paddingTop: insets.top + 16 }]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={estilos.titulo} accessibilityRole="header">
        Nova publicação
      </Text>
      <Text style={estilos.subtitulo}>Cria um evento e convida os teus amigos.</Text>

      <View style={estilos.cartao}>
        <EstadoVazio
          icone="add-circle-outline"
          titulo="Em breve"
          descricao="Vais poder criar eventos com data, hora e local e convidar os teus amigos a partir daqui."
        />
      </View>
    </ScrollView>
  );
}

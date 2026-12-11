import { Image } from "expo-image";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BotaoPequeno } from "../../components/BotaoPequeno";
import { EstadoVazio } from "../../components/EstadoVazio";
import { cores } from "../../theme/cores";
import { notificacoesStyles as estilos } from "./NotificacoesStyle";
import { useAlertas } from "./useAlertas";

const imgPerfil = require("@/assets/img/Perfil.png");

export function AlertsScreen() {
  const insets = useSafeAreaInsets();
  const { pedidos, carregando, aceitarAmizade, recusarAmizade } = useAlertas();
  const aCarregar = carregando && pedidos.length === 0;

  return (
    <View style={estilos.container}>
      <FlatList
        data={aCarregar ? [] : pedidos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[estilos.lista, { paddingTop: insets.top + 16 }]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={estilos.cabecalho}>
            <Text style={estilos.titulo} accessibilityRole="header">
              Alertas
            </Text>
            <Text style={estilos.subtitulo}>Pedidos de amizade que recebeste.</Text>
          </View>
        }
        ListEmptyComponent={
          aCarregar ? (
            <ActivityIndicator color={cores.textoSecundario} style={estilos.carregando} />
          ) : (
            <View style={estilos.cartaoVazio}>
              <EstadoVazio
                icone="notifications-outline"
                titulo="Sem alertas"
                descricao="Quando alguém te enviar um pedido de amizade, aparece aqui."
              />
            </View>
          )
        }
        ItemSeparatorComponent={() => <View style={estilos.separador} />}
        renderItem={({ item }) => (
          <View style={estilos.cartao}>
            <Image source={imgPerfil} style={estilos.avatar} contentFit="cover" />
            <View style={estilos.textos}>
              <Text style={estilos.nome} numberOfLines={1}>
                @{item.username}
              </Text>
              <Text style={estilos.descricao}>Enviou-te um pedido de amizade.</Text>
            </View>
            <View style={estilos.acoes}>
              <BotaoPequeno titulo="Aceitar" onPress={() => aceitarAmizade(item.id)} />
              <BotaoPequeno
                icone="close"
                variante="contorno"
                descricaoAcessivel="Recusar pedido"
                onPress={() => recusarAmizade(item.id)}
              />
            </View>
          </View>
        )}
      />
    </View>
  );
}

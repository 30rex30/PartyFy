import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BotaoPequeno } from "../../components/BotaoPequeno";
import { CampoTexto } from "../../components/CampoTexto";
import { EstadoVazio } from "../../components/EstadoVazio";
import { cores } from "../../theme/cores";
import { procurarStyles as estilos } from "./ProcurarStyle";
import { type PerfilUsuario, useProcurar } from "./useProcurar";

const imgPerfil = require("@/assets/img/Perfil.png");

// Texto por baixo do nome, consoante o estado da amizade
const TEXTO_ESTADO: Record<PerfilUsuario["statusAmizade"], string | null> = {
  none: null,
  pending_sent: "Pedido enviado",
  pending_received: "Quer ser teu amigo",
  accepted: "Amigos",
};

export function SearchScreen() {
  const insets = useSafeAreaInsets();
  const { pesquisa, setPesquisa, usuarios, carregando, mandarPedido, aceitarPedido, recusarPedido } =
    useProcurar();
  const temPesquisa = pesquisa.trim().length > 0;

  return (
    <View style={estilos.container}>
      <FlatList
        data={carregando ? [] : usuarios}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[estilos.lista, { paddingTop: insets.top + 16 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={estilos.cabecalho}>
            <Text style={estilos.titulo} accessibilityRole="header">
              Procurar
            </Text>
            <Text style={estilos.subtitulo}>
              Encontra os teus amigos pelo nome de utilizador.
            </Text>
            <View style={estilos.pesquisa}>
              <CampoTexto
                icone="search-outline"
                placeholder="Pesquisa por @username"
                value={pesquisa}
                onChangeText={setPesquisa}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="search"
                accessibilityLabel="Pesquisar pessoas"
              />
            </View>
          </View>
        }
        ListEmptyComponent={
          carregando ? (
            <ActivityIndicator color={cores.textoSecundario} style={estilos.carregando} />
          ) : (
            <View style={estilos.cartaoVazio}>
              {temPesquisa ? (
                <EstadoVazio
                  icone="search-outline"
                  titulo="Nenhum resultado"
                  descricao="Confirma se o nome de utilizador está bem escrito."
                />
              ) : (
                <EstadoVazio
                  icone="people-outline"
                  titulo="Encontra os teus amigos"
                  descricao="Escreve o nome de utilizador de alguém para o adicionares."
                />
              )}
            </View>
          )
        }
        ItemSeparatorComponent={() => <View style={estilos.separador} />}
        renderItem={({ item }) => {
          const textoEstado = TEXTO_ESTADO[item.statusAmizade];
          return (
            <View style={estilos.cartao}>
              <Image source={imgPerfil} style={estilos.avatar} contentFit="cover" />
              <View style={estilos.textos}>
                <Text style={estilos.nome} numberOfLines={1}>
                  @{item.username}
                </Text>
                {textoEstado && <Text style={estilos.estado}>{textoEstado}</Text>}
              </View>

              {/* Ações consoante o estado da amizade */}
              <View style={estilos.acoes}>
                {item.statusAmizade === "none" && (
                  <BotaoPequeno titulo="Adicionar" onPress={() => mandarPedido(item.id)} />
                )}
                {item.statusAmizade === "pending_sent" && (
                  <BotaoPequeno
                    titulo="Cancelar"
                    variante="contorno"
                    onPress={() => item.idRelacao && recusarPedido(item.idRelacao)}
                  />
                )}
                {item.statusAmizade === "pending_received" && (
                  <>
                    <BotaoPequeno
                      titulo="Aceitar"
                      onPress={() => item.idRelacao && aceitarPedido(item.idRelacao)}
                    />
                    <BotaoPequeno
                      icone="close"
                      variante="contorno"
                      descricaoAcessivel="Recusar pedido"
                      onPress={() => item.idRelacao && recusarPedido(item.idRelacao)}
                    />
                  </>
                )}
                {item.statusAmizade === "accepted" && (
                  <Ionicons name="checkmark-circle" size={22} color={cores.textoSecundario} />
                )}
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

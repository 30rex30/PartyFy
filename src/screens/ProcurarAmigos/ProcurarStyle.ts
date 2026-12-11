import { StyleSheet } from "react-native";
import { cores } from "../../theme/cores";

export const procurarStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  lista: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 120, // espaço para a barra de tabs flutuante
  },

  // Título e pesquisa
  cabecalho: {
    marginBottom: 24,
  },
  titulo: {
    color: cores.texto,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "700",
    letterSpacing: -0.8,
  },
  subtitulo: {
    color: cores.textoSecundario,
    fontSize: 15,
    lineHeight: 21,
    marginTop: 6,
  },
  pesquisa: {
    marginTop: 20,
  },

  // Cada pessoa encontrada
  cartao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 16,
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  textos: {
    flex: 1,
  },
  nome: {
    color: cores.texto,
    fontSize: 15,
    fontWeight: "600",
  },
  estado: {
    color: cores.textoSecundario,
    fontSize: 13,
    marginTop: 2,
  },
  acoes: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  separador: {
    height: 10,
  },

  // Lista vazia ou a carregar
  cartaoVazio: {
    borderRadius: 20,
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  carregando: {
    marginTop: 40,
  },
});

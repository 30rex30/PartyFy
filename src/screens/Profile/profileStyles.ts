import { StyleSheet } from "react-native";
import { cores } from "../../theme/cores";

export const profileStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  scroll: {
    flexGrow: 1,
    paddingBottom: 120, // espaço para a barra de tabs flutuante
  },

  // Foto no topo, a desvanecer para o fundo (como no login)
  foto: {
    width: "100%",
    overflow: "hidden",
  },
  imagemFoto: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  gradiente: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  botaoDefinicoes: {
    position: "absolute",
    right: 24,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(18,18,20,0.6)",
    borderWidth: 1,
    borderColor: cores.bordaForte,
  },

  // Avatar, nome e estatísticas
  conteudo: {
    alignItems: "center",
    paddingHorizontal: 24,
    marginTop: -52, // o avatar sobe para cima da parte escura da foto
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 4,
    borderColor: cores.fundo,
  },
  carregando: {
    marginTop: 20,
  },
  nome: {
    color: cores.texto,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: "700",
    letterSpacing: -0.6,
    marginTop: 14,
  },
  arroba: {
    color: cores.textoSecundario,
    fontSize: 15,
    marginTop: 2,
  },
  estatisticas: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "stretch",
    marginTop: 28,
    paddingVertical: 20,
    borderRadius: 20,
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  estatistica: {
    flex: 1,
    alignItems: "center",
  },
  numero: {
    color: cores.texto,
    fontSize: 22,
    fontWeight: "700",
  },
  legenda: {
    color: cores.textoSecundario,
    fontSize: 13,
    marginTop: 4,
  },
  divisor: {
    width: 1,
    height: 36,
    backgroundColor: cores.borda,
  },
});

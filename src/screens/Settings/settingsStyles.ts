import { StyleSheet } from "react-native";
import { cores } from "../../theme/cores";

export const settingsStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  scroll: {
    paddingHorizontal: 24,
  },

  // Cabeçalho
  botaoVoltar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  titulo: {
    color: cores.texto,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "700",
    letterSpacing: -0.8,
    marginTop: 20,
    marginBottom: 24,
  },

  // Cartão do perfil
  cartaoPerfil: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderRadius: 20,
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  pressionado: {
    opacity: 0.8,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  textosPerfil: {
    flex: 1,
    gap: 2,
  },
  nome: {
    color: cores.texto,
    fontSize: 17,
    fontWeight: "600",
  },
  verPerfil: {
    color: cores.textoSecundario,
    fontSize: 13,
  },

  // Grupos de opções
  seccao: {
    color: cores.textoSecundario,
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.8,
    marginTop: 28,
    marginBottom: 10,
    marginLeft: 4,
  },
  grupo: {
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  linha: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  linhaPressionada: {
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  iconeCaixa: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: cores.cartaoElevado,
  },
  textosLinha: {
    flex: 1,
    gap: 2,
  },
  textoPrincipal: {
    color: cores.texto,
    fontSize: 16,
    fontWeight: "500",
  },
  textoSecundario: {
    color: cores.textoSecundario,
    fontSize: 13,
  },
  separador: {
    height: 1,
    marginLeft: 64, // alinha com o texto, depois do ícone
    backgroundColor: cores.separador,
  },

  // Sair da conta
  botaoSair: {
    height: 54,
    marginTop: 32,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,69,58,0.35)",
  },
  botaoSairPressionado: {
    backgroundColor: "rgba(255,69,58,0.08)",
  },
  textoSair: {
    color: cores.vermelho,
    fontSize: 16,
    fontWeight: "600",
  },
});

import { StyleSheet } from "react-native";
import { cores } from "../../../../theme/cores";

export const layoutRecuperacaoStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },

  // Botão de voltar (canto superior esquerdo)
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

  // Ícone, passo, título e descrição
  cabecalho: {
    alignItems: "center",
    marginTop: 24,
    marginBottom: 32,
  },
  iconeCaixa: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: cores.roxoFundo,
  },
  passo: {
    color: cores.textoSecundario,
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.8,
    marginTop: 20,
  },
  titulo: {
    color: cores.texto,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "700",
    letterSpacing: -0.6,
    textAlign: "center",
    marginTop: 8,
  },
  descricao: {
    color: cores.textoSecundario,
    fontSize: 15,
    lineHeight: 21,
    textAlign: "center",
    marginTop: 8,
    maxWidth: 320,
  },

  // Campos e botão
  conteudo: {
    gap: 12,
  },

  // Rodapé
  espaco: {
    flex: 1,
    minHeight: 24,
  },
  rodape: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
  },
  textoRodape: {
    color: cores.textoSecundario,
    fontSize: 15,
  },
  linkRodape: {
    color: cores.texto,
    fontSize: 15,
    fontWeight: "600",
  },
  linkDesativado: {
    opacity: 0.5,
  },
});

import { StyleSheet } from "react-native";
import { cores } from "../theme/cores";

export const estadoVazioStyles = StyleSheet.create({
  contentor: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  iconeCaixa: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: cores.roxoFundo,
  },
  titulo: {
    color: cores.texto,
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: -0.3,
    textAlign: "center",
    marginTop: 16,
  },
  descricao: {
    color: cores.textoSecundario,
    fontSize: 15,
    lineHeight: 21,
    textAlign: "center",
    marginTop: 6,
    maxWidth: 300,
  },
  acao: {
    alignSelf: "stretch",
    marginTop: 24,
  },
});

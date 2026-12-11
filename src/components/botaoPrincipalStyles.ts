import { StyleSheet } from "react-native";
import { cores } from "../theme/cores";

export const botaoPrincipalStyles = StyleSheet.create({
  botao: {
    height: 54,
    width: "100%",
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: cores.texto,
  },
  botaoPressionado: {
    opacity: 0.85,
  },
  botaoDesativado: {
    opacity: 0.6,
  },
  texto: {
    color: cores.textoNoBotao,
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: -0.2,
  },
});

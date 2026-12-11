import { StyleSheet } from "react-native";
import { cores } from "../theme/cores";

export const campoCodigoStyles = StyleSheet.create({
  linha: {
    flexDirection: "row",
    gap: 6,
  },
  caixa: {
    flex: 1,
    height: 54,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  caixaPreenchida: {
    borderColor: cores.bordaForte,
  },
  caixaAtual: {
    borderColor: "rgba(255,255,255,0.5)",
  },
  digito: {
    color: cores.texto,
    fontSize: 22,
    fontWeight: "600",
  },
  // O campo verdadeiro fica invisível por cima das caixas: toca-se e escreve-se nele
  inputInvisivel: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0,
    color: "transparent",
  },
});

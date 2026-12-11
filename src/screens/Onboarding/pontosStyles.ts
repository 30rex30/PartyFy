import { StyleSheet } from "react-native";
import { cores } from "../../theme/cores";

export const pontosStyles = StyleSheet.create({
  linha: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginBottom: 20,
  },
  ponto: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: cores.texto,
    opacity: 0.25,
  },
  pontoAtivo: {
    opacity: 1,
  },
});

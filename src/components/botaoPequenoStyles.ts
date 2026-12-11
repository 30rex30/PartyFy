import { StyleSheet } from "react-native";
import { cores } from "../theme/cores";

export const botaoPequenoStyles = StyleSheet.create({
  botao: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: 36,
    paddingHorizontal: 16,
    borderRadius: 999,
  },
  soIcone: {
    width: 36,
    paddingHorizontal: 0,
  },
  principal: {
    backgroundColor: cores.texto,
  },
  contorno: {
    borderWidth: 1,
    borderColor: cores.bordaForte,
  },
  pressionado: {
    opacity: 0.8,
  },
  desativado: {
    opacity: 0.5,
  },
  textoPrincipal: {
    color: cores.textoNoBotao,
    fontSize: 14,
    fontWeight: "600",
  },
  textoContorno: {
    color: cores.texto,
    fontSize: 14,
    fontWeight: "500",
  },
});

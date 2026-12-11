import { Platform, StyleSheet, type TextStyle } from "react-native";
import { cores } from "../theme/cores";

// Na versão web, o browser desenha um contorno amarelo no campo ao escrever.
// "none" só existe na web (os tipos do React Native não o incluem), daí a conversão.
const semContornoWeb: TextStyle =
  Platform.OS === "web" ? ({ outlineStyle: "none" } as unknown as TextStyle) : {};

export const campoTextoStyles = StyleSheet.create({
  rotulo: {
    color: cores.texto,
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 8,
    marginLeft: 2,
  },
  caixa: {
    flexDirection: "row",
    alignItems: "center",
    height: 54,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  caixaFocada: {
    borderColor: "rgba(255,255,255,0.32)",
  },
  icone: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: "100%",
    color: cores.texto,
    fontSize: 16,
    ...semContornoWeb,
  },
  botaoOlho: {
    marginLeft: 8,
    padding: 4,
  },
  ajuda: {
    color: cores.textoApagado,
    fontSize: 13,
    marginTop: 8,
    marginLeft: 4,
  },
});

import { StyleSheet } from "react-native";
import { cores } from "../../../theme/cores";

export const boasVindasStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  centro: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  logo: {
    width: 144,
    height: 144,
  },
  titulo: {
    color: cores.texto,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "700",
    letterSpacing: -0.8,
    textAlign: "center",
    marginTop: 26, // o ficheiro do logótipo já tem margem transparente em baixo
  },
  subtitulo: {
    color: cores.textoSecundario,
    fontSize: 16,
    lineHeight: 23,
    textAlign: "center",
    marginTop: 12,
    maxWidth: 300,
  },
  rodape: {
    paddingHorizontal: 24,
  },
  linkLogin: {
    alignSelf: "center",
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  textoLink: {
    color: cores.textoSecundario,
    fontSize: 15,
    fontWeight: "500",
  },
});

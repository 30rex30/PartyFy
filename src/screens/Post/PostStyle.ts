import { StyleSheet } from "react-native";
import { cores } from "../../theme/cores";

export const postStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 120, // espaço para a barra de tabs flutuante
  },
  titulo: {
    color: cores.texto,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "700",
    letterSpacing: -0.8,
  },
  subtitulo: {
    color: cores.textoSecundario,
    fontSize: 15,
    lineHeight: 21,
    marginTop: 6,
  },
  cartao: {
    marginTop: 28,
    borderRadius: 20,
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
  },
});

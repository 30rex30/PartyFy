import { StyleSheet } from "react-native";
import { cores } from "../../theme/cores";

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 120, // espaço para a barra de tabs flutuante não tapar o conteúdo
  },
  // A imagem do logótipo tem margem transparente; -10 alinha o desenho com o título
  logo: {
    width: 40,
    height: 40,
    marginLeft: -10,
    marginBottom: 12,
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

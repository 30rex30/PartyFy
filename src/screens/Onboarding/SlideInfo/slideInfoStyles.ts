import { StyleSheet } from "react-native";
import { cores } from "../../../theme/cores";

export const slideInfoStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },

  // Foto no topo, a desvanecer para o fundo
  foto: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    overflow: "hidden",
  },
  // Presa em baixo: com zoom, mostra a parte de baixo da foto
  imagem: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  gradiente: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  // A imagem do logótipo tem margem transparente; left 14 alinha o desenho com o texto (24)
  logo: {
    position: "absolute",
    left: 14,
    width: 40,
    height: 40,
  },

  // Título e lista
  conteudo: {
    flex: 1,
    paddingHorizontal: 24,
  },
  titulo: {
    color: cores.texto,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "700",
    letterSpacing: -0.8,
  },
  lista: {
    marginTop: 28,
    gap: 24,
  },
  item: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
  },
  icone: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: cores.roxoFundo,
  },
  textos: {
    flex: 1,
    paddingTop: 1,
  },
  itemTitulo: {
    color: cores.texto,
    fontSize: 17,
    fontWeight: "600",
    letterSpacing: -0.3,
  },
  itemDescricao: {
    color: cores.textoSecundario,
    fontSize: 15,
    lineHeight: 21,
    marginTop: 3,
  },

  // Rodapé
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

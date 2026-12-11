import { StyleSheet } from "react-native";
import { cores } from "../../../theme/cores";

export const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  scroll: {
    flexGrow: 1,
  },

  // Foto no topo, a desvanecer para o fundo (como nos slides)
  foto: {
    width: "100%",
    overflow: "hidden",
  },
  imagemFoto: {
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

  // Título, campos e botão
  conteudo: {
    flex: 1,
    paddingHorizontal: 24,
    marginTop: -56, // sobe para cima da parte escura da foto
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
  formulario: {
    gap: 16,
    marginTop: 28,
  },
  linkEsqueceste: {
    alignSelf: "flex-end",
    paddingVertical: 2,
    paddingLeft: 12,
    marginTop: -4,
  },
  textoEsqueceste: {
    color: cores.textoSecundario,
    fontSize: 14,
    fontWeight: "500",
  },
  botaoEntrar: {
    marginTop: 24,
  },

  // Rodapé: ir para o registo
  espaco: {
    flex: 1,
    minHeight: 24,
  },
  rodape: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
  },
  textoRodape: {
    color: cores.textoSecundario,
    fontSize: 15,
  },
  linkRodape: {
    color: cores.texto,
    fontSize: 15,
    fontWeight: "600",
  },
});

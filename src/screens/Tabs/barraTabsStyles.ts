import { Platform, StyleSheet } from "react-native";
import { cores } from "../../theme/cores";

// Estilos da barra de tabs (usados em src/app/(tabs)/_layout.tsx)
export const barraTabsStyles = StyleSheet.create({
  barra: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? 28 : 20,
    left: "5%",
    right: "5%",
    height: 70,
    paddingTop: 10,
    paddingHorizontal: 8,
    borderRadius: 35,
    borderTopWidth: 1, // a biblioteca põe só uma linha em cima; repomos a borda toda
    borderWidth: 1,
    borderColor: cores.borda,
    borderTopColor: cores.borda,
    backgroundColor: cores.cartao,
    boxShadow: "0 12px 32px rgba(0,0,0,0.5)",
  },
  legenda: {
    fontSize: 11,
    fontWeight: "500",
    marginTop: 2,
    marginBottom: Platform.OS === "ios" ? 0 : 6, // espaço para a legenda não colar à margem
  },
  botaoCentral: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: cores.texto,
    top: Platform.OS === "ios" ? -2 : -4, // alinhado com os outros ícones
  },
});

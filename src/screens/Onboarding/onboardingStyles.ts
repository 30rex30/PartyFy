import { StyleSheet } from "react-native";
import { cores } from "../../theme/cores";

export const onboardingStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  // Cada ecrã ocupa tudo; durante a transição ficam um por cima do outro
  passo: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});

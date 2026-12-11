import { View } from "react-native";
import { pontosStyles as estilos } from "./pontosStyles";

interface PontosProps {
  total: number;
  atual: number; // índice do slide atual (começa em 0)
}

// Pontinhos que mostram em que slide a pessoa está
export function Pontos({ total, atual }: PontosProps) {
  return (
    <View
      style={estilos.linha}
      accessible
      accessibilityLabel={`Passo ${atual + 1} de ${total}`}
    >
      {Array.from({ length: total }, (_, i) => (
        <View key={i} style={[estilos.ponto, i === atual && estilos.pontoAtivo]} />
      ))}
    </View>
  );
}

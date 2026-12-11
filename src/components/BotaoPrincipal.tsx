import { ActivityIndicator, Pressable, Text } from "react-native";
import { cores } from "../theme/cores";
import { botaoPrincipalStyles as estilos } from "./botaoPrincipalStyles";

interface BotaoPrincipalProps {
  titulo: string;
  onPress: () => void;
  carregando?: boolean; // mostra um indicador e não deixa carregar outra vez
}

// Botão principal da app: pílula branca com texto escuro
export function BotaoPrincipal({ titulo, onPress, carregando = false }: BotaoPrincipalProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={carregando}
      accessibilityRole="button"
      accessibilityLabel={titulo}
      accessibilityState={{ busy: carregando, disabled: carregando }}
      style={({ pressed }) => [
        estilos.botao,
        pressed && estilos.botaoPressionado,
        carregando && estilos.botaoDesativado,
      ]}
    >
      {carregando ? (
        <ActivityIndicator color={cores.textoNoBotao} />
      ) : (
        <Text style={estilos.texto}>{titulo}</Text>
      )}
    </Pressable>
  );
}

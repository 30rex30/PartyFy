import { type ReactNode, useEffect } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

interface SurgirProps {
  children: ReactNode;
  atraso?: number; // ms até começar
  duracao?: number; // ms que demora
  deslocamento?: number; // px que sobe enquanto aparece (0 = só aparece)
  style?: StyleProp<ViewStyle>;
}

// Faz o conteúdo aparecer suavemente (e subir um pouco) quando o ecrã abre.
// Só mexe na opacidade e na posição visual, por isso o layout nunca "salta".
export function Surgir({
  children,
  atraso = 0,
  duracao = 600,
  deslocamento = 12,
  style,
}: SurgirProps) {
  const reduzirMovimento = useReducedMotion();
  const progresso = useSharedValue(0);

  useEffect(() => {
    if (reduzirMovimento) {
      progresso.set(1);
      return;
    }
    progresso.set(
      withDelay(
        atraso,
        withTiming(1, { duration: duracao, easing: Easing.out(Easing.cubic) }),
      ),
    );
  }, [reduzirMovimento, progresso, atraso, duracao]);

  const estiloAnimado = useAnimatedStyle(() => ({
    opacity: progresso.get(),
    transform: [{ translateY: (1 - progresso.get()) * deslocamento }],
  }));

  return <Animated.View style={[style, estiloAnimado]}>{children}</Animated.View>;
}

import { useState } from "react";
import { View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { BoasVindas } from "./BoasVindas/BoasVindas";
import { onboardingStyles as estilos } from "./onboardingStyles";
import { SlideInfo } from "./SlideInfo/SlideInfo";
import { SLIDES_INFO } from "./SlideInfo/slidesInfo";

// 1 slide de boas-vindas + os slides que explicam a app (3 no total)
const TOTAL_SLIDES = 1 + SLIDES_INFO.length;

interface OnboardingScreenProps {
  onCriarConta: () => void;
  onLogin: () => void;
}

export function OnboardingScreen({ onCriarConta, onLogin }: OnboardingScreenProps) {
  const [passo, setPasso] = useState(0);
  const eUltimo = passo === TOTAL_SLIDES - 1;

  function avancar() {
    if (eUltimo) onCriarConta();
    else setPasso(passo + 1);
  }

  const slideInfo = SLIDES_INFO[passo - 1];

  return (
    <View style={estilos.container}>
      {/* A "key" muda a cada passo: o slide antigo desvanece e o novo aparece */}
      <Animated.View
        key={passo}
        style={estilos.passo}
        entering={passo === 0 ? undefined : FadeIn.duration(300)}
        exiting={FadeOut.duration(250)}
      >
        {passo === 0 ? (
          <BoasVindas total={TOTAL_SLIDES} onComecar={avancar} onLogin={onLogin} />
        ) : (
          <SlideInfo
            slide={slideInfo}
            indice={passo}
            total={TOTAL_SLIDES}
            textoBotao={eUltimo ? "Criar conta" : "Continuar"}
            onAvancar={avancar}
            onLogin={onLogin}
          />
        )}
      </Animated.View>
    </View>
  );
}

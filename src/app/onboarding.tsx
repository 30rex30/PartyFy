import { router } from "expo-router";
import { OnboardingScreen } from "../screens/Onboarding/OnboardingScreen";

export default function RotaOnboarding() {
  return (
    <OnboardingScreen
      onCriarConta={() => router.replace("/signup")}
      onLogin={() => router.replace("/login")}
    />
  );
}

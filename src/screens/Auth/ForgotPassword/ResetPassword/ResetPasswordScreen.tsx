import { View } from "react-native";
import { BotaoPrincipal } from "../../../../components/BotaoPrincipal";
import { CampoTexto } from "../../../../components/CampoTexto";
import { LayoutRecuperacao } from "../LayoutRecuperacao/LayoutRecuperacao";
import { resetPasswordStyles as estilos } from "./ResetPasswordStyle";
import { useResetPassword } from "./useResetPassword";

// Passo 3: a pessoa escolhe a nova palavra-passe
export function ResetPasswordScreen() {
  const {
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    loading,
    handleUpdatePassword,
  } = useResetPassword();

  return (
    <LayoutRecuperacao
      passo={3}
      icone="lock-closed-outline"
      titulo="Nova palavra-passe"
      descricao="Escolhe uma palavra-passe nova com pelo menos 6 caracteres."
    >
      <CampoTexto
        icone="lock-closed-outline"
        placeholder="Nova palavra-passe"
        secreto
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="next"
        autoFocus
      />
      <CampoTexto
        icone="checkmark-circle-outline"
        placeholder="Confirmar palavra-passe"
        secreto
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        autoCapitalize="none"
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="done"
        onSubmitEditing={handleUpdatePassword}
      />
      <View style={estilos.botao}>
        <BotaoPrincipal
          titulo="Guardar palavra-passe"
          onPress={handleUpdatePassword}
          carregando={loading}
        />
      </View>
    </LayoutRecuperacao>
  );
}

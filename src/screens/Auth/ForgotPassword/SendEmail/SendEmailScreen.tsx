import { router } from "expo-router";
import { View } from "react-native";
import { BotaoPrincipal } from "../../../../components/BotaoPrincipal";
import { CampoTexto } from "../../../../components/CampoTexto";
import { LayoutRecuperacao } from "../LayoutRecuperacao/LayoutRecuperacao";
import { sendEmailStyles as estilos } from "./SendEmailStyle";
import { useSendEmail } from "./useSendEmail";

// Passo 1: a pessoa indica o e-mail e recebe um código
export function SendEmailScreen() {
  const { email, setEmail, loading, handleSendCode } = useSendEmail();

  function voltarAoLogin() {
    if (router.canGoBack()) router.back();
    else router.replace("/login");
  }

  return (
    <LayoutRecuperacao
      passo={1}
      icone="mail-outline"
      titulo="Recuperar palavra-passe"
      descricao="Insere o e-mail da tua conta e enviamos-te um código de 8 dígitos."
      rodape={{ texto: "Lembraste-te?", link: "Iniciar sessão", onPress: voltarAoLogin }}
    >
      <CampoTexto
        icone="mail-outline"
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="send"
        onSubmitEditing={handleSendCode}
        autoFocus
      />
      <View style={estilos.botao}>
        <BotaoPrincipal titulo="Enviar código" onPress={handleSendCode} carregando={loading} />
      </View>
    </LayoutRecuperacao>
  );
}

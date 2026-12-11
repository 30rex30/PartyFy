import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BotaoPrincipal } from "../../../components/BotaoPrincipal";
import { CampoTexto } from "../../../components/CampoTexto";
import { cores } from "../../../theme/cores";
import { signupStyles as estilos } from "./signupStyles";
import { TAMANHO_MINIMO_PASSWORD, useSignup } from "./useSignup";

const logo = require("@/assets/img/logo.png");
const fotoConcerto = require("@/assets/img/FotoSlide.jpg");
const ZOOM_FOTO = 1.9; // aproxima a foto para mostrar só a multidão

export function SignupScreen() {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const alturaFoto = Math.round(Math.min(260, height * 0.3));
  const {
    username,
    setUsername,
    email,
    setEmail,
    password,
    setPassword,
    carregar,
    fazerRegisto,
  } = useSignup();

  // Se veio do início de sessão, volta para trás; se veio do onboarding, abre o login
  function irParaLogin() {
    if (router.canGoBack()) router.back();
    else router.replace("/login");
  }

  return (
    <KeyboardAvoidingView
      style={estilos.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={[estilos.scroll, { paddingBottom: insets.bottom + 8 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Foto no topo com o logótipo */}
        <View style={[estilos.foto, { height: alturaFoto }]}>
          <Image
            source={fotoConcerto}
            style={[estilos.imagemFoto, { height: alturaFoto * ZOOM_FOTO }]}
            contentFit="cover"
          />
          <LinearGradient
            colors={["rgba(18,18,20,0.6)", "rgba(18,18,20,0)", cores.fundo]}
            locations={[0, 0.35, 1]}
            style={estilos.gradiente}
          />
          <Image
            source={logo}
            style={[estilos.logo, { top: insets.top + 10 }]}
            contentFit="contain"
            accessibilityLabel="Logótipo do PartyFy"
          />
        </View>

        <View style={estilos.conteudo}>
          <Text style={estilos.titulo} accessibilityRole="header">
            Cria a tua conta
          </Text>
          <Text style={estilos.subtitulo}>Começa a combinar saídas com os teus amigos.</Text>

          {/* Campos */}
          <View style={estilos.formulario}>
            <CampoTexto
              rotulo="Nome de utilizador"
              icone="person-outline"
              placeholder="ex.: ana.martins"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="username"
              textContentType="username"
              returnKeyType="next"
            />
            <CampoTexto
              rotulo="E-mail"
              icone="mail-outline"
              placeholder="nome@exemplo.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="next"
            />
            <CampoTexto
              rotulo="Palavra-passe"
              icone="lock-closed-outline"
              placeholder="Cria uma palavra-passe"
              secreto
              ajuda={`Mínimo ${TAMANHO_MINIMO_PASSWORD} caracteres`}
              value={password}
              onChangeText={setPassword}
              autoCapitalize="none"
              autoComplete="new-password"
              textContentType="newPassword"
              returnKeyType="go"
              onSubmitEditing={fazerRegisto}
            />
          </View>

          <View style={estilos.botaoCriar}>
            <BotaoPrincipal titulo="Criar conta" onPress={fazerRegisto} carregando={carregar} />
          </View>

          {/* Rodapé */}
          <View style={estilos.espaco} />
          <View style={estilos.rodape}>
            <Text style={estilos.textoRodape}>Já tens conta? </Text>
            <Pressable onPress={irParaLogin} accessibilityRole="link" hitSlop={8}>
              <Text style={estilos.linkRodape}>Iniciar sessão</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

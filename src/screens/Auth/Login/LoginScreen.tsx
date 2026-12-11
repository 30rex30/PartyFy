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
import { loginStyles as estilos } from "./loginStyles";
import { useLogin } from "./useLogin";

const logo = require("@/assets/img/logo.png");
const fotoConcerto = require("@/assets/img/FotoSlide.jpg");

export function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const alturaFoto = Math.round(Math.min(300, height * 0.36));
  const { email, setEmail, password, setPassword, carregando, fazerLogin } = useLogin();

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
            style={[estilos.imagemFoto, { height: alturaFoto }]}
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
            Bem-vindo de volta
          </Text>
          <Text style={estilos.subtitulo}>Inicia sessão para veres os teus eventos.</Text>

          {/* Campos */}
          <View style={estilos.formulario}>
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
              placeholder="A tua palavra-passe"
              secreto
              value={password}
              onChangeText={setPassword}
              autoCapitalize="none"
              autoComplete="current-password"
              textContentType="password"
              returnKeyType="go"
              onSubmitEditing={fazerLogin}
            />
            <Pressable
              onPress={() => router.push("/(auth)/sendEmail")}
              style={estilos.linkEsqueceste}
              accessibilityRole="link"
              hitSlop={6}
            >
              <Text style={estilos.textoEsqueceste}>Esqueceste-te da palavra-passe?</Text>
            </Pressable>
          </View>

          <View style={estilos.botaoEntrar}>
            <BotaoPrincipal titulo="Iniciar sessão" onPress={fazerLogin} carregando={carregando} />
          </View>

          {/* Rodapé */}
          <View style={estilos.espaco} />
          <View style={estilos.rodape}>
            <Text style={estilos.textoRodape}>Não tens conta? </Text>
            <Pressable onPress={() => router.push("/signup")} accessibilityRole="link" hitSlop={8}>
              <Text style={estilos.linkRodape}>Criar conta</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

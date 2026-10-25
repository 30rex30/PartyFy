import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  ActivityIndicator,
  ImageBackground,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { loginStyles } from "./loginStyles";
import { useLogin } from "./useLogin";

const fotoFundo = require("../../../../assets/img/bg.png");

export function LoginScreen() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    verPassword,
    setVerPassword,
    carregando,
    fazerLogin,
  } = useLogin();

  return (
    <ImageBackground
      source={fotoFundo}
      style={loginStyles.background}
      resizeMode="cover"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={loginStyles.scrollContainer}
      >
        <View style={loginStyles.container}>
          <Text style={loginStyles.logoTexto}>
            Party<Text style={loginStyles.logoRoxo}>Fy</Text>
          </Text>

          <Text style={loginStyles.tituloSeccao}>Entra na tua conta</Text>

          {/* Input Email */}
          <View style={loginStyles.inputContainer}>
            <Ionicons
              name="mail-outline"
              size={20}
              color="#8e8e93"
              style={loginStyles.iconeInput}
            />
            <TextInput
              style={loginStyles.input}
              placeholder="Email"
              placeholderTextColor="#555559"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          {/* Input Palavra-passe */}
          <View style={loginStyles.inputContainer}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color="#8e8e93"
              style={loginStyles.iconeInput}
            />
            <TextInput
              style={loginStyles.input}
              placeholder="Palavra-passe"
              placeholderTextColor="#555559"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!verPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity
              onPress={() => setVerPassword(!verPassword)}
              style={loginStyles.iconeOlho}
            >
              <Ionicons
                name={verPassword ? "eye-off-outline" : "eye-outline"}
                size={20}
                color="#555559"
              />
            </TouchableOpacity>
          </View>

          {/* Botão Principal Iniciar Sessão com Loading */}
          <TouchableOpacity
            style={[loginStyles.botaoEntrar, carregando && { opacity: 0.6 }]}
            activeOpacity={0.8}
            onPress={fazerLogin}
            disabled={carregando}
          >
            {carregando ? (
              <ActivityIndicator color="#ffffff" size="small" />
            ) : (
              <Text style={loginStyles.textoBotaoEntrar}>Iniciar sessão</Text>
            )}
          </TouchableOpacity>

          {/* Linha Divisória */}
          <View style={loginStyles.linhaDivisoriaContainer}>
            <View style={loginStyles.linhaFina} />
            <Text style={loginStyles.textoOu}>ou</Text>
            <View style={loginStyles.linhaFina} />
          </View>

          {/* Botão Google */}
          <TouchableOpacity style={loginStyles.botaoSocial} activeOpacity={0.8}>
            {/*
            <Image
              source={require("../../../../assets/google.png")}
              style={{ width: 18, height: 18 }}
              resizeMode="contain"
            />*/}
            <Text style={loginStyles.textoSocial}>Continuar com Google</Text>
          </TouchableOpacity>

          {/* Botão Apple */}
          <TouchableOpacity style={loginStyles.botaoSocial} activeOpacity={0.8}>
            <Ionicons name="logo-apple" size={18} color="#ffffff" />
            <Text style={loginStyles.textoSocial}>Continuar com Apple</Text>
          </TouchableOpacity>

          <View style={loginStyles.containerAlternativo}>
            <Text style={loginStyles.textoNormal}>Não Tens conta?</Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.push("/signup")}
            >
              <Text style={loginStyles.textoLink}> Registar</Text>
            </TouchableOpacity>
          </View>

          <View style={loginStyles.containerAlternativo}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.push("/(auth)/sendEmail")}
            >
              <Text style={loginStyles.textForgot}>Recuperar Palavra-Passe</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

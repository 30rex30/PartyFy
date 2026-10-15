import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
    ActivityIndicator,
    Image,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { signupStyles } from "./signupStyles";
import { useSignup } from "./userSignup";

export  function SignupScreen() {
  const {
    username,
    setUsername,
    email,
    setEmail,
    password,
    setPassword,
    verPassword,
    setVerPassword,
    carregar,
    fazerRegisto,
  } = useSignup();

  return (
    <LinearGradient
      colors={["#190b2e", "#050507", "#050507"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={signupStyles.background}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={signupStyles.scrollContainer}
      >
        <View style={signupStyles.container}>
          {/* Logótipo */}
          <Text style={signupStyles.logoTexto}>
            Party<Text style={signupStyles.logoRoxo}>Fy</Text>
          </Text>

          <Text style={signupStyles.tituloSeccao}>Criar conta</Text>

          {/* Input Nome de Utilizador */}
          <View style={signupStyles.inputContainer}>
            <Ionicons
              name="person-outline"
              size={20}
              color="#8e8e93"
              style={signupStyles.iconeInput}
            />
            <TextInput
              style={signupStyles.input}
              placeholder="Nome de utilizador"
              placeholderTextColor="#555559"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>

          {/* Input Email */}
          <View style={signupStyles.inputContainer}>
            <Ionicons
              name="mail-outline"
              size={20}
              color="#8e8e93"
              style={signupStyles.iconeInput}
            />
            <TextInput
              style={signupStyles.input}
              placeholder="Email"
              placeholderTextColor="#555559"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          {/* Input Palavra-passe */}
          <View style={signupStyles.inputContainer}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color="#8e8e93"
              style={signupStyles.iconeInput}
            />
            <TextInput
              style={signupStyles.input}
              placeholder="Palavra-passe"
              placeholderTextColor="#555559"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!verPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity
              onPress={() => setVerPassword(!verPassword)}
              style={signupStyles.iconeOlho}
            >
              <Ionicons
                name={verPassword ? "eye-off-outline" : "eye-outline"}
                size={20}
                color="#555559"
              />
            </TouchableOpacity>
          </View>

          {/* Botão Principal Registar com Indicador de Loading */}
          <TouchableOpacity
            style={[signupStyles.botaoCriar, carregar && { opacity: 0.6 }]}
            activeOpacity={0.8}
            onPress={fazerRegisto}
            disabled={carregar}
          >
            {carregar ? (
              <ActivityIndicator color="#ffffff" size="small" />
            ) : (
              <Text style={signupStyles.textoBotaoCriar}>Registar</Text>
            )}
          </TouchableOpacity>

          {/* Linha Divisória */}
          <View style={signupStyles.linhaDivisoriaContainer}>
            <View style={signupStyles.linhaFina} />
            <Text style={signupStyles.textoOu}>ou</Text>
            <View style={signupStyles.linhaFina} />
          </View>

          {/* Botão Google */}
          <TouchableOpacity
            style={signupStyles.botaoSocial}
            activeOpacity={0.8}
          > 
          {/*
            <Image
              source={require("../../../../assets/google.png")}
              style={{ width: 18, height: 18 }}
              resizeMode="contain"
            />*/}
            <Text style={signupStyles.textoSocial}>Continuar com Google</Text>
          </TouchableOpacity>

          {/* Botão Apple */}
          <TouchableOpacity
            style={signupStyles.botaoSocial}
            activeOpacity={0.8}
          >
            <Ionicons name="logo-apple" size={18} color="#ffffff" />
            <Text style={signupStyles.textoSocial}>Continuar com Apple</Text>
          </TouchableOpacity>

          {/* Rodapé de Alternância */}
          <View style={signupStyles.containerAlternativo}>
            <Text style={signupStyles.textoNormal}>Já tens conta?</Text>
            <TouchableOpacity activeOpacity={0.7} onPress={() => router.back()}>
              <Text style={signupStyles.textoLink}> Iniciar Sessão</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

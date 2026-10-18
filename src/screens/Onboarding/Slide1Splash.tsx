import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Slide1Props {
  onContinuar: () => void;
  onLogin: () => void;
}

export function Slide1Splash({ onContinuar, onLogin }: Slide1Props) {
  return (
    // efeito criado com IA
    <LinearGradient
      colors={["#1c003a", "#000000", "#120024"]}
      style={style.containerPrincipal}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={style.conteudoCentral}>
        <Text style={style.logoTexto}>
          Party<Text style={style.textoRoxo}>FY</Text>
        </Text>
        <Text style={style.slogan}>
          Combina com os teus amigos.{"\n"}Vive o momento.
        </Text>
      </View>

      <View style={style.dotsRow}>
        <View style={[style.dot, style.dotAtivo]} />
        <View style={style.dot} />
        <View style={style.dot} />
      </View>

      <View style={style.blocoInferior}>
        <TouchableOpacity style={style.botaoContinuar} onPress={onContinuar}>
          <Text style={style.textoBotao}>Continuar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={style.linkLogin} onPress={onLogin}>
          <Text style={style.textoLink}>
            Já tens conta?{" "}
            <Text style={style.linkDestacado}>Iniciar sessão</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const style = StyleSheet.create({
  containerPrincipal: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  conteudoCentral: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginTop: -60,
  },
  logoTexto: {
    fontSize: 54,
    fontWeight: "900",
    color: "#ffffff",
    letterSpacing: -1,
    marginBottom: 20,
  },
  textoRoxo: { color: "#9d4edd", fontWeight: "900" },
  slogan: {
    fontSize: 16,
    color: "#8e8e93",
    textAlign: "center",
    lineHeight: 24,
    fontWeight: "500",
  },
  dotsRow: {
    flexDirection: "row",
    gap: 8,
    position: "absolute",
    bottom: 170,
    alignItems: "center",
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#2c2c2e" },
  dotAtivo: { backgroundColor: "#7b2cbf", width: 18 },
  blocoInferior: {
    position: "absolute",
    bottom: 50,
    left: 32,
    right: 32,
    alignItems: "center",
  },
  botaoContinuar: {
    backgroundColor: "#7b2cbf",
    width: "100%",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 20,
  },
  textoBotao: { color: "#fff", fontSize: 16, fontWeight: "700" },
  linkLogin: { paddingVertical: 8 },
  textoLink: { color: "#8e8e93", fontSize: 14 },
  linkDestacado: {
    color: "#9d4edd",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});

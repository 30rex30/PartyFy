import { LinearGradient } from "expo-linear-gradient";
import {
    Dimensions,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const { height } = Dimensions.get("window");


interface Slide3Props {
  onContinuar: () => void;
  onLogin: () => void;
}

export function Slide3Amigos({ onContinuar, onLogin }: Slide3Props) {
  return (
    <View style={style.container}>

      <View style={style.containerImagem}>
        <Image
          source={require("../../../assets/img/Telemovel.png")} 
          style={style.imagemInterface}
          resizeMode="cover"
        />


        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.5)", "#000000"]}
          style={style.gradienteEsfumado}
        />
      </View>

      <View style={style.blocoConteudo}>
        <Text style={style.titulo}>
          Só amigos.{"\n"}
          <Text style={style.tituloBranco}>Sem distrações.</Text>
        </Text>

        <Text style={style.descricao}>
          Os teus eventos são privados e apenas os teus amigos podem ver e
          responder.
        </Text>

        <View style={style.dotsRow}>
          <View style={style.dot} />
          <View style={style.dot} />
          <View style={[style.dot, style.dotAtivo]} />
        </View>
      </View>


      <View style={style.blocoInferior}>
        <TouchableOpacity style={style.botaoContinuar} onPress={onContinuar}>
          <Text style={style.textoBotao}>Começar Agora 🚀</Text>
        </TouchableOpacity>

        <TouchableOpacity style={style.linkLogin} onPress={onLogin}>
          <Text style={style.textoLink}>
            Já tens conta?{" "}
            <Text style={style.linkDestacado}>Iniciar sessão</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  containerImagem: {
    height: height * 0.45,
    width: "100%",
    position: "relative",
  },
  imagemInterface: {
    width: "100%",
    height: "100%",
  },
  gradienteEsfumado: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 120,
  },
  blocoConteudo: {
    paddingHorizontal: 32,
    marginTop: 20,
  },
  titulo: {
    fontSize: 34,
    fontWeight: "900",
    color: "#fff",
    lineHeight: 42,
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  tituloBranco: {
    color: "#fff",
  },
  descricao: {
    fontSize: 17,
    color: "#8e8e93",
    lineHeight: 24,
    fontWeight: "400",
  },
  dotsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 32,
    alignItems: "center",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#3a3a3c",
  },
  dotAtivo: {
    backgroundColor: "#9d4edd",
    width: 18,
  },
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
  textoBotao: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  linkLogin: {
    paddingVertical: 8,
  },
  textoLink: {
    color: "#8e8e93",
    fontSize: 14,
  },
  linkDestacado: {
    color: "#9d4edd",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
